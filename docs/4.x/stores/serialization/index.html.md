# Job data serialization

> Quartz.NET 4.x, the current version. How the database store writes job data, and what you can put in it.


Store job data as strings. It stays readable in the database and does not depend on your classes:

```csharp
builder.AddQuartz(q => q.UsePersistentStore(store =>
{
    store.UsePostgres(connectionString);
    store.ConfigureStore(options => options.StoreJobDataAsStrings = true);
}));
```

A typed input, as in `IJob<TInput>`, works with this setting. [Job data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md#strings) shows how to pass values to a job.

:::caution[The same in every process]
Set `StoreJobDataAsStrings` alike in every server, admin tool and dashboard that uses the store. The default is `false`.
:::

If two processes differ, this happens:

| Written with | Read with | Result |
|---|---|---|
| `false` | `true` | Numbers and booleans arrive as text. An object makes the data unreadable, and the trigger goes to the `Error` state |
| `true` | `false` | Values arrive as strings. `GetInt` and the like still work, but a cast such as `(int) map["count"]` throws |

## Without the setting

Quartz then writes job data as JSON, with System.Text.Json. A value can be:

- a `string`, `bool`, `char`, `int`, `long`, `float`, `double` or `decimal`
- a `DateTime`, `DateTimeOffset`, `DateOnly`, `TimeOnly`, `TimeSpan` or `Guid`
- an enum
- a `Dictionary<string, string>`, without an entry named `$type`

Anything else is refused with a `JsonSerializationException` when you store the job. Read values with the accessors, such as `GetInt` and `GetGuid`: some types come back as a string or a number. A `TimeZoneInfo` and a nested `JobDataMap` are always refused. Store the time zone's id instead.

For a type of your own, a typed input is the better choice. As a plain value it must be declared, with a source-generated context. A `JobKey` or `TriggerKey` needs this too:

```csharp
public sealed record ReportOptions(string Format, int Copies);

[JsonSerializable(typeof(ReportOptions))]
internal sealed partial class JobJsonContext : JsonSerializerContext;
```

```csharp
q.AddJsonTypeInfoResolver(JobJsonContext.Default);
```

`AddJsonTypeInfoResolver` needs 4.7. Before that, use `store.UseSystemTextJsonSerializer(json => json.AddTypeInfoResolver(…))`.

The value comes back as a `Dictionary<string, string>` of its members, not as your type. A collection is refused, also as a member.

A [trimmed or native AOT app](https://www.quartz-scheduler.net/docs/4.x/configuration/native-aot/index.html.md#describe-your-own-data-types) needs the same declaration for its input types.

## Custom calendars and triggers

Calendars and custom triggers are stored as JSON, whatever `StoreJobDataAsStrings` says. The built-in ones need nothing. For a calendar class of your own, write a serializer:

```csharp
using System.Text.Json;

using Quartz.Impl.Calendar;
using Quartz.Serialization.SystemTextJson.Calendars;

public sealed class CustomCalendar : BaseCalendar
{
    public bool SomeCustomProperty { get; set; } = true;
}

// JSON serialization support
public sealed class CustomCalendarSerializer : CalendarSerializer<CustomCalendar>
{
    public override string CalendarTypeName => "CustomCalendar";

    protected override CustomCalendar Create(JsonElement jsonElement, JsonSerializerOptions options)
    {
        return new CustomCalendar();
    }

    protected override void SerializeFields(Utf8JsonWriter writer, CustomCalendar calendar, JsonSerializerOptions options)
    {
        writer.WriteBoolean("SomeCustomProperty", calendar.SomeCustomProperty);
    }

    protected override void DeserializeFields(CustomCalendar calendar, JsonElement jsonElement, JsonSerializerOptions options)
    {
        calendar.SomeCustomProperty = jsonElement.GetProperty("SomeCustomProperty").GetBoolean();
    }
}
```

Do the same for a trigger class, with `TriggerSerializer` from `Quartz.Serialization.SystemTextJson.Triggers`. Then register both:

```csharp
builder.Services.AddSingleton(new SystemTextJsonSerializerRegistry()
    .AddCalendarSerializer<CustomCalendar>(new CustomCalendarSerializer())
    .AddTriggerSerializer<CustomTrigger>(new CustomTriggerSerializer()));
```

Registered like this, they work for the store, the HTTP API and the dashboard. To give one scheduler its own set, use `store.UseSystemTextJsonSerializer(json => …)`. The HTTP API and the dashboard do not see that one.

## Newtonsoft.Json

Use it only to read data that Quartz 3.x wrote with it.

```shell
dotnet add package Quartz.Serialization.Newtonsoft
```

```csharp
store.UseNewtonsoftJsonSerializer(json =>
    json.AddJobDataValueType<ReportOptions>());
```

- It accepts the same values as System.Text.Json, so each can read what the other wrote.
- `AddJobDataValueType` declares a type of your own. Only Newtonsoft can read such a value back.
- Calendars and triggers of your own need Newtonsoft serializers, added here with `AddCalendarSerializer` and `AddTriggerSerializer`. The ones above are not used.
- It does not work in a trimmed or native AOT app.

## Change how JSON is written

Derive from `SystemTextJsonObjectSerializer`, override `CreateSerializerOptions`, and register the class with `store.UseSerializer<T>()`. Take a `SystemTextJsonSerializerRegistry` in the constructor and pass it on, or your registered calendars and triggers are not known. For Newtonsoft, the class is `NewtonsoftJsonObjectSerializer` and the method `CreateSerializerSettings`.

:::caution
What you change here must still read the rows that are already stored.
:::

## Binary data from 3.x

Quartz 4 cannot read data that 3.x wrote with `BinaryFormatter`. [Convert it](https://www.quartz-scheduler.net/docs/4.x/upgrade/binary-job-data/index.html.md) while you still run 3.x.

## Next

- [Job data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md)
- [Store a custom trigger type](https://www.quartz-scheduler.net/docs/4.x/extend/trigger-type/index.html.md)
- [Rename or move a job class](https://www.quartz-scheduler.net/docs/4.x/jobs/rename/index.html.md)

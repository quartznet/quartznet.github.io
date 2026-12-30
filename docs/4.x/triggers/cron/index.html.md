# Cron triggers

> Quartz.NET 4.x, the current version. Run a job at set times with a cron expression, such as every weekday at 7:00.


This job runs at 6:00 on the last day of every month, Helsinki time:

::::tabs[Declare a job]

:::tab[Attributes]

```csharp title="RunPayroll.cs"
[QuartzJob(Name = "run-payroll")]
[CronTrigger("0 0 6 L * ?", TimeZone = "Europe/Helsinki")]
public sealed class RunPayroll(IPayroll payroll) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return payroll.Run(cancellationToken);
    }
}
```

Register it with `q.AddDeclaredJobs()`.

:::

:::tab[Fluent]

```csharp title="Program.cs"
builder.AddQuartz(q => q.ScheduleJob<RunPayroll>(trigger => trigger
    .WithIdentity("run-payroll")
    .WithCronSchedule("0 0 6 L * ?", schedule => schedule
        .InTimeZone(TimeZones.FindById("Europe/Helsinki")))));
```

:::

:::tab[Lambda]

```csharp title="Program.cs"
builder.AddQuartz(q => q.ScheduleJob(
    "run-payroll",
    static (IPayroll payroll, CancellationToken cancellationToken) =>
        payroll.Run(cancellationToken),
    trigger => trigger.WithCronSchedule("0 0 6 L * ?", schedule => schedule
        .InTimeZone(TimeZones.FindById("Europe/Helsinki")))));
```

:::

::::

Always name the time zone, here or [once for the scheduler](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md). Without one, the trigger uses the zone of the machine.

## Read an expression

```text
0  0  7  ?  *  MON-FRI
│  │  │  │  │  └─ day of week   1-7 or SUN-SAT, 1 is Sunday
│  │  │  │  └──── month         1-12 or JAN-DEC
│  │  │  └─────── day of month  1-31
│  │  └────────── hour          0-23
│  └───────────── minute        0-59
└──────────────── second        0-59
```

[Try an expression](https://www.quartz-scheduler.net/docs/4.x/triggers/try/index.html.md) to see when it runs. A seventh field for the year is optional. The characters you need most:

| Character | Means | Example |
|---|---|---|
| `*` | Every value | `*` in the hour field: every hour |
| `?` | Any day | Use it in the day field you do not need |
| `,` | A list | `8,12,18` |
| `-` | A range | `MON-FRI` |
| `/` | Steps | `0/15` in the minute field: :00, :15, :30, :45 |
| `L` | The last | `L` in day of month: the last day |
| `#` | The nth weekday | `MON#1`: the first Monday |

## Common schedules

| Expression | Runs |
|---|---|
| `0/10 * * * * ?` | Every 10 seconds |
| `0 0/5 * * * ?` | Every 5 minutes |
| `0 0 * * * ?` | Every hour |
| `0 0 7 * * ?` | Every day at 7:00 |
| `0 0 7 ? * MON-FRI` | Every weekday at 7:00 |
| `0 0 8,12,18 * * ?` | Every day at 8:00, 12:00 and 18:00 |
| `0 0/15 8-17 ? * MON-FRI` | Every 15 minutes from 8:00 to 17:45, on weekdays |
| `0 0 0 1 * ?` | Midnight on the 1st of every month |
| `0 0 6 L * ?` | 6:00 on the last day of every month |
| `0 0 9 LW * ?` | 9:00 on the last weekday of every month |
| `0 0 9 ? * MON#1` | 9:00 on the first Monday of every month |
| `0 0 9 ? * FRIL` | 9:00 on the last Friday of every month |
| `0 0 9 1 1/3 ?` | 9:00 on the first day of every quarter |

`@hourly`, `@daily`, `@weekly`, `@monthly` and `@yearly` work too.

:::caution[Seconds come first]
`* 0/5 * * * ?` runs 60 times in every fifth minute. Write `0` in the first field. The compiler [warns about this](https://www.quartz-scheduler.net/docs/4.x/reference/diagnostics/index.html.md#qz0007-wildcardsecondsfield).
:::

An expression from a crontab, from Spring or from another library can mean a different day here. See [other cron dialects](https://www.quartz-scheduler.net/docs/4.x/reference/cron-dialects/index.html.md).

## Build an expression from values

When the time comes from a user or from settings, do not put a string together. Use the builder (4.3 and later):

```csharp
builder.AddQuartz(q => q.ScheduleJob<SendDigest>(trigger => trigger
    .WithIdentity("send-digest")
    .WithCronSchedule(cron => cron.AtTime(time).OnWeekdays())));
```

[Cron expressions](https://www.quartz-scheduler.net/docs/4.x/reference/cron/index.html.md#build-an-expression-in-code) lists its methods.

## Spread the load

Many triggers at midnight all start at once. `H` picks a fixed value for each trigger from its name:

```csharp
builder.AddQuartz(q =>
{
    q.AddJob<CleanUp>(job => job.WithIdentity("clean-up").StoreDurably());

    foreach (string tenant in tenants)
    {
        q.AddTrigger<CleanUp>(trigger => trigger
            .ForJob("clean-up")
            .WithIdentity($"clean-up-{tenant}")
            .UsingJobData("tenant", tenant)
            .WithCronSchedule("0 H H(0-5) * * ?")); // once a night
    }
});
```

Each tenant gets its own minute between 0:00 and 5:59, the same one every night. The name must be stable, so call `WithIdentity`.

## When one expression is not enough

- "Every 5 minutes from 9 to 10, and every 20 minutes from 13 to 22" is two triggers. [Give the job both](https://www.quartz-scheduler.net/docs/4.x/triggers/index.html.md#give-one-job-several-triggers).
- "Every other Monday" and "every 10 days" do not fit into cron. Use a [recurrence rule](https://www.quartz-scheduler.net/docs/4.x/triggers/recurrence/index.html.md) or a [calendar interval](https://www.quartz-scheduler.net/docs/4.x/triggers/intervals/index.html.md).
- "Not on holidays" is a [calendar](https://www.quartz-scheduler.net/docs/4.x/triggers/calendars/index.html.md).

## Next

- [Cron expressions](https://www.quartz-scheduler.net/docs/4.x/reference/cron/index.html.md): every character and rule
- [Time zones and daylight saving](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md)
- [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md)

# Configure from appsettings.json

> Quartz.NET 4.x, the current version. Set scheduler options in appsettings.json or environment variables, without a rebuild.


`builder.AddQuartz(…)` reads the `Quartz` section of your configuration. There is nothing to switch on:

```json title="appsettings.json"
{
  "ConnectionStrings": {
    "Quartz": "Server=db;Database=quartz;Integrated Security=true"
  },
  "Quartz": {
    "Scheduler": {
      "InstanceName": "Digest",
      "DefaultTimeZone": "Europe/Helsinki"
    },
    "ThreadPool": {
      "MaxConcurrency": 20
    },
    "JobStore": {
      "MisfireThreshold": "00:02:00",
      "Clustering": { "CheckinInterval": "00:00:10" }
    }
  }
}
```

[Configuration options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/index.html.md) lists the sections and every option.

- **Code wins** over the file. Leave out of the code what the file should decide.
- Upper and lower case do not matter, except in names you chose, such as execution groups.
- A duration is `hours:minutes:seconds`: `"00:00:30"`.
- Changes take effect at the next start.

## Choose the database in code

Name the database in code, and take the connection string from the file. The compiler then checks the choice. A [trimmed or native app](https://www.quartz-scheduler.net/docs/4.x/configuration/native-aot/index.html.md) needs one more argument:

```csharp
builder.AddQuartz(q => q.UsePersistentStore(store =>
    store.UseSqlServer(db => db.ConnectionStringName = "Quartz")));
```

## Use environment variables

The host reads them as well. Two underscores separate the levels:

```shell
Quartz__ThreadPool__MaxConcurrency=50
Quartz__Scheduler__InstanceId=node-1
```

## Misspelled names

:::caution
Outside `JobStore`, a misspelled option is ignored without a message, and the default stays. `Quartz:Scheduler:IdelWaitTime` does nothing.
:::

In the `JobStore` section, an app with a database store refuses to start and names the unknown key.

## Put jobs and triggers in the file

A `Schedule` section declares them. [Schedule from JSON and XML files](https://www.quartz-scheduler.net/docs/4.x/configuration/schedule-files/index.html.md) shows the format.

A job declared with attributes can take its schedule from the configuration instead, which keeps the rest in code. See [Change a schedule in configuration](https://www.quartz-scheduler.net/docs/4.x/jobs/attributes/index.html.md#configuration).

## Several schedulers

Give each one an entry under `Schedulers`, and call `builder.AddQuartzSchedulers()`. See [Several schedulers in one process](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md#configure-them-from-a-file).

## Flat keys from 3.x

Keys such as `"quartz.threadPool.maxConcurrency": "20"` still work inside the section, also mixed with the form above. Do not write new ones. [quartz.* property keys](https://www.quartz-scheduler.net/docs/4.x/reference/property-keys/index.html.md) gives the option for each.

## Next

- [Configuration options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/index.html.md)
- [Database store options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/database/index.html.md)
- [Schedule from JSON and XML files](https://www.quartz-scheduler.net/docs/4.x/configuration/schedule-files/index.html.md)

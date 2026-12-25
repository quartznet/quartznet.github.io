# Declare jobs with attributes

> Quartz.NET 4.x, the current version. Put a job's name, schedule and behavior on its class, and register all of them with one call.


`[QuartzJob]` declares a job, and each trigger attribute gives it a schedule:

```csharp title="ImportPrices.cs"
[QuartzJob(Name = "import-prices", Group = "imports")]
[CronTrigger("0 0 6 ? * MON-FRI", TimeZone = "Europe/Helsinki")]
[CronTrigger("0 0 12 ? * SAT", Name = "import-prices-saturday")]
public sealed class ImportPrices(IFeed feed) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return feed.Import(cancellationToken);
    }
}
```

`AddDeclaredJobs()` registers every declared job of the project:

```csharp title="Program.cs"
builder.AddQuartz(q => q.AddDeclaredJobs());
builder.AddQuartzHostedService(options => options.WaitForJobsToComplete = true);
```

The compiler generates this method from your attributes, so nothing is searched for at run time, and it works with trimming and native AOT. The method exists once the project has a job with `[QuartzJob]`. A wrong cron expression or interval [fails the build](https://www.quartz-scheduler.net/docs/4.x/reference/diagnostics/index.html.md).

Attributes need 4.2 or later. [Run a job on a schedule](https://www.quartz-scheduler.net/docs/4.x/jobs/recurring/index.html.md) compares them with the other ways.

## `[QuartzJob]`

| Property | Default | What it sets |
|---|---|---|
| `Name` | The class name | The name of the job |
| `Group` | `DEFAULT` | The group of the job |
| `Description` | None | A text for people |
| `Durable` | `false` | Keep the job when it has no trigger. Always on for a job without a schedule |
| `RequestRecovery` | `false` | Run again [after a crash](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md#recovery) |
| `Scheduler` | All | The [one scheduler](#several-schedulers) that gets the job |

:::tip[Set the name]
A database store recognizes the job by its name. With a `Name`, you can rename the class later and the job stays the same. See [Rename or move a job class](https://www.quartz-scheduler.net/docs/4.x/jobs/rename/index.html.md).
:::

## Run at fixed times: `[CronTrigger]` {#cron}

The argument is a [cron expression](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md) with seconds. `TimeZone` takes an IANA or Windows id. Without it, the scheduler's default time zone applies, which is the server's unless you set one.

Repeat the attribute for more schedules.

## Run at an interval: `[SimpleTrigger]` {#interval}

The argument is a time span (4.3 and later). This job runs when the scheduler starts, and then every ten minutes:

```csharp
[QuartzJob(Name = "poll-orders")]
[SimpleTrigger("00:10:00")]
public sealed class PollOrders(IFeed feed) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return feed.Import(cancellationToken);
    }
}
```

A day is `"1.00:00:00"`.

| Property | Default | What it sets |
|---|---|---|
| `RepeatCount` | `-1`, forever | How often it repeats after the first run |
| `MeasureIntervalFromCompletion` | `false` | Count the interval from the end of the last run (4.7 and later) |

## Properties of both triggers {#trigger-properties}

| Property | Default | What it sets |
|---|---|---|
| `Name` | The job's name, then `-2`, `-3` | The name of the trigger |
| `Group` | The job's group | The group of the trigger |
| `ConfigurationKey` | None | [Where configuration can replace the schedule](#configuration) |
| `MisfireInstruction` | The scheduler's | What to do about a [missed run](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md) |
| `MisfireThreshold` | The store's | How late a run may start, such as `"00:05:00"` (4.6 and later) |
| `Priority` | `5` | Who goes first when all workers are busy |
| `ExecutionGroup` | The job's | The [group whose limit](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md) applies |
| `Description` | None | A text for people |

The generated names follow the order of the attributes. If a job has several schedules, name each one, so that adding or moving an attribute does not rename the others.

## Change a schedule in configuration {#configuration}

`ConfigurationKey` names a setting that replaces the schedule (4.3 and later). The value in the attribute is the default:

```csharp
[QuartzJob(Name = "import-stock")]
[CronTrigger("0 0 6 * * ?", ConfigurationKey = "Jobs:ImportStock:Cron")]
public sealed class ImportStock(IFeed feed) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return feed.Import(cancellationToken);
    }
}
```

```json title="appsettings.json"
{
  "Jobs": {
    "ImportStock": {
      "Cron": "0 30 5 * * ?"
    }
  }
}
```

| Setting | Effect |
|---|---|
| Not there | The attribute's schedule applies |
| A cron expression, or an interval for `[SimpleTrigger]` | Replaces it |
| `-` | Switches the trigger off, and removes it from the store (4.7 and later) |
| Anything else, or empty | The app fails at startup |

The setting is read when the app starts. A job whose only trigger is switched off is not stored, unless it is durable.

## Retries, limits and timeouts {#behavior}

These attributes work on every job class, declared or not:

```csharp
[QuartzJob(Name = "import-customers", RequestRecovery = true)]
[CronTrigger("0 0 1 * * ?")]
[DisallowConcurrentExecution]
[RetryPolicy(3, "00:05:00")]
[JobTimeout("00:30:00")]
[ExecutionGroup("imports")]
public sealed class ImportCustomers(IFeed feed) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return feed.Import(cancellationToken);
    }
}
```

| Attribute | Read more |
|---|---|
| `[DisallowConcurrentExecution]` | [Prevent overlapping runs](https://www.quartz-scheduler.net/docs/4.x/jobs/index.html.md#overlap) |
| `[PersistJobDataAfterExecution]` | [Remember something between runs](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md#persist) |
| `[RetryPolicy]` | [Retry failed jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) |
| `[JobTimeout]` | [Job timeouts](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md). It needs `q.AddJobTimeout()` |
| `[ExecutionGroup]` | [Limit concurrent jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md) |

## What attributes cannot say

Write these in code, beside `AddDeclaredJobs()`:

- a start or end time, a calendar or job data
- a [preferred node](https://www.quartz-scheduler.net/docs/4.x/operations/node-affinity/index.html.md)
- a [calendar-interval, daily](https://www.quartz-scheduler.net/docs/4.x/triggers/intervals/index.html.md) or [recurrence](https://www.quartz-scheduler.net/docs/4.x/triggers/recurrence/index.html.md) schedule

Point the trigger at the job with the name and group from the attribute:

```csharp
builder.AddQuartz(q =>
{
    q.AddDeclaredJobs();

    q.AddTrigger<ImportPrices>(trigger => trigger
        .ForJob("import-prices", "imports")
        .WithIdentity("import-prices-campaign", "imports")
        .StartAt(new DateTimeOffset(2027, 6, 1, 0, 0, 0, TimeSpan.Zero))
        .EndAt(new DateTimeOffset(2027, 6, 30, 0, 0, 0, TimeSpan.Zero))
        .WithCronSchedule("0 0 * * * ?"));
});
```

## Several schedulers

Call `AddDeclaredJobs()` for each [scheduler](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md) that should get the jobs:

```csharp
builder.AddQuartz("reporting", q => q.AddDeclaredJobs());
```

If a project declares jobs for different schedulers, name the scheduler on the job. The others skip it:

```csharp
[QuartzJob(Name = "build-reports", Scheduler = "reporting")]
[CronTrigger("0 0 5 * * ?")]
public sealed class BuildReports(IFeed feed) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return feed.Import(cancellationToken);
    }
}
```

## Jobs in another project {#other-projects}

`AddDeclaredJobs()` is internal and covers its own project. In a library, write a public method that calls it, and call that from the app.

If the projects use `InternalsVisibleTo`, several such methods are visible at once. Call `AddDeclaredJobsFrom<Assembly>()` then, for example `AddDeclaredJobsFromAcme_Billing()` for `Acme.Billing` (4.3 and later).

## See the generated code

Set `<EmitCompilerGeneratedFiles>true</EmitCompilerGeneratedFiles>` in the project file, build, and open `QuartzDeclaredJobs.g.cs` below `obj/`.

## Remove a job {#remove}

Deleting the class or an attribute does not delete the trigger from a database store. [What a restart changes](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md) shows how to clean up.

## Next

- [Compiler diagnostics](https://www.quartz-scheduler.net/docs/4.x/reference/diagnostics/index.html.md): QZ1001 to QZ1005 are about these attributes
- [Cron triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md)
- [Time zones and daylight saving](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md)
- [Job data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md)

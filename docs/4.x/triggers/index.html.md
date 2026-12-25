# Triggers

> Quartz.NET 4.x, the current version. Choose the kind of trigger for a schedule, and set what every trigger has in common.


Use a cron trigger unless you have a reason not to. It covers most schedules:

```csharp title="Program.cs"
builder.AddQuartz(q => q.ScheduleJob<SendDigest>(trigger => trigger
    .WithIdentity("send-digest")
    .WithCronSchedule("0 0 7 ? * MON-FRI")
    .EndAt(new DateTimeOffset(2027, 12, 31, 23, 59, 59, TimeSpan.Zero))));
```

## Choose a kind

| You want | Use | Example |
|---|---|---|
| A time of day, on some days | [Cron](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md) | Weekdays at 7:00 |
| A fixed interval, or one run | [Simple](https://www.quartz-scheduler.net/docs/4.x/triggers/simple/index.html.md) | Every 5 minutes |
| An interval of days, weeks or months | [Calendar interval](https://www.quartz-scheduler.net/docs/4.x/triggers/intervals/index.html.md) | Every 10 days |
| An interval inside a daily window | [Daily](https://www.quartz-scheduler.net/docs/4.x/triggers/intervals/index.html.md#an-interval-inside-a-daily-window) | Every 72 minutes, 8:00 to 17:00 |
| A pattern cron cannot say | [Recurrence rule](https://www.quartz-scheduler.net/docs/4.x/triggers/recurrence/index.html.md) | Every other Monday |
| To run after another trigger | [Continuation](https://www.quartz-scheduler.net/docs/4.x/triggers/continuations/index.html.md) | After the import succeeds |
| One run with input, from code | [Run a job once](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md) | An email in five minutes |

## Settings every trigger has

| Method | Default | What it does |
|---|---|---|
| `WithIdentity` | A random name | Names the trigger. Always set it |
| `ForJob` | | The job to run, when the trigger is built apart from it |
| `StartAt`, `StartNow` | Now | When the schedule begins |
| `EndAt` | None | The last moment the trigger may fire. A run due exactly then still happens |
| `WithPriority` | 5 | Who goes first when workers are short |
| `UsingJobData` | | [Data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md) for the runs of this trigger |
| `WithCalendarName` | None | [Dates to leave out](https://www.quartz-scheduler.net/docs/4.x/triggers/calendars/index.html.md) |
| `WithMisfireThreshold` | The store's | How late a run may start. See [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md) |
| `WithOverlapPolicy` | Run side by side | What happens when the last run [is still going](https://www.quartz-scheduler.net/docs/4.x/triggers/overlap/index.html.md) |
| `WithRetryPolicy` | The job's | [Retries](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) after a failure |
| `WithJobTimeout` | The job's | [How long a run may take](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md) (4.10 and later) |
| `WithExecutionGroup` | None | The group whose [concurrency limit](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md) applies |
| `WithPreferredNode` | None | The [cluster node](https://www.quartz-scheduler.net/docs/4.x/operations/node-affinity/index.html.md) to run on |

Priority only decides between triggers that are due at the same time. A higher number goes first.

## Give one job several triggers

Add the job once and make it durable. Then add each trigger with `ForJob`:

```csharp
builder.AddQuartz(q =>
{
    q.AddJob<SyncOrders>(job => job
        .WithIdentity("sync-orders")
        .StoreDurably()
        .UsingJobData("batch-size", 50));

    q.AddTrigger<SyncOrders>(trigger => trigger
        .ForJob("sync-orders")
        .WithIdentity("sync-orders-hourly")
        .WithCronSchedule("0 0 * * * ?"));

    q.AddTrigger<SyncOrders>(trigger => trigger
        .ForJob("sync-orders")
        .WithIdentity("sync-orders-nightly")
        .WithCronSchedule("0 30 2 * * ?")
        .UsingJobData("batch-size", 500)); // wins over the job's value
});
```

- The job reads `context.MergedJobDataMap`. Where both have a key, the trigger's value wins.
- Without `StoreDurably()`, a job is deleted together with its last trigger.
- To add a trigger to a stored job while the app runs, call [`ScheduleJob`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ischeduler/) with the trigger alone.

To run a job each time the scheduler starts, use `RunAtStartup`. See [Run a job once](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md).

## See when a trigger fires next

`GetUpcomingFireTimes` (4.7 and later) lists up to 100 coming fire times. `DescribeSchedule` (4.8 and later) puts the schedule into words:

```csharp
TriggerKey key = new("send-digest");

List<DateTimeOffset>? next = await scheduler.GetUpcomingFireTimes(
    key,
    count: 10,
    cancellationToken);

ITrigger? trigger = await scheduler.GetTrigger(key, cancellationToken);
string? text = trigger?.DescribeSchedule(); // "Every weekday at 07:00 (Europe/Helsinki)"
```

- The list leaves out what the trigger's calendar excludes. It is `null` when the trigger does not exist.
- A paused trigger answers the times it would have if it were resumed.
- Show the description to people, and do not parse it. The wording can change in any release.

To check a schedule before you store it, see [Test jobs and schedules](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md).

## Next

- [Cron triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md)
- [Time zones and daylight saving](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md)
- [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md): what happens to a run that was missed
- [Reschedule and edit triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/reschedule/index.html.md)
- [What a restart changes](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md)

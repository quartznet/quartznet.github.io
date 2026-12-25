# Simple triggers

> Quartz.NET 4.x, the current version. Run a job at a fixed interval, a number of times, or once.


This job runs when the app starts and every five minutes after that:

::::tabs[Declare a job]

:::tab[Attributes]

```csharp title="SyncOrders.cs"
[QuartzJob(Name = "sync-orders")]
[SimpleTrigger("00:05:00")]
public sealed class SyncOrders(IOrderApi orders) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return orders.Sync(cancellationToken);
    }
}
```

Register it with `q.AddDeclaredJobs()`.

:::

:::tab[Fluent]

```csharp title="Program.cs"
builder.AddQuartz(q => q.ScheduleJob<SyncOrders>(trigger => trigger
    .WithIdentity("sync-orders")
    .WithSimpleSchedule(TimeSpan.FromMinutes(5))));
```

:::

:::tab[Lambda]

```csharp title="Program.cs"
builder.AddQuartz(q => q.ScheduleJob(
    "sync-orders",
    static (IOrderApi orders, CancellationToken cancellationToken) =>
        orders.Sync(cancellationToken),
    trigger => trigger.WithSimpleSchedule(TimeSpan.FromMinutes(5))));
```

:::

::::

The interval counts from the start of the trigger, not from the clock. For runs at :00, :05 and :10, use the [cron trigger](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md) `0 0/5 * * * ?`.

## Stop after a number of runs

`repeatCount` counts the runs after the first one:

```csharp
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("sync-orders-at-opening")
    .ForJob("sync-orders")
    .StartAt(opening)
    .WithSimpleSchedule(TimeSpan.FromSeconds(10), repeatCount: 5) // six runs
    .Build();
```

## Stop at a time

```csharp
ITrigger trigger = TriggerBuilder.Create()
    .WithIdentity("sync-orders-until-closing")
    .ForJob("sync-orders")
    .WithSimpleSchedule(TimeSpan.FromMinutes(5))
    .EndAt(closing)
    .Build();
```

With both a count and an end time, the trigger stops at whichever comes first.

## Wait between runs

By default an interval is measured from one planned start to the next. A long run can therefore overlap the next one. `MeasureIntervalFromCompletion` (4.7 and later) waits until the run is complete, then counts the interval:

```csharp
builder.AddQuartz(q => q.ScheduleJob<SyncOrders>(trigger => trigger
    .WithIdentity("sync-orders")
    .WithSimpleSchedule(schedule => schedule
        .WithInterval(TimeSpan.FromSeconds(30))
        .RepeatForever()
        .MeasureIntervalFromCompletion())));
```

| | From the start (default) | From completion |
|---|---|---|
| A 10-second job, every 30 seconds, starts at | 0, 30, 60 s | 0, 40, 80 s |
| A run that takes longer than the interval | May overlap the next | Delays the next |
| [Overlap policy](https://www.quartz-scheduler.net/docs/4.x/triggers/overlap/index.html.md) | Applies | Not needed |

- Other triggers of the job can still run beside it. Put `[DisallowConcurrentExecution]` on the job to prevent that.
- With a retry policy, the interval counts from the end of the last attempt.
- With a database, run the [4.7 schema change](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md) and update every node first. An older node measures from the start.

## Run once

A trigger without a schedule is a simple trigger that fires once, at `StartAt` or now. For a single run with input, `scheduler.ScheduleJob<TJob, TInput>` is shorter: see [Run a job once](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md).

## Limits

- The interval must be longer than zero when the trigger repeats.
- A start time in the past means now.
- The interval is real time. When daylight saving starts or ends, the time of day of the runs [moves by an hour](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md).

## Next

- [Overlap policies](https://www.quartz-scheduler.net/docs/4.x/triggers/overlap/index.html.md)
- [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md)
- [Calendar-interval and daily triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/intervals/index.html.md): every 10 days, or every 72 minutes between 8:00 and 17:00

# Control the clock

> Quartz.NET 4.x, the current version. Give a scheduler a TimeProvider, and move its time forward in a test.


A scheduler reads the time from a .NET `TimeProvider`. In production you set nothing: it uses the system clock. In a test, hand it a clock you control:

```csharp
builder.AddQuartz(q => q.UseTimeProvider(clock));
```

`QuartzSchedulerBuilder.Create(q => q.UseTimeProvider(clock))` does the same [without a host](https://www.quartz-scheduler.net/docs/4.x/configuration/without-a-host/index.html.md).

## Move time in a test

`FakeTimeProvider` is in the package `Microsoft.Extensions.TimeProvider.Testing`. When you advance it, the scheduler wakes up and runs what is due:

<!-- Not a compiled sample: `FakeTimeProvider` comes from `Microsoft.Extensions.TimeProvider.Testing`,
     which the samples project does not reference. -->

```csharp
FakeTimeProvider clock = new(new DateTimeOffset(2027, 3, 1, 6, 59, 0, TimeSpan.Zero));

builder.AddQuartz(q =>
{
    q.UseTimeProvider(clock);
    q.ScheduleJob<SendDigest>(trigger => trigger
        .WithIdentity("send-digest")
        .WithCronSchedule("0 0 7 * * ?", cron => cron.InTimeZone(TimeZoneInfo.Utc)));
});

// Later, with the scheduler running:
clock.Advance(TimeSpan.FromMinutes(1)); // it is 7:00, and the job runs
```

The clock drives everything that waits: triggers, misfires, retries and cluster check-in. Only a shutdown uses real time, so a test cannot hang on it.

Many tests need no scheduler at all: compute the times of a trigger and compare them. [Test jobs and schedules](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md) shows both kinds.

## Give your own triggers the clock

A trigger you declare inside `AddQuartz` gets the scheduler's clock. A trigger you build yourself does not, unless you pass it:

```csharp
ITrigger trigger = TriggerBuilder.Create(clock)
    .WithIdentity("send-digest-hourly")
    .ForJob("send-digest")
    .WithSimpleSchedule(schedule => schedule
        .WithInterval(TimeSpan.FromHours(1))
        .RepeatForever())
    .Build();
```

:::caution
`TriggerBuilder.Create()` without a clock starts the trigger at the **real** current time. A scheduler whose fake clock says 2027 then waits for a day that never comes, or treats the run as missed.
:::

[`DateBuilder`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.datebuilder/) takes a clock as well:

```csharp
DateTimeOffset start = DateBuilder.Create(clock)
    .InMonthOnDay(3, 15)
    .AtHourOfDay(9)
    .Build();
```

## Read the clock in a job

Take the `TimeProvider` in the constructor rather than calling `DateTime.Now`, and the same fake clock drives the job:

```csharp
public sealed class ExpireOrders(TimeProvider clock, IOrders orders) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        DateTimeOffset limit = clock.GetUtcNow().AddDays(-30);
        return orders.ExpireBefore(limit, cancellationToken);
    }
}
```

## Which clock is used

The first that exists:

1. `UseTimeProvider(…)` on this scheduler
2. A `TimeProvider` registered in the service container
3. The system clock

With [several schedulers](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md), a clock given to a **named** one is for that scheduler only. Its jobs still get the container's `TimeProvider` in their constructor. On the scheduler without a name, `UseTimeProvider` replaces the container's clock, for the whole app.

## Time zones are separate

The clock says what moment it is. The time zone of a trigger says when "seven o'clock" is, and a fake clock does not change that. [Time zones and daylight saving](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md) covers zones.

## Next

- [Test jobs and schedules](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md)
- [Time zones and daylight saving](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md)
- [Run without a host](https://www.quartz-scheduler.net/docs/4.x/configuration/without-a-host/index.html.md)

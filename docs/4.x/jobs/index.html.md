# Write a job

> Quartz.NET 4.x, the current version. Write a job class, give it services, and decide what happens when it fails or overlaps.


A job is a class with one method, `Execute`:

```csharp title="ExpireCarts.cs"
public sealed class ExpireCarts(ICartStore carts, ILogger<ExpireCarts> logger) : IJob
{
    public async ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        int expired = await carts.DeleteExpired(cancellationToken);
        logger.LogInformation("Deleted {Count} expired carts", expired);
    }
}
```

- Pass `cancellationToken` on. Without it, neither a shutdown nor a [timeout](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md) can stop the job.
- Keep no state in fields. Quartz creates a new object for each run.
- Let exceptions out. Quartz catches and logs them, and can [retry](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) the run.

If a run needs input, implement `IJob<TInput>` instead. [Job data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md) shows how.

A class does nothing until something schedules it: [on a schedule](https://www.quartz-scheduler.net/docs/4.x/jobs/recurring/index.html.md) or [once](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md).

## Use services

The constructor takes any service your app has registered. Each run has a dependency injection scope of its own, so a scoped service such as an EF Core `DbContext` belongs to one run. You do not register the job class yourself.

A job cannot take `IScheduler` or `ISchedulerFactory` in its constructor: the app fails at startup. Use `context.Scheduler`, which is the scheduler that runs the job.

If a required service is missing, the job never starts, and all its triggers go to the `Error` state. They stay there until you [reset them](https://www.quartz-scheduler.net/docs/4.x/triggers/reschedule/index.html.md).

To prepare the scope before the job is created, for example with the current tenant, see [Job middleware](https://www.quartz-scheduler.net/docs/4.x/jobs/middleware/index.html.md#set-up-the-jobs-scope). To create jobs in another way, set your own `IJobFactory` with `q.UseJobFactory<T>()`.

## Read what is running

The context describes the run:

| Property | What it holds |
|---|---|
| `JobDetail.Key`, `Trigger.Key` | The names of the job and the trigger |
| `ScheduledFireTimeUtc` | The time the schedule asked for |
| `FireTimeUtc` | The time the run started |
| `PreviousFireTimeUtc`, `NextFireTimeUtc` | The neighboring runs of this trigger |
| `MergedJobDataMap` | The [data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md#use-named-values) of the job and the trigger |
| `RetryAttempt` | `0`, or the number of the [retry](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) |
| `Recovering` | Whether this run [repeats an interrupted one](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md#recovery) |
| `Result` | Set it to [report what the run achieved](https://www.quartz-scheduler.net/docs/4.x/jobs/results/index.html.md) |

Use `ScheduledFireTimeUtc`, not the clock, to decide which day or hour a run is about. It stays the same when the run is late or retried.

## When a job throws {#exceptions}

The run is recorded as failed, and the trigger continues with its schedule. The job runs again only if a [retry policy](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) says so.

You can throw any exception. Throw a [`JobExecutionException`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.jobexecutionexception/) to tell the scheduler something more:

```csharp
throw new JobExecutionException(exception) { UnscheduleFiringTrigger = true };
```

| Property | What happens |
|---|---|
| `UnscheduleFiringTrigger` | This trigger never fires again |
| `UnscheduleAllTriggers` | No trigger of the job fires again |
| `RefireImmediately` | The same run starts over at once. [Prefer a retry policy](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md#retry-at-once) |

`RefireImmediately` wins when several are set.

An `OperationCanceledException` after the token was canceled is not a failure. The run is recorded as canceled.

## Prevent overlapping runs {#overlap}

When a run takes longer than its interval, the next one starts beside it. `[DisallowConcurrentExecution]` prevents that:

```csharp
[DisallowConcurrentExecution]
public sealed class RebuildSearchIndex(ISearchIndex index) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return index.Rebuild(cancellationToken);
    }
}
```

- It applies to one job key, not to the class. Two jobs of the same class with different names still run side by side.
- With a clustered store it holds across all servers. Servers with in-memory stores know nothing of each other.
- A trigger that has to wait can [misfire](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md). Its misfire instruction then says whether the run is late or skipped.

To decide per trigger, use an [overlap policy](https://www.quartz-scheduler.net/docs/4.x/triggers/overlap/index.html.md). To limit many different jobs together, use an [execution group](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md).

## Keep a job without a trigger {#durable}

A job is deleted together with its last trigger. A durable job stays, so you can [run it on demand](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md#run-a-stored-job-now) or schedule it later:

```csharp
builder.AddQuartz(q => q.AddJob<RebuildSearchIndex>(job => job
    .WithIdentity("rebuild-search-index")
    .StoreDurably()));
```

## Next

- [Run a job on a schedule: three ways](https://www.quartz-scheduler.net/docs/4.x/jobs/recurring/index.html.md)
- [Run a job once](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md)
- [Job data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md)
- [Retry failed jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md)
- [Recovery and duplicate runs](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md)
- [Test jobs and schedules](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md)

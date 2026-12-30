# Execution history

> Quartz.NET 4.x, the current version. Keep a record of every run, read it from code, and decide how long it stays.


With a database store, keep the history in the same database (4.2 and later). All nodes write to it, and every node can read it:

```csharp title="Program.cs"
builder.AddQuartz(q => q.UsePersistentStore(store =>
{
    store.UseSqlServer(connectionString);
    store.ConfigureStore(options => options.StoreJobDataAsStrings = true);
    store.UseExecutionHistory();
}));
```

The [dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md), the [HTTP API](https://www.quartz-scheduler.net/docs/4.x/http-api/history/index.html.md) and [job health](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md) read this history. A scheduler without a database can keep one in memory. It is lost when the app stops, and each process has its own:

```csharp
builder.Services.AddQuartzExecutionHistory();
```

The dashboard and the HTTP API turn the one in memory on for you.

- With several schedulers in one app, call `UseExecutionHistory()` on each. One without it writes to the history of the default scheduler.
- A [cluster observer](https://www.quartz-scheduler.net/docs/4.x/configuration/schedule-only/index.html.md) only reads the history (4.11 and later).

:::caution[An existing database needs the history tables]
A database created by an earlier version may lack them, and the app then does not start. The error names the scripts to run. See [Schema changes in 4.x releases](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md).
:::

## How long it stays

A run is kept for 24 hours, and at most 2,000 runs per scheduler. For most apps that is too short:

```csharp
builder.Services.AddQuartzExecutionHistory(options =>
{
    options.Retention = TimeSpan.FromDays(7);
    options.RetentionByResult[JobRunResult.Failed] = TimeSpan.FromDays(30);
    options.MaxEntriesPerJob = 500;
    options.MaxEntriesPerScheduler = 50_000;
});
```

| `ExecutionHistoryOptions` | Default | What it does |
|---|---|---|
| `Retention` | 24 hours | How long a run is kept |
| `RetentionByResult` (4.4) | None | Another time for `Succeeded`, `Failed`, `Cancelled` or `Skipped` |
| `MisfireRetention` (4.4) | As `Retention` | How long misfires are kept |
| `MaxEntriesPerJob` (4.4) | `0`, no limit | The most runs per job. Failed runs do not count and are kept |
| `MaxEntriesPerScheduler` | `2000` | The most runs per scheduler, whatever their result. `0` turns the history off |

One node of a cluster removes old rows from time to time, so the tables can hold more for a while. Give all nodes the same values.

## Read it

```csharp
IExecutionHistoryStore? history =
    await scheduler.GetExecutionHistoryStore(cancellationToken);
if (history is null)
{
    return; // this scheduler keeps no history
}

PagedResult<ExecutionHistoryEntry> failures = await history.QueryExecutions(
    new ExecutionHistoryQuery
    {
        SchedulerName = scheduler.SchedulerName,
        Job = new JobKey("send-digest"),
        Results = [JobRunResult.Failed],
        Take = 20
    },
    cancellationToken);

foreach (ExecutionHistoryEntry run in failures.Items)
{
    Console.WriteLine($"{run.FiredAtUtc:u} {run.ExceptionMessage ?? run.Summary}");
}
```

`GetExecutionHistoryStore` is in 4.11 and later. Always name the scheduler, because one history can hold several.

| `ExecutionHistoryQuery` | Finds |
|---|---|
| `Job`, `Trigger` | The runs of one job or trigger |
| `FireInstanceId` | One run, by the id in its log lines and trace |
| `FiredFrom`, `FiredBefore` | Runs in a period. The end is not included |
| `Results` | Runs with one of these results |
| `FailedFinally` | Failed runs that are not retried |
| `HasFailedItems` (4.10) | Runs in which an [item](https://www.quartz-scheduler.net/docs/4.x/jobs/results/index.html.md) failed |
| `Skip`, `Take` | One page |

Each row has the time, the duration, the node and the result, together with the exception or what the job [reported](https://www.quartz-scheduler.net/docs/4.x/jobs/results/index.html.md). From 4.9 it also has the time the run was due (`DueTimeUtc`), how late it started (`StartDelay`), the type of the exception (`ExceptionType`), and whether the schedule, a person or a backfill started it (`Origin`). `QueryMisfires` lists the runs that did not happen in time.

A row is written when the run ends. To wait for a run you started, use [Run a job once](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md).

:::caution[Read only]
Do not write to the store. Quartz takes a row you add for a run it made. To keep the history somewhere else, [write your own store](https://www.quartz-scheduler.net/docs/4.x/extend/history-store/index.html.md).
:::

## The state of a job

For each job, the history also keeps a summary that outlives the single runs (4.4 and later):

```csharp
JobRunStatus? status = await history.GetJobRunStatus(
    scheduler.SchedulerName, new JobKey("send-digest"), cancellationToken);

if (status is { ConsecutiveFailures: > 0 })
{
    Console.WriteLine(
        $"Failed {status.ConsecutiveFailures} times in a row, "
        + $"last success {status.LastSucceededAtUtc:u}: {status.LastFailureMessage}");
}
```

| `JobRunStatus` | What it holds |
|---|---|
| `LastFiredAtUtc`, `LastResult`, `LastDuration`, `LastSummary` | The latest run |
| `LastSucceededAtUtc` | The latest success. A run with nothing to do counts |
| `LastFailedAtUtc`, `LastFailureMessage` | The latest failure |
| `ConsecutiveFailures` | Failures in a row. A failure that is retried does not count until the last retry |
| `RunCount`, `FailureCount` | All runs, and those that failed for good |

`QueryJobRunStatuses` lists many jobs at once, and `Failing = true` only those that fail. `QueryTriggerRunStatuses` (4.9 and later) does the same per trigger, without manual runs and backfills. To find the jobs that need you, use [`GetJobHealth`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.schedulerjobhealthextensions/).

## Count runs over time

Statistics are in 4.4 and later:

```csharp
ExecutionStatistics statistics = await history.QueryExecutionStatistics(
    new ExecutionStatisticsQuery
    {
        SchedulerName = scheduler.SchedulerName,
        FiredFrom = timeProvider.GetUtcNow().AddDays(-1),
        BucketSize = TimeSpan.FromHours(1)
    },
    cancellationToken);

foreach (ExecutionStatisticsBucket hour in statistics.Buckets)
{
    Console.WriteLine(
        $"{hour.StartUtc:u} {hour.RunCount} runs, "
        + $"{hour.FailedCount} failed, p95 {hour.P95Duration}");
}
```

- A bucket is at least one minute long. Days start at midnight UTC.
- Hours without a run are left out.
- The filters are those of `ExecutionHistoryQuery`, and `JobGroup`.
- It counts what the history still holds.
- It needs SQL Server 2012, MySQL 8.0, SQLite 3.25 or Firebird 3 at least.

For long periods and alerts, [metrics](https://www.quartz-scheduler.net/docs/4.x/operations/telemetry/index.html.md) are the better source.

## Find the jobs that fail most or run longest

`QueryJobExecutionStatistics` counts the same runs per job (4.11 and later):

```csharp
JobExecutionStatistics ranking = await history.QueryJobExecutionStatistics(
    new JobExecutionStatisticsQuery
    {
        SchedulerName = scheduler.SchedulerName,
        FiredFrom = timeProvider.GetUtcNow().AddDays(-7),
        Order = JobExecutionStatisticsOrder.MostFailures,
        Take = 5
    },
    cancellationToken);

foreach (JobExecutionStatisticsEntry job in ranking.Jobs)
{
    Console.WriteLine(
        $"{job.Job}: {job.FailedCount} of {job.RunCount} runs failed, "
        + $"{job.TotalDuration} in total");
}
```

- `MostFailures` is the default order. It counts every failed attempt and leaves out jobs without one. `LongestTotalDuration` ranks by the time all runs of a job took together.
- `Take` is 10 by default and at most 100. Jobs that tie are ordered by group and name.
- Each job also has `AverageDuration` and `MaxDuration`.
- The filters are those of `ExecutionStatisticsQuery`.

## Run a failed job again

Keep the input of each run to repeat it later (4.4 and later):

```csharp
builder.Services.AddQuartzExecutionHistory(options => options.RecordInput = true);
```

```csharp
ExecutionHistoryEntry? failed = await history.GetExecution(
    scheduler.SchedulerName, entryId, cancellationToken);

if (failed is { Input: { } input })
{
    await scheduler.TriggerJob(
        new JobKey(failed.JobName, failed.JobGroup),
        new JobDataMap { [SchedulerConstants.JobInput] = input },
        cancellationToken);
}
```

The dashboard has a button for this.

- It keeps the input of an [`IJob<TInput>`](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md), not other job data.
- An input larger than `MaxInputBytes`, 16 KB by default, is not kept. `InputTooLarge` is then `true`.
- The job must still exist. `ScheduleJob<TJob, TInput>` keeps it. Give any other job `StoreDurably()`.

:::caution[Inputs can hold secrets]
The history stores the input as plain text, and everyone who may view the scheduler can read it. That is why it is off by default.
:::

## One job, many runs at once

Runs of the same job that end at the same moment wait for each other, because each updates the summary of the job. If that slows you down, write in the background (4.6 and later):

```csharp
builder.Services.AddQuartzExecutionHistory(options =>
    options.WriteBehindInterval = TimeSpan.FromSeconds(1));
```

A run then shows up to a second later. A crash loses the rows that were not written yet. A normal shutdown writes them first. If the database rejects a write, event `3164` says how many rows were lost.

The history never makes a job fail. A row that cannot be written is logged and dropped.

## Next

- [Jobs that need attention](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md)
- [Report a job's result](https://www.quartz-scheduler.net/docs/4.x/jobs/results/index.html.md)
- [History, timeline and action log](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md) on the dashboard
- [Read execution history](https://www.quartz-scheduler.net/docs/4.x/http-api/history/index.html.md) over HTTP

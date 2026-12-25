# Progress and execution logs

> Quartz.NET 4.x, the current version. Show how far a running job is, and keep what it logged with its history.


Call `ReportProgress` as often as you like (4.3 and later). The [dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/triage/index.html.md) shows a bar with your message:

```csharp
public sealed class ExportCatalog(ICatalog catalog) : IJob
{
    public async ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        const int pages = 40;
        for (int page = 1; page <= pages; page++)
        {
            await catalog.ExportPage(page, cancellationToken);
            context.ReportProgress(page * 100 / pages, $"page {page} of {pages}");
        }
    }
}
```

- The call returns at once. Quartz saves the progress at most once a second, and only when it changed.
- The percentage is from 0 to 100. Anything else throws.
- The message is optional and is cut to 250 characters.
- Progress belongs to one run. It is gone when the run ends, and a retry starts without any.

## Read progress in code {#read}

```csharp
PagedResult<FireInstance> running = await scheduler.QueryFireInstances(
    new FireInstanceQuery(),
    cancellationToken);

foreach (FireInstance run in running.Items)
{
    Console.WriteLine($"{run.JobKey}: {run.Progress}% {run.ProgressMessage}");
}
```

`Progress` is `null` until the job reports something. With a clustered store, this lists the runs of all servers.

To react to each change, implement `JobProgressChanged` in a [job listener](https://www.quartz-scheduler.net/docs/4.x/jobs/listeners/index.html.md) (4.4 and later):

```csharp
public sealed class ProgressFeed(ILogger<ProgressFeed> logger) : IJobListener
{
    public ValueTask JobProgressChanged(
        IJobExecutionContext context,
        FireInstanceProgress progress,
        CancellationToken cancellationToken = default)
    {
        logger.LogInformation("{Job}: {Percent}%", context.JobDetail.Key, progress.Percent);
        return ValueTask.CompletedTask;
    }
}
```

It hears only the jobs of its own process, at most once a second for each run.

## Keep the log of each run {#logs}

```csharp
builder.AddQuartz(q => q.UseExecutionLogCapture());
```

Quartz then stores what the job logs through `ILogger` with the run in the [execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) (4.3 and later). The job itself does not change, and your other log providers get the same lines.

| Option | Default | What it limits |
|---|---|---|
| `MaxLines` | 200 | Lines kept for each run. At least 1 |
| `MaxBytes` | 16 KB | Size kept for each run. At least 256 bytes |

When a log is too long, the oldest lines go first, and the log starts with a note about it.

- Call `UseExecutionLogCapture` before you add [middleware](https://www.quartz-scheduler.net/docs/4.x/jobs/middleware/index.html.md), so that its lines are kept too.
- Log levels apply as for any provider. To set one only for these logs, use the provider name `QuartzExecutionLog`.
- Do not log secrets. Everyone who can read the history sees these lines.

## Read a log {#read-log}

The dashboard shows the log on the page of a run, and of a run that is still going (4.9 and later). In code, load the run by the `EntryId` of its history row (`GetExecutionHistoryStore` needs 4.11):

```csharp
IExecutionHistoryStore? history =
    await scheduler.GetExecutionHistoryStore(cancellationToken);

if (history is not null)
{
    ExecutionHistoryEntry? run = await history.GetExecution(
        scheduler.SchedulerName,
        entryId,
        cancellationToken);
    Console.WriteLine(run?.Log);
}
```

A list of runs from the database leaves the logs out. Only `GetExecution` returns one.

## Update the database {#database}

A database created before 4.3 needs [two scripts](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md): one for progress, one for logs. With the history in the database, the scheduler does not start without the second.

## Next

- [Report a job's result](https://www.quartz-scheduler.net/docs/4.x/jobs/results/index.html.md)
- [Execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md)
- [Traces, metrics and logs](https://www.quartz-scheduler.net/docs/4.x/operations/telemetry/index.html.md)

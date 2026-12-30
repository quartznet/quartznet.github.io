# Write a history store

> Quartz.NET 4.x, the current version. Keep the record of past runs in a system of your own, such as a log or audit service.


Quartz can keep its [execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) in memory or in the database of the job store. Write a store only if the runs belong somewhere else. To act on a run without storing it, a [listener](https://www.quartz-scheduler.net/docs/4.x/jobs/listeners/index.html.md) is enough.

Implement `IExecutionHistoryStore`. Five members are required:

```csharp
public sealed class AuditHistoryStore(IAuditLog log) : IExecutionHistoryStore
{
    public ValueTask AddExecution(
        ExecutionHistoryEntry entry,
        CancellationToken cancellationToken = default)
    {
        return log.Write(entry, cancellationToken);
    }

    public async ValueTask<PagedResult<ExecutionHistoryEntry>> QueryExecutions(
        ExecutionHistoryQuery query,
        CancellationToken cancellationToken = default)
    {
        // one row more than asked for tells whether there is another page
        List<ExecutionHistoryEntry> rows = await log.FindRuns(
            query, limit: query.Take + 1L, cancellationToken);
        int? total = query.IncludeTotalCount
            ? await log.CountRuns(query, cancellationToken)
            : null;

        return new PagedResult<ExecutionHistoryEntry>(
            rows.Take(query.Take).ToList(), rows.Count > query.Take, total);
    }

    public ValueTask AddMisfire(
        MisfireHistoryEntry entry,
        CancellationToken cancellationToken = default)
    {
        return log.Write(entry, cancellationToken);
    }

    public async ValueTask<PagedResult<MisfireHistoryEntry>> QueryMisfires(
        MisfireHistoryQuery query,
        CancellationToken cancellationToken = default)
    {
        List<MisfireHistoryEntry> rows = await log.FindMisfires(
            query, limit: query.Take + 1L, cancellationToken);
        int? total = query.IncludeTotalCount
            ? await log.CountMisfires(query, cancellationToken)
            : null;

        return new PagedResult<MisfireHistoryEntry>(
            rows.Take(query.Take).ToList(), rows.Count > query.Take, total);
    }

    public ValueTask<int> CountMisfires(
        string schedulerName,
        DateTimeOffset since,
        CancellationToken cancellationToken = default)
    {
        return log.CountMissed(schedulerName, since, cancellationToken);
    }
}
```

Register it *before* anything that turns the history on. That is `AddQuartzExecutionHistory`, the dashboard and the HTTP API:

```csharp title="Program.cs"
builder.Services.AddSingleton<IExecutionHistoryStore, AuditHistoryStore>();
builder.Services.AddQuartzExecutionHistory();
```

Do not call `UseExecutionHistory()` as well. A scheduler with a name would then use the database tables instead of your store.

## Write rows {#write}

- **Keep every property of the entry**, also those you do not know. `Result`, `Input` and others came after 4.0, and [new ones](https://www.quartz-scheduler.net/docs/4.x/extend/index.html.md#stay-compatible) can follow.
- **One store serves all schedulers and all servers of the app.** Keep `SchedulerName` and `SchedulerInstanceId` with each row.
- **Be quick.** The scheduler waits for your method at the end of each run. If it throws, the error is logged and the row is lost, but the job does not fail.
- **Delete old rows yourself.** `Retention` and the limits in `ExecutionHistoryOptions` are for the built-in stores. Two settings still apply: `RecordInput`, and `MaxEntriesPerScheduler = 0`, which turns the history off.

## Answer queries {#read}

- **Newest first**, and only the scheduler in the query.
- **`HasMore` must be exact.** Read one row more than `Take`, as the sample does. `Take` can be `int.MaxValue`.
- **Fill `TotalCount` only when asked.**
- **`CountMisfires` counts only `MisfireReason.Missed`.** `AddMisfire` also gets runs that an overlap policy skipped or a listener prevented.
- **If you cannot apply a filter, throw `NotSupportedException`.** The HTTP API then answers `501` instead of wrong rows.

## Members worth replacing {#optional}

| Member | The default | Since |
|---|---|---|
| `GetExecution` | Reads the whole history to find one row | 4.3 |
| `QueryJobRunStatuses` | Throws `NotSupportedException`. [Job health](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md) needs it | 4.4 |
| `QueryTriggerRunStatuses` | Throws `NotSupportedException` | 4.9 |
| `QueryExecutionStatistics` | Reads at most 10,000 rows, then sets `Truncated` | 4.4 |
| `QueryJobExecutionStatistics` | The same, for the ranking of jobs | 4.11 |

## Next

- [Execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md)
- [Write a job store](https://www.quartz-scheduler.net/docs/4.x/extend/job-store/index.html.md)
- [Extension points](https://www.quartz-scheduler.net/docs/4.x/extend/index.html.md)

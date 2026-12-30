# Report a job's result

> Quartz.NET 4.x, the current version. Record what a run achieved, with a summary, numbers and a result for each item.


Set `context.Result` to a [`JobRunReport`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.jobrunreport/) (4.4 and later). The [execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) and the dashboard show it:

```csharp
public sealed class ReleaseReservations(IReservations reservations) : IJob
{
    public async ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        int released = await reservations.ReleaseStale(cancellationToken);

        context.Result = released == 0
            ? JobRunReport.Skipped("nothing to release")
            : JobRunReport.Succeeded($"released {released}").With("released", released);
    }
}
```

`With` adds a number or another value to the report. Call it once for each.

| Result | Meaning | Counts as success |
|---|---|---|
| `Succeeded` | The job did its work. The default without a report | Yes |
| `Skipped` | There was nothing to do | Yes |
| `Failed` | The job threw, or reported a failure | No |
| `Cancelled` | The run was [stopped](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md) | No |

If the job throws or is stopped, that decides the result, whatever the report says. The summary, values and items are kept.

## Report each item {#items}

A run that works through tenants, files or accounts can report each one (4.10 and later). A database history needs the [4.10 scripts](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md) for it.

```csharp
public sealed class SendInvoices(IInvoices invoices) : IJob
{
    public async ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        List<JobRunItem> items = [];
        try
        {
            foreach (string tenant in await invoices.Tenants(cancellationToken))
            {
                try
                {
                    int sent = await invoices.Send(tenant, cancellationToken);
                    items.Add(JobRunItem.Succeeded(tenant, $"{sent} sent"));
                }
                catch (Exception e) when (e is not OperationCanceledException)
                {
                    items.Add(JobRunItem.Failed(tenant, e.Message));
                }
            }
        }
        finally
        {
            // also when the run is canceled, with the tenants it finished
            context.Result = JobRunReport.FromItems(items, "nightly invoices");
        }
    }
}
```

One bad item no longer stops the others. `FromItems` decides the result of the run:

| Items | Result |
|---|---|
| At least one failed | `Failed` |
| None failed, at least one succeeded | `Succeeded` |
| All skipped, or no items | `Skipped` |

The history then says `1 of 20 items failed: acme.`, followed by your own summary.

If some failures are normal and should not raise an alarm, report a success with the same items:

```csharp
context.Result = JobRunReport.Succeeded("nightly invoices") with { Items = items };
```

The failed items are still in the history, and you can filter for them.

:::caution[Let cancellation out]
Do not catch `OperationCanceledException` as the failure of an item. The run could then no longer be stopped.
:::

If the items work in parallel, collect them in a `ConcurrentBag<JobRunItem>`.

## Report a failure or throw {#report-or-throw}

| | Throw | `JobRunReport.Failed(…)` |
|---|---|---|
| [Retried](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) | **Yes** | **No** |
| Recorded as failed | Yes | Yes |
| [Continuations](https://www.quartz-scheduler.net/docs/4.x/triggers/continuations/index.html.md) for a failure run | Yes | Yes |
| Listeners get an exception | Yes | Yes |
| Trace marked as an error | Yes | Yes |
| The history shows | The exception | Your summary |

Throw when trying again can help. Report a failure when it cannot, or when half of the work is done and must not be repeated.

:::note
Before 4.10, a reported failure was only in the history. Continuations and listeners saw a success.
:::

A [listener](https://www.quartz-scheduler.net/docs/4.x/jobs/listeners/index.html.md) can tell the two apart:

```csharp
public sealed class FailureListener(ILogger<FailureListener> logger) : IJobListener
{
    public ValueTask JobWasExecuted(
        IJobExecutionContext context,
        JobExecutionException? jobException,
        CancellationToken cancellationToken = default)
    {
        if (jobException?.InnerException is JobReportedFailureException reported)
        {
            logger.LogWarning("{Job}: {Why}", context.JobDetail.Key, reported.Message);
        }

        return ValueTask.CompletedTask;
    }
}
```

## Limits

| What | Limit | Beyond it |
|---|---|---|
| Summary | 1,000 characters | Cut |
| Values from `With`, as JSON | 4,000 characters | All dropped, with a warning in the log |
| Items, as JSON | 16 KB | Failed items are kept first. The counts stay right |
| Key of an item | 200 characters | Cut |
| Message of an item | 500 characters | Cut |

Values can be text, numbers, `bool`, dates, times, `Guid` and enums. Anything else is stored as its text.

## Where the result appears {#where}

| Place | What you see |
|---|---|
| [Execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) | `Result`, `Summary`, `MetricsJson`, `Items` |
| [Dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md) | The result, the summary, the values and a table of the items |
| [Jobs that need attention](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md) | Jobs that failed last time, or have not succeeded for too long |
| [Metrics and traces](https://www.quartz-scheduler.net/docs/4.x/operations/telemetry/index.html.md) | The tag `quartz.job.result` |

You need the execution history for all but the last. To wait for the result in code, use [`TriggerJobAndWait`](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md#wait).

## Your own report type {#own-type}

Implement [`IJobRunReport`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ijobrunreport/) if your jobs already return a result object. Its `Items` property reports items (4.11 and later). Any other object in `context.Result` is passed to listeners, but not recorded.

## Next

- [Execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md)
- [Jobs that need attention](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md)
- [Progress and execution logs](https://www.quartz-scheduler.net/docs/4.x/jobs/progress/index.html.md)
- [Retry failed jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md)

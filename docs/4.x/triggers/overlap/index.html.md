# Overlap policies

> Quartz.NET 4.x, the current version. Decide what a trigger does when its last run has not finished.


By default, runs overlap: the next one starts beside the one that is still going. An overlap policy (4.3 and later) changes that for one trigger:

```csharp
builder.AddQuartz(q => q.ScheduleJob<SyncOrders>(trigger => trigger
    .WithIdentity("sync-orders")
    .WithCronSchedule("0 0/5 * * * ?")
    .WithOverlapPolicy(OverlapPolicy.Skip)));
```

| Policy | The new run | Choose it when |
|---|---|---|
| `Skip` | Is dropped | The next run does the same work anyway |
| `BufferOne` | Waits, then starts. At most one waits | No update may be missed |
| `CancelPrevious` | Starts, and the old run is asked to stop | Only the newest result matters |
| `AllowAll`, `Default` | Starts beside the old one | Runs do not affect each other |

## Overlap policy or `[DisallowConcurrentExecution]`

| | Overlap policy | `[DisallowConcurrentExecution]` |
|---|---|---|
| Set on | A trigger | The job class |
| Looks at | Runs of this trigger | All runs of the job, from any trigger or `TriggerJob` |
| The new run | As the policy says | Waits |

Both work across a cluster. If a job has both, the attribute wins. When two runs at once would do harm, use the attribute. See [Write a job](https://www.quartz-scheduler.net/docs/4.x/jobs/index.html.md).

## Skip

A skipped run is not a [misfire](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md), and it does not run later. `ITriggerListener.TriggerSkipped` is called, and the [execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) lists it with the reason `Overlap`.

## BufferOne

When the old run ends within the [misfire threshold](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md#allow-a-run-to-be-late), the waiting run starts. When it takes longer, the misfire instruction decides: a cron trigger runs once, a simple trigger that repeats forever waits for its next time. If your runs are long, give the trigger a longer threshold with `WithMisfireThreshold`.

## CancelPrevious

The old run's `CancellationToken` is canceled, and the job has to react. Pass the token on to everything you await:

```csharp
public sealed class RenderReport(IReportRenderer renderer) : IJob
{
    public async ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        for (int page = 1; page <= 40; page++)
        {
            await renderer.Render(page, cancellationToken);
        }
    }
}
```

A job that ignores the token goes on beside the new run. When the old run is on another node, it hears of the request at that node's next check-in, up to 7.5 seconds later by default (4.6 and later).

## Change the policy of a stored trigger

```csharp
await scheduler.UpdateTriggerDetails(
    new TriggerKey("sync-orders"),
    new TriggerDetailsUpdate().WithOverlapPolicy(OverlapPolicy.BufferOne),
    cancellationToken);
```

The new policy applies from the next run that comes due.

## Limits

- [Retries](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) are not new runs. They are never skipped, held or canceled by the policy.
- A trigger that [measures from completion](https://www.quartz-scheduler.net/docs/4.x/triggers/simple/index.html.md#wait-between-runs) cannot overlap itself and needs no policy.
- A database from before 4.3 needs the [4.3 schema change](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md). Update every node before you set a policy: older nodes ignore it.
- `[CronTrigger]` and `[SimpleTrigger]` cannot set a policy. Set it in fluent code, or in a [schedule file](https://www.quartz-scheduler.net/docs/4.x/configuration/schedule-files/index.html.md) with `"OverlapPolicy": "Skip"`.

## Next

- [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md)
- [Limit concurrent jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md)
- [Stop a running job](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md)

# Nothing is firing

> Quartz.NET 4.x, the current version. Find out why a job does not run, by what you see.


Open the trigger on the [dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/triage/index.html.md). *Why isn't it firing?* runs most of the checks on this page and names the cause. Without the dashboard, start with what you see:

| What you see | Go to |
|---|---|
| No job runs at all | [The scheduler is not running](#the-scheduler-is-not-running) |
| Every node stopped at the same moment, and the log is silent | [A lock held by a dead connection](https://www.quartz-scheduler.net/docs/4.x/operations/stale-locks/index.html.md) |
| One job or one group does not run | [The state of the trigger](#the-state-of-the-trigger) |
| The trigger fires, but the job does not run | [A listener stops the run](#a-listener-stops-the-run) |
| Jobs run late or in bursts | [All workers are busy](#all-workers-are-busy) |
| Jobs run twice, or nodes come and go | [Clocks differ](#clocks-differ-between-nodes) |
| A job runs, but at the wrong hour | [Time zones and daylight saving](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md) |

For all of these, set the log level of `Quartz` to `Debug`. It shows which triggers the scheduler picks up.

## The scheduler is not running

Look at [`Status`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ischeduler/), the [health check](https://www.quartz-scheduler.net/docs/4.x/operations/health/index.html.md) or the dashboard:

| Status | Cause | Fix |
|---|---|---|
| `Created` | Nothing started it, or the start failed | Add `AddQuartzHostedService`. For a failure, see [When a start fails or waits](https://www.quartz-scheduler.net/docs/4.x/operations/startup/index.html.md) |
| `Standby` | Someone paused the scheduler | Call `Start()` |
| `Shutdown` | It was stopped, and cannot start again | Restart the app. Under IIS, set the app pool to *Always Running* and turn on preload |
| `Running`, log event `3534` without `3535` | A cluster node cannot check in | Read event `3514`, and fix the database connection |
| `Running`, and there are no triggers | It reads other tables than you think | Compare `TablePrefix`, the connection string and `InstanceName` with the rows in the database |

The last one starts without an error when the other tables exist but are empty.

## The state of the trigger

```sql
SELECT TRIGGER_GROUP, TRIGGER_NAME, TRIGGER_STATE, NEXT_FIRE_TIME
FROM QRTZ_TRIGGERS
WHERE SCHED_NAME = 'QuartzScheduler' AND JOB_NAME = 'send-digest';
```

`NEXT_FIRE_TIME` is in .NET ticks, UTC. From code, use [`GetTriggerState`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ischeduler/).

| State | Meaning | Fix |
|---|---|---|
| No row | It has fired for the last time, or was never stored | Check its end time and repeat count, and that the job is declared |
| `WAITING` | It waits for its time | If that has passed, [all workers are busy](#all-workers-are-busy), or no node [serves its group](https://www.quartz-scheduler.net/docs/4.x/operations/routing/index.html.md) |
| `PAUSED`, `PAUSED_BLOCKED` | It, its group or its job was paused | [Resume it](https://www.quartz-scheduler.net/docs/4.x/triggers/pause/index.html.md). A pause survives a restart |
| `BLOCKED` | Another run of the job is still going, and the job does not allow two | [A job never ends](#a-job-never-ends) |
| `ACQUIRED` | A node has reserved it | [Stuck in ACQUIRED](#a-trigger-is-stuck-in-acquired) |
| `ERROR` | It could not fire | [A trigger is in ERROR](#a-trigger-is-in-error) |

A group that was paused can hold back new triggers too: they are stored as `PAUSED`. `QRTZ_PAUSED_TRIGGER_GRPS` and `QRTZ_PAUSED_JOB_GRPS` list the paused groups.

## A trigger is in ERROR

Quartz could not create the job or fire the trigger. The usual causes:

- The constructor of the job throws, or a service it needs is not registered.
- The class was [renamed or moved](https://www.quartz-scheduler.net/docs/4.x/jobs/rename/index.html.md).
- The trigger [failed to fire](https://www.quartz-scheduler.net/docs/4.x/operations/timeouts/index.html.md#a-trigger-that-cannot-fire) five times in a row.

A job that throws while it runs does *not* end here. Find the error in the log, fix it, and reset the trigger:

```csharp
await scheduler.ResetTriggerFromErrorState(
    new TriggerKey("send-digest"), cancellationToken);
```

## A listener stops the run

A trigger fires, but the job does not run. The log says `Job will NOT be executed!`: a [listener](https://www.quartz-scheduler.net/docs/4.x/jobs/listeners/index.html.md) threw before the job started. Fix the listener, or catch the exception in it.

## A job never ends

List what is running, the oldest first:

```csharp
// State = null also lists triggers that are reserved but have not fired yet
PagedResult<FireInstance> firings = await scheduler.QueryFireInstances(
    new FireInstanceQuery { State = null, Take = 500 },
    cancellationToken);

foreach (FireInstance firing in firings.Items.OrderBy(item => item.FireTimeUtc))
{
    Console.WriteLine(
        $"{firing.FireTimeUtc:u} {firing.State} {firing.TriggerKey} "
        + $"on {firing.SchedulerInstanceId}");
}
```

An old `Executing` entry is a job that hangs, often in a call without a timeout. [Stop it](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md), and give the job a [timeout](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md). If it ignores its `CancellationToken`, restart that node.

An entry of a node that no longer exists is cleaned up when a node of the cluster starts.

## A trigger is stuck in ACQUIRED

Wait two or three minutes. A node frees its own triggers by itself, and the cluster frees those of a node that is gone. If nothing changes, restart the node that holds it. The code above shows which one that is.

:::caution[Do not edit the tables]
Changing `TRIGGER_STATE` by hand while a node is running can lose a run or start it twice.
:::

## All workers are busy

A scheduler runs ten jobs at once by default. Further ones wait, and become [misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md) after one minute in a database store or five seconds in memory.

- Use the code above to see what takes the workers.
- Raise `MaxConcurrency`, and the connection pool of your database with it. [Size the pools](https://www.quartz-scheduler.net/docs/4.x/operations/sizing/index.html.md) has the numbers.
- Keep one kind of job from taking all workers with [execution groups](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md).

A job in a group that is at its limit waits in the same way.

## Clocks differ between nodes

A node whose clock is more than a few seconds ahead takes the others for dead and runs their jobs again. The log says `This scheduler instance (…) is still active but was recovered by another instance in the cluster`, event `3501`.

Synchronize the clocks of all nodes with NTP. The clock of the database does not matter. A node that gets no CPU time for many seconds looks the same. [Check-in and failover](https://www.quartz-scheduler.net/docs/4.x/operations/failover/index.html.md) says how much is tolerated.

## Common exceptions

| Exception | Cause | Fix |
|---|---|---|
| `ObjectAlreadyExistsException` | A job or trigger with this key exists | [Replace it](https://www.quartz-scheduler.net/docs/4.x/triggers/reschedule/index.html.md), or choose another key |
| `JobPersistenceException` | The database reported an error | Read the inner exception. See [Database timeouts and retries](https://www.quartz-scheduler.net/docs/4.x/operations/timeouts/index.html.md) |
| `SchedulerException`, *shutdown* | The scheduler was used after its shutdown | Let the host stop it |
| `TypeLoadException` | A job class was renamed or moved | [Rename or move a job class](https://www.quartz-scheduler.net/docs/4.x/jobs/rename/index.html.md) |

## Next

- [Find out what is wrong](https://www.quartz-scheduler.net/docs/4.x/dashboard/triage/index.html.md) on the dashboard
- [Jobs that need attention](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md)
- [Log events](https://www.quartz-scheduler.net/docs/4.x/reference/log-events/index.html.md)

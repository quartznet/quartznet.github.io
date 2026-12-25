# Misfires

> Quartz.NET 4.x, the current version. What happens to a run that was missed because the scheduler was down or busy, and how to change it.


**By default, a missed run happens once, as soon as the scheduler can.** If five runs were missed, you get one, not five. Then the schedule goes on. The exception is a simple trigger that repeats forever: it waits for its next time.

A run is missed when it starts later than the misfire threshold:

- The scheduler was stopped, or no server was running.
- All workers were busy, or a [concurrency limit](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md) held the job back.
- The trigger was [paused](https://www.quartz-scheduler.net/docs/4.x/triggers/pause/index.html.md) and is resumed.
- `[DisallowConcurrentExecution]` made it wait for another run.
- A calendar-interval, daily or recurrence trigger has a [start time in the past](#a-start-time-in-the-past).

The in-memory store forgets its triggers when the app stops. Only a [database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md) can catch up after a restart.

## Choose what happens

A job that brings everything up to date needs one late run, or none. Set the instruction on the schedule:

```csharp
builder.AddQuartz(q => q.ScheduleJob<SyncOrders>(trigger => trigger
    .WithIdentity("sync-orders")
    .WithCronSchedule("0 0 * * * ?", schedule => schedule
        .WithMisfireInstruction(CronTriggerMisfireInstruction.DoNothing))));
```

| The missed run | Choose |
|---|---|
| Is still useful late, such as a nightly report | `FireAndProceed`, the default |
| Is pointless late, such as an hourly sync | `DoNothing` |
| Counts each time, such as one invoice per hour | `IgnoreMisfires`, or a [backfill](https://www.quartz-scheduler.net/docs/4.x/triggers/backfill/index.html.md) |

`context.ScheduledFireTimeUtc` in the job is the time that was missed. `context.FireTimeUtc` is when it really started.

:::caution[`IgnoreMisfires` can start a flood]
It runs every missed time, one after the other, as fast as workers allow. A trigger that runs every minute has 1,440 runs to make up after a day.
:::

### Cron, calendar-interval, daily and recurrence triggers

| Instruction | What happens |
|---|---|
| `SmartPolicy` (default) | The same as `FireAndProceed` |
| `FireAndProceed` | One run now, then the schedule |
| `DoNothing` | Skips to the next time |
| `IgnoreMisfires` | Every missed run |

### Simple triggers

The default depends on how often the trigger repeats:

| Trigger | `SmartPolicy` does |
|---|---|
| Runs once | `FireNow`: runs now |
| Repeats a number of times | `NowWithExistingCount`: starts again now and makes up all runs |
| Repeats forever | `NextWithRemainingCount`: waits for the next time |

The names have two parts. "Now" runs at once, and "Next" waits. "Existing" does not count the missed runs, so all of them still happen, later. "Remaining" counts them as done.

:::note
A one-time trigger with a "Next" instruction never runs if it is missed.
:::

A trigger that [measures from completion](https://www.quartz-scheduler.net/docs/4.x/triggers/simple/index.html.md#wait-between-runs) has at most one missed run. The "Next" instructions wait one interval, and all others run it now.

### A start time in the past

A calendar-interval, daily or recurrence trigger counts from its start time, even when that is past. It then has a missed run as soon as you schedule it, and by default runs once at once. In memory, that happens at every start of the app. `DoNothing` prevents it.

A cron trigger goes to its next time, and a simple trigger that repeats starts now.

## Set a default for all triggers

`DefaultMisfireHandling` (4.6 and later) applies to each trigger that has no instruction of its own:

```csharp
builder.AddQuartz(q => q.ConfigureScheduler(options =>
    options.DefaultMisfireHandling = DefaultMisfireHandling.DoNothing));
```

For simple triggers, `FireAndProceed` means `FireNow`, and `DoNothing` means `NextWithRemainingCount`. The default is written into a trigger when it is scheduled. Triggers that are already stored keep theirs, and so do triggers that arrive over the [HTTP API](https://www.quartz-scheduler.net/docs/4.x/http-api/jobs-and-triggers/index.html.md). Set the same value on every node.

## Allow a run to be late

| Store | Threshold |
|---|---|
| Database | 1 minute |
| In memory | 5 seconds |

Change it for one trigger with `WithMisfireThreshold` (4.6 and later). This run may start up to 15 minutes late and is still on time:

```csharp
builder.AddQuartz(q => q.ScheduleJob<RunPayroll>(trigger => trigger
    .WithIdentity("run-payroll")
    .WithCronSchedule("0 0 2 * * ?")
    .WithMisfireThreshold(TimeSpan.FromMinutes(15))));
```

Do this for jobs that wait behind a concurrency limit. In a cluster, update every node to 4.6 first, because older ones ignore it. To change it for all triggers, set `MisfireThreshold` on [the store](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/database/index.html.md).

## Find misfires

- `ITriggerListener.TriggerMisfired` is called for each one. See [Listeners](https://www.quartz-scheduler.net/docs/4.x/jobs/listeners/index.html.md).
- With `UseExecutionHistory()`, the database keeps them. See [Execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md).
- Many misfires at busy times mean too few workers. See [Size the pools](https://www.quartz-scheduler.net/docs/4.x/operations/sizing/index.html.md).

## Next

- [Backfill past fire times](https://www.quartz-scheduler.net/docs/4.x/triggers/backfill/index.html.md)
- [Overlap policies](https://www.quartz-scheduler.net/docs/4.x/triggers/overlap/index.html.md)
- [Nothing is firing](https://www.quartz-scheduler.net/docs/4.x/operations/diagnose/index.html.md)

# Upgrade to 4.3

> Quartz.NET 4.x, the current version. The database migration from Quartz.NET 4.2 to 4.3, what to check, and what is new.


A database store needs a migration before the first 4.3 node starts, and it now fires triggers in batches. With the in-memory store, check only the table below.

## Database migration

The scripts are in [`database/migrations/4.3/`](https://github.com/quartznet/quartznet/tree/main/database/migrations/4.3), one file per database.

| Script | Needed | Adds |
|---|---|---|
| `add_fire_progress_<db>.sql` | **Always** | A running job's progress |
| `add_overlap_policy_<db>.sql` | **Always** | The overlap policy of a trigger |
| `add_pause_reason_<db>.sql` | **Always** | Why, by whom and when something was paused |
| `add_execution_log_<db>.sql` | Only with `UseExecutionHistory()` | The log lines of a run |
| `add_misfire_reason_<db>.sql` | Only with `UseExecutionHistory()` | Why a run did not happen |

Run them while the 4.2 nodes are up. The columns are nullable, and 4.2 nodes do not use them. The last two come after `4.2/add_execution_history_<db>.sql`. [Schema changes in 4.x releases](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md) describes the columns.

:::caution[Wait until every node runs 4.3]
A 4.2 node ignores overlap policies. It also leaves an old pause reason behind when it resumes a trigger. Use both features only after the last 4.2 node is gone.
:::

## What to check

### Batches

A database store now takes all triggers that are due in one round, up to the size of the thread pool. Nothing fires early. `MaxBatchSize` is `0`, which means automatic; it was `1`. In memory it stays one at a time.

To keep one trigger per round:

```csharp
builder.AddQuartz(q => q.ConfigureScheduler(options => options.MaxBatchSize = 1));
```

A value of your own may not exceed `MaxConcurrency`. On a cluster, a round of several triggers takes the `TRIGGER_ACCESS` lock, so `quartz.jobstore.lock.wait.duration` includes those waits. Version 4.6 removes that lock for most rounds. See [Size the pools](https://www.quartz-scheduler.net/docs/4.x/operations/sizing/index.html.md#batches).

### Execution groups

| Changed | What to check |
|---|---|
| `WithExecutionGroup("a{b}")` | A brace is a placeholder that reads job data. A missing value throws `FormatException`. Write `a{{b}}` for a real brace |
| A limit whose key ends in `*` | It is a prefix: `tenant:*` limits each group that starts with `tenant:`. It needs a number |

### Tests and custom code

| Changed | What to check |
|---|---|
| Your own job factory | `AddJob` and `ScheduleJob` no longer register the job type in the container. Remove a `RemoveAll<TJob>()` workaround. If your factory resolves jobs from the container, register them yourself |
| A one-time job with `OneOffJobOptions.Replacing(name)` | It calls `ScheduleTrigger`, not `ScheduleJob`. Adjust test doubles |
| `Replace = true` beside another `OnConflict` | It throws `ArgumentException` |
| `FakeTimeProvider.Advance` in tests | It wakes the scheduler, so due triggers fire at once. See [Test jobs and schedules](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md#clock) |
| `GetJobListeners()` and its siblings | They return a read-only list. A cast to an array throws |
| Your own store that calls `SignalSchedulingChange(time)` | A time after the scheduler's next look no longer wakes it. Pass `null` to wake it always |
| Your own `IExecutionHistoryStore` | `CountMisfires` must count only rows with the reason `Missed` |
| Your own driver delegate | `SelectTriggersToAcquire` in `StdAdoDelegate` also returns rows whose group is at its limit, marked `ExecutionGroupAtLimit`. In your own statement, set `ConcurrentExecutionDisallowed`. If you override the pause statements, also override `PauseTriggerStates` and its siblings: they write a pause that has a reason or a name |
| Your own lock handler | It sees more `TriggerAccess` locks to acquire triggers and fewer to complete runs |

### HTTP client

`HttpScheduler` now escapes names, so `?`, `#` and `%` reach the right job. A name that contains `/`, or is `.` or `..`, throws `ArgumentException`. Use a member that takes a set of keys for it. See [Names, paging and errors](https://www.quartz-scheduler.net/docs/4.x/http-api/conventions/index.html.md#names-in-a-path).

## Mixed versions

| Combination | What happens |
|---|---|
| A 4.3 client with a 4.2 host: `onConflict` | `Replace` works. `Keep` and `KeepEarlier` throw `ObjectAlreadyExistsException` when the trigger exists |
| A 4.3 client with a 4.2 host: pause reasons | The host pauses and drops the reason |
| A 4.3 client with a 4.2 host: backfill | It works, with one request per run |
| A 4.3 dashboard with 4.2 nodes | No progress and no log lines for runs on those nodes |

## What is new

### Jobs

| New | What it does |
|---|---|
| `AddJob(name, handler)`, `ScheduleJob(name, handler, trigger)` | A [lambda as a job](https://www.quartz-scheduler.net/docs/4.x/jobs/delegates/index.html.md) |
| `[SimpleTrigger("00:10:00")]` | A fixed interval on the [job class](https://www.quartz-scheduler.net/docs/4.x/jobs/attributes/index.html.md#interval) |
| `CronTrigger.ConfigurationKey` | Reads the schedule from configuration |
| `AddDeclaredJobsFrom<Assembly>()` | Registers the declared jobs of one assembly |
| `context.ReportProgress(percent, message)` | Shows how far a [running job](https://www.quartz-scheduler.net/docs/4.x/jobs/progress/index.html.md) is |
| `UseExecutionLogCapture()` | Keeps a run's log lines in the history |
| `AddJobLogScope()` | Adds the job and trigger to every log line. See [Middleware](https://www.quartz-scheduler.net/docs/4.x/jobs/middleware/index.html.md#built-in) |
| `JobExecutionContextBuilder` | Builds a context to [test a job](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md#job) directly |

### Triggers

| New | What it does |
|---|---|
| `WithOverlapPolicy` | Says what happens when a trigger is due while its [last run](https://www.quartz-scheduler.net/docs/4.x/triggers/overlap/index.html.md) is still going |
| `OneOffJobOptions.OnConflict`, `IScheduler.ScheduleTrigger` | Replace, keep or refuse a trigger that [already exists](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md#avoid-duplicates) |
| `PauseTriggerWith`, `GetTriggerPause` and siblings | [Pause with a reason](https://www.quartz-scheduler.net/docs/4.x/triggers/pause/index.html.md) and a name |
| `PauseTriggerWhenRetriesExhausted()` | Pauses a trigger when its retry policy gives up |
| `Backfill(triggerKey, from, to)` | [Runs a schedule](https://www.quartz-scheduler.net/docs/4.x/triggers/backfill/index.html.md) for a time in the past |
| `WithCronSchedule(cron => cron.AtTime(…))`, `CronExpressionBuilder.Every` | Build a [cron expression](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md#build-an-expression-from-values) in code |

### Limits, dashboard and packages

| New | What it does |
|---|---|
| `ForGroupsWithPrefix`, `[ExecutionGroup("tenant:{TenantId}")]` | One [limit per tenant](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md#tenants) |
| Editing in the dashboard | [Change triggers](https://www.quartz-scheduler.net/docs/4.x/dashboard/edit/index.html.md), act on several at once, and backfill |
| `Quartz.Weasel.*` packages | Manage the tables with [Weasel](https://www.quartz-scheduler.net/docs/4.x/stores/weasel/index.html.md) |
| `UseOracle(…, configureLargeTextParameter)` | Binds the log column when you hand over the Oracle factory. See [Drivers](https://www.quartz-scheduler.net/docs/4.x/stores/drivers/index.html.md#trimmed-and-native-aot-apps) |

`QZ1004` is now information, not a warning. You can remove a `NoWarn` for it.

## Next

- [Upgrade to 4.4](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.4/index.html.md)
- [Upgrade between 4.x releases](https://www.quartz-scheduler.net/docs/4.x/upgrade/releases/index.html.md)

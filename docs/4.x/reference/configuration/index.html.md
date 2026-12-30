# Configuration options

> Quartz.NET 4.x, the current version. Every scheduler option with its name, default and allowed values.


An option has the same name in code and in `appsettings.json`. Set it in either:

```csharp
builder.AddQuartz(q => q.ConfigureScheduler(options => options.MaxBatchSize = 5));
```

```json title="appsettings.json"
{
  "Quartz": {
    "Scheduler": { "MaxBatchSize": 5 }
  }
}
```

If both set it, code wins. A value out of range stops the start, and the message names the option. Durations are written `"00:00:30"`.

| Section under `Quartz` | In code, inside `AddQuartz` |
|---|---|
| [`Scheduler`](#scheduler) | `ConfigureScheduler(…)` |
| [`ThreadPool`](#thread-pool) | `UseDefaultThreadPool(…)` |
| [`JobStore`](#in-memory-store), in memory | `UseInMemoryStore(…)` |
| [`JobStore`, `DataSource`](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/database/index.html.md), database | `UsePersistentStore(…)` |
| [`Scheduling`](#scheduling) | `Configure<QuartzOptions>` on the services |
| [`TypeLoader`](#type-names) | `UseTypeLoader(…)` |
| `ExecutionLimit`, `ClusterExecutionLimit` | `UseExecutionLimits(…)`, see [Limit concurrent jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md) |
| `Schedule` | `AddJob`, `AddTrigger`, see [Schedule files](https://www.quartz-scheduler.net/docs/4.x/configuration/schedule-files/index.html.md) |
| `Schedulers` | `AddQuartz("name", …)`, see [Several schedulers](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md) |

## Scheduler

[`QuartzSchedulerOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.quartzscheduleroptions/), section `Quartz:Scheduler`.

| Option | Default | Meaning |
|---|---|---|
| `InstanceName` | `QuartzScheduler` | Name of the scheduler. All nodes of a cluster share it |
| `InstanceId` | `NON_CLUSTERED` | Name of this node, unique in the cluster |
| `GenerateInstanceId` | `false` | Create the id at the start. On by itself with clustering, unless you set an id. See [Node ids](https://www.quartz-scheduler.net/docs/4.x/operations/node-ids/index.html.md) |
| `IdleWaitTime` | 30 s | Longest wait before looking for new triggers. At least 1 s |
| `MaxBatchSize` | `0` | Triggers taken in one round. `0` is automatic: `MaxConcurrency` with a database, 1 in memory. At most `MaxConcurrency` |
| `BatchTriggerAcquisitionFireAheadTimeWindow` | 0 | How far ahead of its time a trigger may run, to share a round with others |
| `DefaultTimeZone` (4.7 and later) | Local zone | IANA or Windows id, for triggers that name no [zone](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md) |
| `DefaultMisfireHandling` (4.6 and later) | `SmartPolicy` | Or `IgnoreMisfires`, `FireAndProceed`, `DoNothing`. For triggers without a [misfire instruction](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md) |
| `ShutdownJobInterruption` | `Never` | Whether a [shutdown](https://www.quartz-scheduler.net/docs/4.x/operations/shutdown/index.html.md) cancels running jobs. Or `WhenNotWaitingForJobs`, `WhenWaitingForJobs`, `Always` |
| `ServedExecutionGroups` (4.6 and later) | Empty: all | The only [groups](https://www.quartz-scheduler.net/docs/4.x/operations/routing/index.html.md) this node runs. `_` stands for "no group" |
| `RefusedExecutionGroups` (4.6 and later) | Empty | Groups this node does not run. Not together with the one above |
| `Context` | Empty | Names and values for `IScheduler.Context` |
| `PropagateTraceContext` | `true` | Link a run to the trace that scheduled it. See [Telemetry](https://www.quartz-scheduler.net/docs/4.x/operations/telemetry/index.html.md) |
| `TraceRootStoreOperations` (4.8 and later) | `true` | Trace database calls that belong to no run |
| `RecordExceptionSpanEvents` (4.4 and later) | Not set | Record exceptions as span events. Not set: follows `OTEL_SEMCONV_EXCEPTION_SIGNAL_OPT_IN` |

## Thread pool

[`ThreadPoolOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.threadpooloptions/), section `Quartz:ThreadPool`.

| Option | Default | Meaning |
|---|---|---|
| `MaxConcurrency` | `10` | How many jobs run at the same time on this node. At least 1. See [Sizing](https://www.quartz-scheduler.net/docs/4.x/operations/sizing/index.html.md) |

## In-memory store

[`InMemoryJobStoreOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.inmemoryjobstoreoptions/), section `Quartz:JobStore`. The options of the database store are on [their own page](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/database/index.html.md).

| Option | Default | Meaning |
|---|---|---|
| `MisfireThreshold` | 5 s | How late a run may start before it counts as [misfired](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md). At least 1 ms |
| `MaxConsecutiveFireFailures` (4.4 and later) | `5` | After so many failures in a row to fire a trigger, for example because its calendar throws, it goes to `ERROR`. `0` never gives up |

## Scheduling

[`SchedulingOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.schedulingoptions/), section `Quartz:Scheduling`. What the start does with [jobs and triggers that are already stored](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md).

| Option | Default | Meaning |
|---|---|---|
| `OverwriteExistingData` | `true` | Replace the stored job or trigger |
| `IgnoreDuplicates` | `false` | `true`: leave it as it is. This turns the option above off. Setting both to `true` is an error |
| `ExistingTriggers` (4.11 and later) | `Default` | For triggers only. `Keep` or `Replace`. `Default` follows the two above |
| `ScheduleTriggerRelativeToReplacedTrigger` | `false` | Count the next run from the last one, not from now |
| `PruneUndeclaredInGroups` (4.9 and later) | Empty | Delete stored jobs and triggers in these groups that the code does not declare |

## Type names

[`TypeLoaderOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.typeloaderoptions/), section `Quartz:TypeLoader`. It applies to all schedulers in the app.

| Option | Default | Meaning |
|---|---|---|
| `Aliases` | Empty | From the old name of a class to its new one. See [Rename or move a job class](https://www.quartz-scheduler.net/docs/4.x/jobs/rename/index.html.md) |

An alias whose target does not exist stops the start.

## Set only in code

These options have no section in `appsettings.json`.

### Host

[`QuartzHostedServiceOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.quartzhostedserviceoptions/), set with `AddQuartzHostedService(…)`. See [Run under a host](https://www.quartz-scheduler.net/docs/4.x/configuration/hosting/index.html.md).

| Option | Default | Meaning |
|---|---|---|
| `WaitForJobsToComplete` | `false` | A shutdown waits for running jobs |
| `AutoStart` | `true` | `false`: your code calls `Start()` |
| `AwaitApplicationStarted` | `true` | Start after the app has started |
| `StartDelay` | None | Extra wait before the start |
| `StartFailureBehavior` (4.10.1 and later) | `Ignore` | What a failed start does to the app. See [Startup](https://www.quartz-scheduler.net/docs/4.x/operations/startup/index.html.md) |

### Health check

[`QuartzHealthCheckOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.quartzhealthcheckoptions/). See [Health checks](https://www.quartz-scheduler.net/docs/4.x/operations/health/index.html.md).

| Option | Default | Meaning |
|---|---|---|
| `Name` | `quartz-scheduler` | Name of the check. For a named scheduler, `quartz-scheduler-<name>` |
| `Tags` | Empty | Tags of the check |
| `FailureStatus` | `Unhealthy` | Reported on failure |
| `StandbyStatus` | `Degraded` | Reported in standby |
| `ClusterCheckinTolerance` | `3` | Missed check-ins before the node is reported as degraded. `0` turns it off |
| `StaleFiringTolerance` (4.2 and later) | Off | How overdue a trigger may be, in misfire thresholds. Use at least 3 |
| `UnservedExecutionGroupTolerance` (4.6 and later) | `3` | How overdue a trigger of a group this node does not run may be, in misfire thresholds. `0` turns it off |
| `RequiredJobs` (4.4 and later) | Empty | Jobs that must have succeeded within a time |
| `ReadDeclaredWindows` (4.10 and later) | `true` | Also check the times that jobs declare themselves |

### Execution history

[`ExecutionHistoryOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.executionhistoryoptions/), set with `AddQuartzExecutionHistory(…)` (4.1 and later). See [Execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md).

| Option | Default | Meaning |
|---|---|---|
| `Retention` | 24 h | How long an entry is kept. Zero is an error, here and in the next two |
| `RetentionByResult` (4.4 and later) | Empty | Another time for a result, such as failures |
| `MisfireRetention` (4.4 and later) | As `Retention` | How long misfires are kept |
| `MaxEntriesPerJob` (4.4 and later) | `0` | Entries kept for each job, not counting failures, which it never removes. `0` is no limit |
| `MaxEntriesPerScheduler` | `2000` | Entries kept in all. `0` records nothing |
| `RecordInput` (4.4 and later) | `false` | Also store the input of each run. It may hold personal data or secrets |
| `MaxInputBytes` | 16 KB | A larger input is not stored |
| `WriteBehindInterval` (4.6 and later) | Off | Collect entries and write them together |

## Replace a part

Each of these methods replaces a component of the scheduler with your own.

| Method | Replaces |
|---|---|
| `UseJobFactory<T>()` | How a [job is created](https://www.quartz-scheduler.net/docs/4.x/configuration/index.html.md) |
| `UseTimeProvider(…)` | [The clock](https://www.quartz-scheduler.net/docs/4.x/configuration/time-provider/index.html.md) |
| `UseInstanceIdGenerator<T>()` | How a [node id](https://www.quartz-scheduler.net/docs/4.x/operations/node-ids/index.html.md) is made |
| `UseTypeLoader<T>()` | How a class is found by name |
| `UseThreadPool<T>()` | The thread pool |
| `UseJobStore<T>()` | The [job store](https://www.quartz-scheduler.net/docs/4.x/extend/job-store/index.html.md) |

## Next

- [Database store options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/database/index.html.md)
- [Configure from appsettings.json](https://www.quartz-scheduler.net/docs/4.x/configuration/json/index.html.md)
- [quartz.* property keys](https://www.quartz-scheduler.net/docs/4.x/reference/property-keys/index.html.md), for configuration from 3.x

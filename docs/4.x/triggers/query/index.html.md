# List jobs, triggers and firings

> Quartz.NET 4.x, the current version. Page through what is scheduled, count it, and see what is running in the whole cluster.


Ask for a page with a query. This lists the active triggers of some groups, 50 at a time:

```csharp
public sealed class TriggerList(IScheduler scheduler)
{
    public ValueTask<PagedResult<TriggerHeader>> GetPage(
        int page,
        string groupPrefix,
        CancellationToken cancellationToken)
    {
        TriggerQuery query = new()
        {
            Group = GroupMatcher<TriggerKey>.GroupStartsWith(groupPrefix),
            State = TriggerState.Normal,
            Skip = (page - 1) * 50,
            Take = 50,
            IncludeTotalCount = true
        };

        return scheduler.QueryTriggers(query, cancellationToken);
    }
}
```

`Items` has the rows, `HasMore` says whether there are more, and `TotalCount` is set because the query asked for it.

## Queries

| Call | Lists | Filters |
|---|---|---|
| `QueryJobs` | Jobs | `Group`, `Name`, `IgnoreCase` |
| `QueryTriggers` | Triggers | `Group`, `Name`, `IgnoreCase`, `Job`, `State`, `CalendarName`, `NextFireTimeBefore` |
| `QueryFireInstances` | Runs in progress | `Job`, `TriggerGroup`, `TriggerName`, `SchedulerInstanceId`, `State` |
| `QueryJobGroups`, `QueryTriggerGroups` | Groups | `Name`, `Paused` |
| `QueryCalendarNames` | Calendars | `Name` |

- A filter you leave out matches everything. Several filters must all match.
- `GroupMatcher` and `NameMatcher` compare the whole text, its start, its end or a part of it. There are no wildcards.
- `IgnoreCase = true` makes `Group` and `Name` ignore upper and lower case (4.11.1 and later). Without it, case matters in memory. In a database, that depends on its type and its collation. SQLite ignores the case of the letters A to Z only.
- Results are sorted by group, then by name.

| Paging | Default | What it does |
|---|---|---|
| `Skip` | 0 | Rows to leave out |
| `Take` | 250 | Rows to return. `PagedQuery.All` for everything |
| `IncludeTotalCount` | `false` | Fills `TotalCount`. Costs a second database query |

## Trigger states

| State | Meaning |
|---|---|
| `Normal` | Waits for its next fire time |
| `Executing` | Its job is running |
| `Blocked` | Waits for another run of the job to finish |
| `Paused` | [Paused](https://www.quartz-scheduler.net/docs/4.x/triggers/pause/index.html.md) |
| `Awaiting` | Waits for [another trigger](https://www.quartz-scheduler.net/docs/4.x/triggers/continuations/index.html.md) |
| `Error` | Its job could not be started. [Reset it](https://www.quartz-scheduler.net/docs/4.x/triggers/reschedule/index.html.md#restart-a-trigger-that-is-in-error) |
| `Complete` | Has no more fire times |

## Count

Take no rows and ask for the total:

```csharp
PagedResult<TriggerHeader> failed = await scheduler.QueryTriggers(
    new TriggerQuery
    {
        State = TriggerState.Error,
        Take = 0,
        IncludeTotalCount = true
    },
    cancellationToken);

int? count = failed.TotalCount;
```

## Read the details

A row is a header: names, state, times and settings, but no job data. Load the full objects for a page in one call, not in a loop:

```csharp
List<JobKey> keys = page.Items.Select(job => job.Key).ToList();
List<IJobDetail> details = await scheduler.GetJobDetails(keys, cancellationToken);
```

`GetTriggers` does the same for triggers. Keys that no longer exist are missing from the result. To ask about a single one, use [`Exists`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ischeduler/).

## What is running now

With a database, the answer covers every node of the cluster:

```csharp
PagedResult<FireInstance> running = await scheduler.QueryFireInstances(
    new FireInstanceQuery { Job = new JobKey("sync-orders") },
    cancellationToken);

foreach (FireInstance run in running.Items)
{
    Console.WriteLine($"{run.TriggerKey} on {run.SchedulerInstanceId}");
}
```

- The default is `State = FireInstanceState.Executing`. With `State = null`, you also get runs that a node has reserved but not started. These have no `JobKey`, so a filter on `Job` leaves them out.
- `FireTimeUtc` comes from the clock of the node that runs the job. Elapsed time can be slightly negative when the clocks differ.
- After a misfire, `ScheduledFireTimeUtc` is the new time of the run, not the one that was missed.
- To stop a run, pass its `FireInstanceId` to `InterruptFireInstance`. See [Stop a running job](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md).

For runs that are complete, read the [execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md).

## Paused groups

```csharp
PagedResult<TriggerGroup> paused = await scheduler.QueryTriggerGroups(
    new TriggerGroupQuery { Paused = true },
    cancellationToken);
```

This also finds a paused group that has no triggers. The list without the filter does not.

## Shortcuts

These return everything at once. They suit small schedulers, tools and tests:

| Call | Returns |
|---|---|
| `GetJobKeys(matcher)`, `GetTriggerKeys(matcher)` | Keys. `GroupMatcher<JobKey>.AnyGroup()` for all |
| `GetTriggersOfJob(jobKey)` | The full triggers of a job |
| `GetJobGroupNames()`, `GetTriggerGroupNames()`, `GetCalendarNames()` | Names |
| `IsJobGroupPaused(name)`, `IsTriggerGroupPaused(name)` | `true` or `false` |

`QueryTriggersInError()` is a query with the filter already set. It returns a page.

## Next

- [Dashboard pages](https://www.quartz-scheduler.net/docs/4.x/dashboard/pages/index.html.md): the same lists in a browser
- [HTTP API routes](https://www.quartz-scheduler.net/docs/4.x/http-api/routes/index.html.md)
- [Execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md)
- [Triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/index.html.md#see-when-a-trigger-fires-next): the next fire times of one trigger

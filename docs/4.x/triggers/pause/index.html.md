# Pause and resume

> Quartz.NET 4.x, the current version. Stop a trigger, a job or a whole group for a while, and record why.


Say why you pause something and who asked, so the next person knows (4.3 and later):

```csharp
TriggerKey key = new("export-orders");

await scheduler.PauseTriggerWith(
    key,
    new PauseDetails { Reason = "Vendor API is down", RequestedBy = "alice" },
    cancellationToken);

// later
await scheduler.ResumeTrigger(key, cancellationToken);
```

The scheduler adds the time. The reason shows in the [dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/index.html.md), the [HTTP API](https://www.quartz-scheduler.net/docs/4.x/http-api/jobs-and-triggers/index.html.md) and every trigger listing. A pause lasts until someone resumes it. With a database, it survives a restart.

## Choose what to pause

| Pause | Resume | Covers |
|---|---|---|
| `PauseTriggerWith` | `ResumeTrigger` | One trigger |
| `PauseTriggersWith` | `ResumeTriggers` | A list of triggers (4.4) |
| `PauseJobWith` | `ResumeJob` | All current triggers of a job |
| `PauseJobsWith` | `ResumeJobs` | The same for a list of jobs (4.4) |
| `PauseTriggerGroupsWith` | `ResumeTriggerGroups` | Trigger groups |
| `PauseJobGroupsWith` | `ResumeJobGroups` | Job groups |
| `PauseAllWith` | `ResumeAll` | Every trigger |

Each has a form without details, such as [`PauseTrigger`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ischeduler/).

- **A paused group stays paused for what you add later.** A paused job does not: a new trigger for it runs.
- After `PauseAll`, a trigger in a new group is paused in a database store. In memory, it runs.
- A run in progress goes on. To stop it, see [Stop a running job](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md).
- `TriggerJob` still runs a job whose triggers are paused.
- What is already paused keeps its first reason.
- A reason is cut after 250 characters, and a name after 200.

To stop one server and not the schedule, use `scheduler.Standby()`. It does not pause triggers, and other nodes go on.

## What happens when you resume

Runs that were due during the pause are [misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md). By default, a cron trigger then runs once at once. If it must not, give it the misfire instruction `DoNothing`.

## Read the reason

```csharp
PauseInfo? pause = await scheduler.GetTriggerPause(
    new TriggerKey("export-orders"),
    cancellationToken);

if (pause is not null)
{
    Console.WriteLine($"{pause.PausedAtUtc:u} {pause.RequestedBy}: {pause.Reason}");
}
```

The answer is `null` when the trigger is not paused, or was paused without a reason. For a trigger that was added to a paused group, it is the group's reason. `GetTriggerGroupPause` and `GetJobGroupPause` ask about a group, and `TriggerHeader.Pause` has it in a [listing](https://www.quartz-scheduler.net/docs/4.x/triggers/query/index.html.md).

Resuming deletes the record. A restart and a [reschedule with `KeepingPause`](https://www.quartz-scheduler.net/docs/4.x/triggers/reschedule/index.html.md#change-the-schedule) keep it.

## Schedule a trigger paused

If you schedule first and pause after, the trigger can fire in between. Do both in one call (4.4 and later):

```csharp
await scheduler.ScheduleJob(
    trigger,
    new ScheduleJobOptions
    {
        PauseReason = "Waiting for sign-off",
        PauseRequestedBy = "alice"
    },
    cancellationToken);
```

`Paused = true` does it without a reason. A [continuation](https://www.quartz-scheduler.net/docs/4.x/triggers/continuations/index.html.md) cannot be stored paused.

## Pause a job that keeps failing

This pauses a trigger when its [retries](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) are used up, so that it does not fail again every night:

```csharp
builder.AddQuartz(q =>
{
    q.PauseTriggerWhenRetriesExhausted();

    q.ScheduleJob<SyncOrders>(trigger => trigger
        .WithIdentity("sync-orders")
        .WithCronSchedule("0 0 2 * * ?")
        .WithRetryPolicy(RetryPolicy.Fixed(3, TimeSpan.FromMinutes(5))));
});
```

The reason is the message of the exception, and the requester is `quartz:retries-exhausted`. Triggers without a retry policy are not affected. A policy from the job or the default does not pause when a [retry has no room](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md#give-up) before the next run. Fix the cause, then resume the trigger.

## In an older cluster

The reason needs the [4.3 schema change](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md). While 4.2 nodes are running, a reason can be missing or out of date.

## Next

- [Reschedule and edit triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/reschedule/index.html.md)
- [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md)
- [Find out what is wrong](https://www.quartz-scheduler.net/docs/4.x/dashboard/triage/index.html.md)

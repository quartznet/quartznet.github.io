# Run a job once

> Quartz.NET 4.x, the current version. Run a job now or later with its own input, then cancel, replace or wait for the run.


Write a job with a typed input:

```csharp
public sealed record Reminder(string InvoiceId, string CustomerId);

public sealed class SendReminder(IInvoices invoices) : IJob<Reminder>
{
    public ValueTask Execute(
        IJobExecutionContext context,
        Reminder input,
        CancellationToken cancellationToken = default)
    {
        return invoices.Remind(input.InvoiceId, input.CustomerId, cancellationToken);
    }
}
```

Then hand the input and a time to the scheduler. This plans a reminder in seven days and cancels it when the invoice is paid:

```csharp
public sealed class Invoicing(IScheduler scheduler)
{
    public async ValueTask InvoiceSent(Reminder reminder, CancellationToken cancellationToken)
    {
        await scheduler.ScheduleJob<SendReminder, Reminder>(
            reminder,
            TimeSpan.FromDays(7),
            new OneOffJobOptions
            {
                Name = $"reminder-{reminder.InvoiceId}",
                Group = $"customer-{reminder.CustomerId}"
            },
            cancellationToken);
    }

    public async ValueTask InvoicePaid(Reminder reminder, CancellationToken cancellationToken)
    {
        await scheduler.UnscheduleJob(
            new TriggerKey(
                $"reminder-{reminder.InvoiceId}",
                $"customer-{reminder.CustomerId}"),
            cancellationToken);
    }
}
```

The time is a `TimeSpan` from now or a `DateTimeOffset`. Use `TimeSpan.Zero` to run the job at once. You do not register the job first.

:::caution[Runs that must survive a restart]
The in-memory store forgets planned runs when the app stops. Use a [database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md) for anything later than now.
:::

## Options

All members of [`OneOffJobOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.oneoffjoboptions/) are optional:

| Option | Default | What it sets |
|---|---|---|
| `Name` | A new id | The name of the run, to cancel or replace it |
| `Group` | The name of the job class | What the run belongs to: a customer, an order |
| `OnConflict` | `Throw` | What to do when [the name is taken](#avoid-duplicates) (4.3 and later) |
| `Priority` | `5` | Who goes first when all workers are busy |
| `ExecutionGroup` | The job's | The [group whose limit](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md) applies |
| `MisfireInstruction` | Run as soon as possible | What to do when the time was missed |
| `RequestRecovery` | `false` | Run again [after a crash](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md#recovery) |
| `Description` | None | A text for people |

The call returns the `TriggerKey` of the run and its `FirstFireTimeUtc`.

:::caution[RequestRecovery belongs to the job]
All runs of a job class share one stored job. The first call after the app starts decides `RequestRecovery` for all of them, so pass the same value everywhere.
:::

## Cancel runs {#cancel}

`UnscheduleJob` cancels one run by its key, as shown above. It returns `false` if there was nothing to cancel. Pass the group as well: without it, the key means the group `DEFAULT`, where these runs are not.

To cancel everything for one customer, cancel the group:

```csharp
List<TriggerKey> canceled = await scheduler.UnscheduleJobs(
    GroupMatcher<TriggerKey>.GroupEquals($"customer-{customerId}"),
    cancellationToken);
```

This does not stop a run that has started. See [Stop a running job](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md).

:::caution
Do not use `DeleteJob` to cancel a run. It deletes the shared job and with it the planned runs of every customer.
:::

## Avoid duplicates

`OnConflict` says what happens when a run with the same name is waiting:

```csharp
ScheduledOneOffJob scheduled = await scheduler.ScheduleJob<SendReminder, Reminder>(
    reminder,
    TimeSpan.FromMinutes(5),
    new OneOffJobOptions
    {
        Name = $"reminder-{reminder.InvoiceId}",
        OnConflict = TriggerConflict.Keep
    },
    cancellationToken);

if (scheduled.Outcome == ScheduleOutcome.Kept)
{
    logger.LogInformation("Already planned for {At}", scheduled.FirstFireTimeUtc);
}
```

| Value | Effect | Use it to |
|---|---|---|
| `Throw` | `ObjectAlreadyExistsException` | Find mistakes |
| `Keep` | The waiting run stays | Make sure that a run is planned |
| `Replace` | The new run takes its place | Wait until changes have settled |
| `KeepEarlier` | The earlier of the two stays | The same, with a deadline |

The store decides, so this is safe when two servers call at the same time. A run that has started no longer counts as waiting, and a finished one leaves nothing behind.

## Run one job after another

Pass a `Continuation` instead of a time. The second job runs when the first has succeeded:

```csharp
ScheduledOneOffJob first = await scheduler.ScheduleJob<SendReminder, Reminder>(
    reminder,
    TimeSpan.FromMinutes(5),
    cancellationToken: cancellationToken);

await scheduler.ScheduleJob<CloseReminder, Reminder>(
    reminder,
    Continuation.After(first.TriggerKey),
    cancellationToken: cancellationToken);
```

[Continuations](https://www.quartz-scheduler.net/docs/4.x/triggers/continuations/index.html.md) covers failures, cleanup and longer chains.

## Run a stored job now

`TriggerJob` runs a job that is already stored, beside its normal schedule:

```csharp
// a stored job, with its own data
await scheduler.TriggerJob(new JobKey("rebuild-search-index"), cancellationToken);

// a stored IJob<Reminder>, with an input for this run
TriggerKey run = await scheduler.TriggerJob(
    new JobKey("send-reminder"),
    reminder,
    cancellationToken);
```

- The job must be stored: it has a trigger, or it is [durable](https://www.quartz-scheduler.net/docs/4.x/jobs/index.html.md#durable). If not, the call throws `JobPersistenceException`.
- To pass named values instead of an input, pass a `JobDataMap`. They win over the job's own values.
- The two calls above need 4.7. Before that, name the token: `cancellationToken: token`.

`TriggerJob` returns when the run is stored, not when it has finished.

### Record who asked

Set `RequestedBy` (4.10 and later). The [execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) and the dashboard show it:

```csharp
app.MapPost("/admin/jobs/{name}/run", async (
    string name,
    HttpContext http,
    IScheduler scheduler,
    CancellationToken cancellationToken) =>
{
    await scheduler.TriggerJob(
        new JobKey(name),
        new TriggerJobOptions { RequestedBy = http.User.Identity?.Name },
        cancellationToken);
});
```

The job reads it from `context.GetOccurrence().RequestedBy`, and other code from the trigger with `trigger.GetRequestedBy()` (4.11 and later). A text over 200 characters is cut. To keep it in a database history, run the [4.10 scripts](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md).

### Accept a request only once

Use the id of the request as the key of the run (4.10 and later):

```csharp
TriggerKey run = new(requestId, "report-requests");
try
{
    await scheduler.TriggerJob(
        new JobKey("monthly", "reports"),
        new TriggerJobOptions { TriggerKey = run },
        cancellationToken);
}
catch (ObjectAlreadyExistsException)
{
    // the first request is still waiting or running
}
```

This protects only while the first run is stored. Once it has finished, the same key starts the job again.

## Wait for the result {#wait}

`TriggerJobAndWait` runs a stored job and waits for its end (4.9 and later). The timeout ends the wait, not the job:

```csharp
app.MapPost("/reports/{name}/run", async (
    string name,
    IScheduler scheduler,
    CancellationToken cancellationToken) =>
{
    FiringResult result = await scheduler.TriggerJobAndWait(
        new JobKey(name, "reports"),
        TimeSpan.FromSeconds(30),
        cancellationToken);

    return result switch
    {
        { Status: FiringWaitStatus.Pending } =>
            Results.Accepted($"/reports/runs/{result.TriggerKey.Name}"),
        { Outcome: ExecutionOutcome.Succeeded } => Results.Ok(),
        _ => Results.Problem(result.Execution?.ExceptionMessage ?? result.Message)
    };
});

app.MapGet("/reports/runs/{run}", async (
    string run,
    IScheduler scheduler,
    CancellationToken cancellationToken) =>
{
    // a wait of zero looks once
    FiringResult result = await scheduler.WaitForFiring(
        new TriggerKey(run),
        TimeSpan.Zero,
        cancellationToken);

    return Results.Ok(new { result.Status, result.Outcome });
});
```

| `Status` | Meaning |
|---|---|
| `Ended` | `Outcome` says how: `Succeeded`, `Failed`, `Cancelled`, `Vetoed` or `NotExecuted` |
| `Pending` | The timeout came first. Ask again with `WaitForFiring` |
| `Unknown` | The run is gone, and no history says how it ended |

- A run that is retried ends with its last attempt.
- `Execution` holds the history row of the run, if there is one.
- To look up runs that have already ended, turn on the [execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md).
- In a cluster, turn on `store.UseExecutionHistory()` on every server. Without it, both methods throw `NotSupportedException`.

## Run a job at each start {#startup}

`RunAtStartup` runs a job once whenever the scheduler starts, beside its normal schedule (4.4 and later):

```csharp
builder.AddQuartz(q =>
{
    q.ScheduleJob<IndexSamples.RebuildSearchIndex>(
        trigger => trigger
            .WithIdentity("rebuild-search-index-nightly")
            .WithCronSchedule("0 0 3 * * ?"),
        job => job.WithIdentity("rebuild-search-index"));

    q.RunAtStartup(new JobKey("rebuild-search-index"));
});
```

- In a cluster, it runs once for each server that starts.
- Leaving standby is not a start.
- The job must be stored, or the start fails.

## Build the job and trigger yourself {#builders}

Do this when the options above are not enough, for example for a job without input or a trigger with a calendar:

```csharp
IJobDetail job = JobBuilder.Create<IndexSamples.ExpireCarts>()
    .WithIdentity("expire-carts-once")
    .Build();

ITrigger trigger = TriggerBuilder.Create(scheduler.TimeProvider)
    .WithIdentity("expire-carts-once")
    .StartAt(scheduler.TimeProvider.GetUtcNow().AddMinutes(5))
    .Build();

await scheduler.ScheduleJob(
    job,
    trigger,
    cancellationToken: cancellationToken);
```

A trigger without a schedule fires once, at its start time. Both the job and the trigger are deleted afterwards.

To give a job you run once a schedule too, point a trigger at `SchedulerConstants.ScheduledJobKey<TJob>()` with `ForJob`. That job exists after the first call to `ScheduleJob<TJob, TInput>`.

To replace a trigger you built, pass `new ScheduleJobOptions { Replace = true }`. For the other choices of [`OnConflict`](#avoid-duplicates), use [`ScheduleTrigger`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ischeduler/).

## Next

- [Job data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md)
- [Continuations](https://www.quartz-scheduler.net/docs/4.x/triggers/continuations/index.html.md)
- [Retry failed jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md)
- [Reschedule and edit triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/reschedule/index.html.md)
- [Recovery and duplicate runs](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md)

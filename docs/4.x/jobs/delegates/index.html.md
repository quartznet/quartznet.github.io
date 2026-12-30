# Delegate jobs

> Quartz.NET 4.x, the current version. Write a short job as a lambda whose parameters are the services it needs.


A delegate job needs no class (4.3 and later). Quartz fills in the parameters at each run:

```csharp title="Program.cs"
builder.AddQuartz(q => q.ScheduleJob(
    "purge-sessions",
    static async (
        ISessions sessions,
        ILogger<Program> logger,
        CancellationToken cancellationToken) =>
    {
        int purged = await sessions.PurgeExpired(cancellationToken);
        logger.LogInformation("Purged {Count} sessions", purged);
    },
    trigger => trigger.WithCronSchedule("0 0 * * * ?")));
```

## Parameters and return type {#parameters}

| Parameter | What it gets |
|---|---|
| `CancellationToken` | The token that stops the run |
| `IJobExecutionContext` | The [context of the run](https://www.quartz-scheduler.net/docs/4.x/jobs/index.html.md#read-what-is-running), with its job data |
| `IServiceProvider` | The services of this run |
| Any other type | That service, from the run's own scope |

- Write the type of every parameter.
- Return `Task`, `ValueTask` or nothing. Any other return type throws `ArgumentException` when the app starts. That includes `async () => await store.Count()`, which returns a number: use a block body.
- Do not take `IScheduler`. Use `context.Scheduler`.
- A missing service fails the run, not the start.
- Make the lambda `static`, so that it cannot hold on to a variable from outside by mistake.

## Configure the job

A lambda has no attributes. Use `AddJob` and set the same things in code:

```csharp
builder.AddQuartz(q =>
{
    q.AddJob(
        "send-digest",
        static (
            IEmailSender email,
            IJobExecutionContext context,
            CancellationToken cancellationToken) => email.SendDigest(cancellationToken),
        job => job.DisallowConcurrentExecution());

    q.AddTrigger(trigger => trigger
        .ForJob("send-digest")
        .WithIdentity("send-digest-weekdays")
        .WithCronSchedule("0 0 7 ? * MON-FRI")
        .WithRetryPolicy(RetryPolicy.Fixed(3, TimeSpan.FromMinutes(5))));
});
```

| Instead of | Write |
|---|---|
| `[DisallowConcurrentExecution]` | `job.DisallowConcurrentExecution()` |
| `[PersistJobDataAfterExecution]` | `job.PersistJobDataAfterExecution()` |
| `[JobTimeout]` | `WithJobTimeout(…)` on the job or the trigger, with [`q.AddJobTimeout()`](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md) (4.10 and later) |
| `[RetryPolicy]` | `trigger.WithRetryPolicy(…)` |
| `[ExecutionGroup]` | `trigger.WithExecutionGroup(…)` |

The two ways to add a delegate job differ:

| | `ScheduleJob` | `AddJob` |
|---|---|---|
| Trigger | One, with the same name as the job | None. Add your own, or call [`TriggerJob`](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md#run-a-stored-job-now) |
| Without a trigger | The job is deleted | The job stays |

## With a database or several servers {#clusters}

:::caution[Register the job on every server]
The database stores the job's name, not its code. A server that runs the scheduler without this registration fails the run.
:::

- Do not rename a job that has stored triggers. The name is the only link to the code.
- Two lambdas with the same key on one scheduler fail the start.
- History, logs and metrics show `DelegateJob` as the job type. Look at the job's name instead.

## When to write a class

Write a [job class](https://www.quartz-scheduler.net/docs/4.x/jobs/index.html.md) when the job

- needs a typed input,
- has tests of its own or is used in several places,
- is more than a few lines,
- runs in a cluster where not every server registers the same jobs.

## Next

- [Run a job on a schedule: three ways](https://www.quartz-scheduler.net/docs/4.x/jobs/recurring/index.html.md)
- [Retry failed jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md)
- [Limit concurrent jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md)

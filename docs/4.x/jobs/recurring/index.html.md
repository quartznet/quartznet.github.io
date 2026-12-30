# Run a job on a schedule: three ways

> Quartz.NET 4.x, the current version. Declare a recurring job with attributes, fluent code or a lambda, and choose between them.


All three ways run, persist and cluster alike. They differ in where the schedule lives and what it can say. This job sends a digest every weekday at seven:

::::tabs[Declare a job]

:::tab[Attributes]

```csharp title="SendDigest.cs"
[QuartzJob(Name = "send-digest")]
[CronTrigger("0 0 7 ? * MON-FRI")]
public sealed class SendDigest(IEmailSender email) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return email.SendDigest(cancellationToken);
    }
}
```

```csharp title="Program.cs"
builder.AddQuartz(q => q.AddDeclaredJobs());
```

:::

:::tab[Fluent]

```csharp title="SendDigest.cs"
public sealed class SendDigest(IEmailSender email) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        return email.SendDigest(cancellationToken);
    }
}
```

```csharp title="Program.cs"
builder.AddQuartz(q => q.ScheduleJob<SendDigest>(trigger => trigger
    .WithIdentity("send-digest")
    .WithCronSchedule("0 0 7 ? * MON-FRI")));
```

:::

:::tab[Lambda]

```csharp title="Program.cs"
builder.AddQuartz(q => q.ScheduleJob(
    "send-digest",
    static (IEmailSender email, CancellationToken cancellationToken) =>
        email.SendDigest(cancellationToken),
    trigger => trigger.WithCronSchedule("0 0 7 ? * MON-FRI")));
```

:::

::::

Add `builder.AddQuartzHostedService(options => options.WaitForJobsToComplete = true)` once, whichever you choose. It starts and stops the scheduler with your app.

## Choose one

| | Attributes | Fluent | Lambda |
|---|---|---|---|
| Choose it when | Each job has its own fixed schedule | A trigger needs more, or is built from data | The job is a few lines |
| The schedule is | On the job | In one place, with all others | In one place, with its job |
| Good | Names are stable. Configuration can replace or switch off a schedule | Every trigger feature | Least code. Services arrive as parameters |
| Not so good | No job data, calendar, start or end time | You must name each trigger | No typed input. Harder to find and to test |
| In history and metrics | The job's class | The job's class | `DelegateJob` |

:::caution[Name your fluent triggers]
Without `WithIdentity`, a trigger gets a new random name each time the app starts. A database store then keeps the old one as well, and the job runs once more for every restart.
:::

:::caution[Lambdas on several servers]
The database stores the name of a lambda job, not its code. Every server that runs the scheduler must register it, or the run fails there.
:::

The compiler checks the cron expression in all three. [Compiler diagnostics](https://www.quartz-scheduler.net/docs/4.x/reference/diagnostics/index.html.md) lists what else it finds.

## Mix them

Use one style for most jobs and another where it fits better. A trigger added in code works for a job declared with attributes:

```csharp
builder.AddQuartz(q =>
{
    q.AddDeclaredJobs();

    // SendDigest runs on its own schedule, and once more when the application starts
    q.AddTrigger<SendDigest>(trigger => trigger
        .ForJob("send-digest")
        .WithIdentity("send-digest-at-start")
        .StartNow());
});
```

## Next

- [Declare jobs with attributes](https://www.quartz-scheduler.net/docs/4.x/jobs/attributes/index.html.md): intervals, time zones, schedules from configuration
- [Delegate jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/delegates/index.html.md): what a lambda can take and return
- [Triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/index.html.md): every kind of schedule
- [What a restart changes](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md): how a changed schedule reaches the database
- [Run a job once](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md)

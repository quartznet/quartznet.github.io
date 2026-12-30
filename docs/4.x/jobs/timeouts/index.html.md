# Job timeouts

> Quartz.NET 4.x, the current version. Stop jobs that run too long, and treat them as failed.


Turn timeouts on, with a limit for every job:

```csharp title="Program.cs"
builder.AddQuartz(q => q.AddJobTimeout(TimeSpan.FromMinutes(5)));
```

A job that needs another limit says so:

```csharp
[JobTimeout("00:30:00")]
public sealed class ImportFeed(IFeed feed) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        // Without the token, nothing can stop the import
        return feed.Import(cancellationToken);
    }
}
```

:::caution[Nothing is limited without `AddJobTimeout`]
It enforces every limit, the attribute's too. Call it without an argument if only jobs with their own limit should have one.
:::

When the time is up, Quartz cancels the job's token and the run fails. A [retry policy](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) applies as after any failure, and each retry gets the full time.

:::caution[A job must listen to its token]
Quartz cannot stop code that ignores the token. Such a job keeps its worker until it returns, and only then fails with a timeout. The analyzer rule `CA2016` finds calls that do not pass the token on.
:::

## Set a limit for one trigger {#trigger}

`WithJobTimeout` works on a trigger and on a job (4.10 and later):

```csharp
builder.AddQuartz(q => q.ScheduleJob<ImportFeed>(trigger => trigger
    .WithIdentity("import-feed-weekend")
    .WithCronSchedule("0 0 2 ? * SAT")
    .WithJobTimeout(TimeSpan.FromHours(2))));
```

The first limit found applies:

1. the trigger's `WithJobTimeout`
2. the job's `WithJobTimeout`
3. the class's `[JobTimeout]`
4. the argument of `AddJobTimeout`

`TimeSpan.Zero`, or `"00:00:00"` in the attribute, means no limit. `null` means "use the next one in the list". Mind the difference when limits come from a table where an empty value reads as zero.

The limit is stored with the job's or trigger's data. In a cluster, update every server to 4.10 before you use it: older ones ignore it.

## Find out why a job was stopped {#cause}

`context.GetCancellationCause()` answers inside the job and in listeners (4.11 and later):

| Cause | The token was canceled by |
|---|---|
| `None` | Nothing yet |
| `Timeout` | The time limit |
| `Interrupt` | [Someone who stopped the job](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md), or an [overlap policy](https://www.quartz-scheduler.net/docs/4.x/triggers/overlap/index.html.md) |
| `Shutdown` | The [shutdown](https://www.quartz-scheduler.net/docs/4.x/operations/shutdown/index.html.md) |
| `External` | A token of your own, in a test |

A [listener](https://www.quartz-scheduler.net/docs/4.x/jobs/listeners/index.html.md) recognizes a timeout by its exception (4.11 and later):

```csharp
public sealed class OverrunListener(ILogger<OverrunListener> logger) : IJobListener
{
    public ValueTask JobWasExecuted(
        IJobExecutionContext context,
        JobExecutionException? jobException,
        CancellationToken cancellationToken = default)
    {
        if (jobException?.InnerException is JobTimeoutException e)
        {
            logger.LogError("{Job} took over {Limit}", context.JobDetail.Key, e.Timeout);
        }

        return ValueTask.CompletedTask;
    }
}
```

`JobTimeoutException` is also what the history, traces and metrics show as the type of the error.

## Next

- [Retry failed jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md)
- [Stop a running job](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md)
- [Limit concurrent jobs](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md)

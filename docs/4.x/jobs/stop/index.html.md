# Stop a running job

> Quartz.NET 4.x, the current version. Ask a job to stop, on whichever server it runs.


Interrupt the job by its key, or one run by its id:

```csharp
// every run of the job
bool found = await scheduler.Interrupt(new JobKey("import-feed"), cancellationToken);

// one run
PagedResult<FireInstance> running = await scheduler.QueryFireInstances(
    new FireInstanceQuery(),
    cancellationToken);
await scheduler.InterruptFireInstance(
    running.Items[0].FireInstanceId,
    cancellationToken);
```

This cancels the job's `CancellationToken`. A job that ignores the token runs to its end, and nothing else can stop it.

- The result is `false` if no such run was found.
- The run is recorded as canceled and is not retried. The trigger keeps its schedule. To stop future runs as well, [pause the trigger](https://www.quartz-scheduler.net/docs/4.x/triggers/pause/index.html.md).
- In a cluster, this reaches every server (4.6 and later). A run on another server stops at that server's next check-in, within 7.5 seconds by default.

Inside the job, `context.GetCancellationCause()` says [why the token was canceled](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md#cause).

The [dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/pages/index.html.md) and the [HTTP API](https://www.quartz-scheduler.net/docs/4.x/http-api/routes/index.html.md) can stop a job too. To stop jobs that take too long automatically, set a [timeout](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md).

## Next

- [Job timeouts](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md)
- [Shutdown](https://www.quartz-scheduler.net/docs/4.x/operations/shutdown/index.html.md)
- [Run a job once: cancel runs](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md#cancel)

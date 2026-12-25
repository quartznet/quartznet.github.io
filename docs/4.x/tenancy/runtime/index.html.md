# Add tenants at run time

> Quartz.NET 4.x, the current version. Add, remove and restart a tenant's scheduler while the app keeps running.


With [a group per tenant](https://www.quartz-scheduler.net/docs/4.x/tenancy/groups/index.html.md), a new tenant is only a new trigger, and you do not need this page. With [a scheduler per tenant](https://www.quartz-scheduler.net/docs/4.x/tenancy/schedulers/index.html.md), use [`ISchedulerRuntime`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ischedulerruntime/) (4.1 and later). `AddQuartz` registers it, so you can inject it anywhere.

## Add a tenant

```csharp
IScheduler scheduler = await runtime.Add(
    tenantId,
    q =>
    {
        q.UsePersistentStore(store =>
        {
            store.UsePostgres(connectionString);
            store.ConfigureStore(options => options.StoreJobDataAsStrings = true);
        });
        q.ScheduleJob<SendInvoices>(trigger => trigger
            .WithIdentity("send-invoices")
            .WithCronSchedule("0 30 2 * * ?"));
    },
    cancellationToken: cancellationToken);
```

The scheduler is created and started. You configure it as in `AddQuartz(name, …)`. It appears in the dashboard and the HTTP API, and the host stops it with the others.

- **The tenant is not remembered.** After a restart of the app, add it again. Keep your list of tenants in your own database, and add them all at startup.
- **Settings for all schedulers** from `ConfigureAllQuartzSchedulers` apply.
- **Jobs get their services from your app.** Register a job class with special needs in the app, not in the callback: `AddJobType` is refused there.
- **To start it later**, pass `SchedulerAddOptions.WithoutStarting`.
- **To read its settings from configuration**, set `Configuration` in `SchedulerAddOptions`.

If `Add` fails, it throws and leaves nothing behind. It throws a `SchedulerConfigException` when the name is taken, by `AddQuartz` or by an earlier `Add`, and when the app is stopping.

### Find it again

`[FromKeyedServices]` does not know a tenant added at run time. Keep the scheduler that `Add` returned, or call `ISchedulerFactory.LookupScheduler(name)`. `ISchedulerRuntime.QuerySchedulers()` lists all of them.

### Use a data source of your app

`UseRegisteredDataSource`, `DataSourceServiceKey` and `ConnectionStringName` find what your app has registered (4.9.2 and later). `Remove` does not dispose such a data source.

### Set it up before it exists

A health check and the shutdown behavior can only be registered while the app starts. Both can name a tenant that comes later: `AddHealthChecks().AddQuartz("acme")` and `AddQuartzHostedService("acme", …)`. The health check reports unhealthy until the tenant is there.

## Remove a tenant

```csharp
bool removed = await runtime.Remove(
    tenantId,
    waitForJobsToComplete: true,
    cancellationToken);
```

It returns `false` when no such tenant was added at run time. For a scheduler registered with `AddQuartz` it throws. Shut that one down with `IScheduler.Shutdown`.

:::caution[The data stays]
`Remove` deletes no rows. If you add a tenant with the same name again, its old jobs and triggers continue. To delete them, call `scheduler.Clear()` before you remove the tenant.
:::

## Restart a tenant

Restart a scheduler to give it new settings, such as another connection string. This works for tenants added at run time and for those from `AddQuartz(name, …)`:

```csharp
try
{
    await runtime.Restart(
        tenantId,
        new SchedulerRestartOptions { DrainTimeout = TimeSpan.FromMinutes(2) },
        cancellationToken);
}
catch (SchedulerRestartException e)
{
    // The old scheduler is down, and no new one runs yet: call Restart again later
    logger.LogWarning(e, "{Count} jobs of {Tenant} still run",
        e.JobsStillExecuting, tenantId);
}
```

1. **Build.** Quartz runs your configuration callback again. If that fails, the running scheduler is not touched.
2. **Wait.** The old scheduler stops taking work and finishes its jobs. It waits 30 seconds unless you set `DrainTimeout`.
3. **Start.** The new scheduler starts if the old one was running.

:::caution[When jobs do not finish in time]
`Restart` throws a `SchedulerRestartException`. The old scheduler is then shut down and no new one is running, so the tenant's jobs do not run. Call `Restart` again when the jobs have finished. If you call it earlier, a job that [requests recovery](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md#recovery) runs a second time beside the first.
:::

Jobs that heed their `CancellationToken` can be told to stop: see [Shutdown](https://www.quartz-scheduler.net/docs/4.x/operations/shutdown/index.html.md) and [Job timeouts](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md).

### What a restart keeps

| | After the restart |
|---|---|
| Jobs and triggers in a database | Kept. Those in your callback are applied again, as at any [start](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md) |
| Jobs and triggers in memory | Only those in your callback |
| Settings in the callback | Read again |
| Settings made outside it, such as `Configure<QuartzSchedulerOptions>("acme", …)` | Lost. Move them into the callback |
| The `IScheduler` you hold | No longer works. Use the one that `Restart` returns |

### What cannot be restarted

- **The default scheduler**, from `AddQuartz` without a name. Give it a name, or pause it with `Standby()` and `Start()`.
- **A scheduler whose store, thread pool or job factory is an object you created.** The old one is already shut down. Register a type, or a function that returns a new object each time.

An unknown name throws a `SchedulerNotFoundException`.

## Without a host

An app without a container of its own can build a scheduler at any time:

```csharp
await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q => q
        .ConfigureScheduler(options => options.InstanceName = tenantId)
        .UsePersistentStore(store => store.UsePostgres(connectionString)))
    .Build();

IScheduler scheduler = await factory.GetScheduler();
await scheduler.Start();

// Disposing the factory does not wait for running jobs, so ask for that first
await scheduler.Shutdown(waitForJobsToComplete: true);
```

[Run without a host](https://www.quartz-scheduler.net/docs/4.x/configuration/without-a-host/index.html.md) explains the factory. Give each scheduler its own `InstanceName`.

## Next

- [A scheduler per tenant](https://www.quartz-scheduler.net/docs/4.x/tenancy/schedulers/index.html.md)
- [What a restart changes](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md)
- [Shutdown](https://www.quartz-scheduler.net/docs/4.x/operations/shutdown/index.html.md)
- [Health checks and probes](https://www.quartz-scheduler.net/docs/4.x/operations/health/index.html.md)

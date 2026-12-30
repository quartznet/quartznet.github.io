# A scheduler per tenant

> Quartz.NET 4.x, the current version. Give each tenant its own store, threads, listeners and access rules in one app.


Each tenant gets a named scheduler with its own thread pool and job store. Use this for tens of tenants that need isolation. For more, use [a group per tenant](https://www.quartz-scheduler.net/docs/4.x/tenancy/groups/index.html.md).

```csharp title="Program.cs"
foreach ((string tenant, string connectionString) in tenants)
{
    builder.AddQuartz(tenant, q =>
    {
        q.UsePersistentStore(store =>
        {
            store.UsePostgres(connectionString);
            store.ConfigureStore(options => options.StoreJobDataAsStrings = true);
            store.UseClustering();
        });
        q.UseDefaultThreadPool(maxConcurrency: 5);
        q.ScheduleJob<SendInvoices>(trigger => trigger
            .WithIdentity("send-invoices")
            .WithCronSchedule("0 30 2 * * ?"));
    });
}

builder.AddQuartzHostedService(options => options.WaitForJobsToComplete = true);
```

One `AddQuartzHostedService` starts and stops all of them. The tenants can also [share one database](https://www.quartz-scheduler.net/docs/4.x/tenancy/index.html.md#one-database-or-several), because their names keep them apart.

- **If one scheduler fails to start, the app fails to start**, and those already created are shut down.
- **They stop at the same time.** `HostOptions.ShutdownTimeout` covers them all.
- **Count the connections.** Each scheduler with its own connection string has its own pool. See [Size the pools](https://www.quartz-scheduler.net/docs/4.x/operations/sizing/index.html.md).

To describe tenants in `appsettings.json`, see [Several schedulers in one process](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md#configure-them-from-a-file). For tenants that arrive later, see [Add tenants at run time](https://www.quartz-scheduler.net/docs/4.x/tenancy/runtime/index.html.md).

## Get a tenant's scheduler

The name is the key of the service:

```csharp
public sealed class AcmeAdmin([FromKeyedServices("acme")] IScheduler scheduler);
```

```csharp
IScheduler scheduler = services.GetRequiredKeyedService<IScheduler>(tenant);
```

:::caution[Spell the name the same everywhere]
These lookups are case-sensitive: `acme` does not find `Acme`. But Quartz treats the two as one name when you register them, and refuses the second. Use the tenant's id as it is, everywhere.
:::

An `IScheduler` without a key is the default scheduler, from `AddQuartz` without a name. If you register only named ones, there is none.

Inside a job, use `context.Scheduler`. It is always the scheduler that runs the job.

## List the tenants

[`ISchedulerRegistry`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.ischedulerregistry/) knows every registered scheduler, and creates none by asking:

```csharp
foreach (SchedulerRegistration tenant in await registry.QuerySchedulers())
{
    Console.WriteLine($"{tenant.Name}: {tenant.Status?.ToString() ?? "not created"}");
}
```

`Status` is `null` for a scheduler that was not created yet, or that was shut down.

## What each tenant has of its own

| For each scheduler | Shared by all |
|---|---|
| Thread pool, job store, data source | The app's services and job classes |
| Jobs, triggers, calendars | Loggers |
| Options, and its clock with `UseTimeProvider` | The default clock |
| Listeners and plugins added in its `AddQuartz` | Listeners registered as plain services. A plugin registered that way reaches only the default scheduler |
| Execution limits | Type names and aliases, `UseTypeLoader` |
| Custom JSON types, when set on its store | JSON types for the HTTP API and the dashboard |

Log entries, traces and metrics carry `quartz.scheduler.name`, so you can filter them by tenant.

### Add something to all tenants

```csharp
builder.Services.ConfigureAllQuartzSchedulers(q =>
    q.AddJobListener<AuditListener>());
```

It applies to schedulers registered before and after this line, and to those added at run time. Each gets an instance of its own. An option set here wins over the tenant's own value. A job store or thread pool set here does not.

## Give a job the tenant's services

Job classes come from your app's container, which does not know the tenant. Let the job read the tenant from `context.Scheduler.SchedulerName` and choose what it needs. [Pass the tenant to your services](https://www.quartz-scheduler.net/docs/4.x/tenancy/groups/index.html.md#pass-the-tenant-to-your-services) works here too: take the name from the `scheduler` argument.

If one tenant needs its job built differently, register that:

```csharp
builder.AddQuartz("acme", q => q.AddJobType<SendInvoices>(services =>
    new SendInvoices(services.GetRequiredKeyedService<IInvoices>("acme"))));
```

:::caution[Do not inject a scheduler into a job]
A job class that takes `IScheduler`, `ISchedulerFactory` or another part of a scheduler in its constructor would get the default scheduler's. Quartz refuses such a registration at startup. Use `context.Scheduler`.
:::

## Check each tenant's health

```csharp
builder.AddQuartz("acme", q => q.AddQuartzHealthChecks());
```

The check is named `quartz-scheduler-acme`. [Health checks and probes](https://www.quartz-scheduler.net/docs/4.x/operations/health/index.html.md) says what it reports.

## Let a tenant see only its own scheduler

The dashboard and the HTTP API ask a policy of yours for each scheduler. You write what decides, here a claim named `tenant`:

```csharp
public sealed class SchedulerOwner : IAuthorizationRequirement;

public sealed class SchedulerOwnerHandler
    : AuthorizationHandler<SchedulerOwner, SchedulerResource>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        SchedulerOwner requirement,
        SchedulerResource scheduler)
    {
        string? tenant = context.User.FindFirst("tenant")?.Value;
        if (string.Equals(
                tenant,
                scheduler.SchedulerName,
                StringComparison.OrdinalIgnoreCase))
        {
            context.Succeed(requirement);
        }

        return Task.CompletedTask;
    }
}
```

```csharp
builder.Services.AddSingleton<IAuthorizationHandler, SchedulerOwnerHandler>();
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("SchedulerOwner", policy => policy.AddRequirements(new SchedulerOwner()));

builder.Services.AddQuartzHttpApi(options =>
    options.SchedulerAuthorizationPolicy = "SchedulerOwner");
builder.Services.AddQuartzDashboard(options =>
    options.SchedulerAuthorizationPolicy = "SchedulerOwner");
```

- **HTTP API:** the list shows only the caller's schedulers. Any other name answers 403, whether it exists or not.
- **Dashboard:** other schedulers are not offered, and their pages show "not authorized".
- **What a caller may do** is a second policy, `OperationAuthorizationPolicy` (4.8 and later).

This policy does not ask users to sign in. [Secure the dashboard, HTTP API and MCP](https://www.quartz-scheduler.net/docs/4.x/operations/security/index.html.md) covers the rest.

## Next

- [Add tenants at run time](https://www.quartz-scheduler.net/docs/4.x/tenancy/runtime/index.html.md)
- [Several schedulers in one process](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md)
- [Secure the dashboard, HTTP API and MCP](https://www.quartz-scheduler.net/docs/4.x/operations/security/index.html.md)
- [Traces, metrics and logs](https://www.quartz-scheduler.net/docs/4.x/operations/telemetry/index.html.md)

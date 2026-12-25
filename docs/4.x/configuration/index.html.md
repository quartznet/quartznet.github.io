# Configure a scheduler

> Quartz.NET 4.x, the current version. Choose the name, the pool size, the job store and the jobs of a scheduler in one call.


`builder.AddQuartz(…)` registers a scheduler, and `builder.AddQuartzHostedService(…)` starts and stops it with your app. Everything else is a setting inside the first call:

```csharp title="Program.cs"
HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q =>
{
    q.ConfigureScheduler(options => options.InstanceName = "Digest");
    q.UseDefaultThreadPool(maxConcurrency: 20);

    q.UsePersistentStore(store =>
    {
        store.UseSqlServer(connectionString);
        store.ConfigureStore(options => options.StoreJobDataAsStrings = true);
        store.UseClustering();
        store.UseExecutionHistory();
    });

    q.ScheduleJob<SendDigest>(trigger => trigger
        .WithIdentity("send-digest")
        .WithCronSchedule("0 0 7 ? * MON-FRI"));
});

builder.AddQuartzHostedService(options => options.WaitForJobsToComplete = true);

builder.Build().Run();
```

All settings are optional. `builder.AddQuartz()` alone gives you a scheduler that keeps jobs in memory and runs ten at once.

## What you can set

| To choose | Call | Default |
|---|---|---|
| Name, node id, batching, time zone | `ConfigureScheduler(…)` | `QuartzScheduler` |
| How many jobs run at once | `UseDefaultThreadPool(20)` | 10 |
| Where jobs are kept | `UsePersistentStore(…)` or `UseInMemoryStore(…)`, see [job stores](https://www.quartz-scheduler.net/docs/4.x/stores/index.html.md) | In memory |
| Jobs and triggers | `AddDeclaredJobs()`, `ScheduleJob(…)`, `AddJob(…)`, `AddTrigger(…)`, see [three ways](https://www.quartz-scheduler.net/docs/4.x/jobs/recurring/index.html.md) | None |
| Days without runs | `AddCalendar(…)`, see [calendars](https://www.quartz-scheduler.net/docs/4.x/triggers/calendars/index.html.md) | None |
| Retries for all jobs | `UseDefaultRetryPolicy(…)`, see [retries](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) | No retry |
| A time limit for all jobs | `AddJobTimeout(…)`, see [timeouts](https://www.quartz-scheduler.net/docs/4.x/jobs/timeouts/index.html.md) | No limit |
| Limits for groups of jobs | `UseExecutionLimits(…)`, see [limits](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md) | No limit |
| Code around each run | `AddJobMiddleware<T>()`, see [middleware](https://www.quartz-scheduler.net/docs/4.x/jobs/middleware/index.html.md) | None |
| Code that hears of events | `AddJobListener<T>()` and others, see [listeners](https://www.quartz-scheduler.net/docs/4.x/jobs/listeners/index.html.md) | None |
| Plugins | `AddPlugin<T>()`, see [plugins](https://www.quartz-scheduler.net/docs/4.x/integrations/plugins/index.html.md) | None |

[Configuration options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/index.html.md) lists every option with its default. [Extension points](https://www.quartz-scheduler.net/docs/4.x/extend/index.html.md) lists the parts you can replace.

:::caution[Name every job and trigger]
Without `WithIdentity`, each start stores another copy of a job or trigger in the database, and every copy of a trigger fires. Quartz logs warning `4030` for each one. [What a restart changes](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md) explains how names are used.
:::

## Code or appsettings.json

An option has the same name in both places. `builder.AddQuartz(…)` reads the `Quartz` section by itself:

```json title="appsettings.json"
{
  "Quartz": {
    "ThreadPool": { "MaxConcurrency": 20 }
  }
}
```

If a setting is in both, **code wins**. So leave out of the code what you want to change per environment. [Configure from appsettings.json](https://www.quartz-scheduler.net/docs/4.x/configuration/json/index.html.md) has the details.

Options are checked when the app starts. A wrong value stops the start, and the message names the option.

## Use your own options

The callback runs before the service container exists. Where a value comes from a service or from your own options, use the overload that receives the service provider:

```csharp
builder.Services.AddOptions<DigestOptions>()
    .BindConfiguration("Digest")
    .ValidateOnStart();

builder.AddQuartz(q => q.ScheduleJob<SendDigest>((services, trigger) =>
{
    DigestOptions digest = services
        .GetRequiredService<IOptions<DigestOptions>>().Value;

    trigger
        .WithIdentity("send-digest")
        .WithCronSchedule(digest.Cron);
}));
```

These methods have such an overload: `AddJob`, `AddTrigger`, `ScheduleJob`, `AddCalendar`, `AddPlugin`, `AddJobListener`, `AddTriggerListener`, `AddSchedulerListener`, `AddJobMiddleware`, `UseExecutionLimits`, `AddJobTimeout` and `UseJobStore`.

For any other option, configure its options class:

```csharp
builder.Services.AddOptions<AdoJobStoreOptions>()
    .Configure<ITablePrefixSource>((options, source) =>
        options.TablePrefix = source.TablePrefix);
```

For a [named scheduler](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md), pass its name: `AddOptions<AdoJobStoreOptions>("reports")`.

## How jobs get their services

- Each run gets a new dependency injection scope and a new job object. A job can take scoped services such as a `DbContext`.
- `AddJob`, `ScheduleJob` and `AddDeclaredJobs` register the job class as a scoped service. If you registered it yourself before, your registration stays. A singleton serves all runs with one object: it must be thread-safe and cannot take scoped services.
- Give a job one public constructor.
- In the Development environment, a missing dependency stops the app at start and names the job. For a job that only a [schedule file](https://www.quartz-scheduler.net/docs/4.x/configuration/schedule-files/index.html.md) names, it shows at the first run instead: the trigger goes to the `ERROR` state.

:::caution[Do not inject the scheduler into a job]
A job class registered with Quartz cannot take `IScheduler`, `ISchedulerFactory`, `IJobStore` or Quartz's own options in its constructor. The app does not start. Use `context.Scheduler`, which is always the scheduler that runs the job.
:::

To prepare the scope of a run, for example with the tenant the job belongs to:

```csharp
builder.AddQuartz(q => q.ConfigureJobScope((scope, bundle, scheduler) =>
    scope.ServiceProvider.GetRequiredService<CurrentTenant>().Name =
        bundle.JobDetail.Key.Group));
```

## Without IHostApplicationBuilder

`services.AddQuartz(…)` and `services.AddQuartzHostedService(…)` do the same for code that has only an `IServiceCollection`. They do not find your configuration, so pass it: `services.AddQuartz(configuration.GetSection("Quartz"), q => …)`.

## Next

- [Run under a host](https://www.quartz-scheduler.net/docs/4.x/configuration/hosting/index.html.md): start, stop and shutdown
- [Configure from appsettings.json](https://www.quartz-scheduler.net/docs/4.x/configuration/json/index.html.md)
- [What a restart changes](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md)
- [Several schedulers in one process](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md)
- [Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md)
- [Run without a host](https://www.quartz-scheduler.net/docs/4.x/configuration/without-a-host/index.html.md): console apps and tests

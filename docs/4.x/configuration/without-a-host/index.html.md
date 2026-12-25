# Run without a host

> Quartz.NET 4.x, the current version. Build, start and dispose a scheduler in a console app, a tool or a test.


`QuartzSchedulerBuilder` builds a scheduler where there is no host. If your app has a `HostApplicationBuilder` or a `WebApplicationBuilder`, use [`builder.AddQuartz(…)`](https://www.quartz-scheduler.net/docs/4.x/configuration/index.html.md) instead.

```csharp title="Program.cs"
await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q =>
    {
        q.UseDefaultThreadPool(maxConcurrency: 5);
        q.ScheduleJob<SendDigest>(trigger => trigger
            .WithIdentity("send-digest")
            .WithCronSchedule("0 0 7 ? * MON-FRI"));
    })
    .Build();

IScheduler scheduler = await factory.GetScheduler();
await scheduler.Start();

Console.WriteLine("Press Enter to stop");
Console.ReadLine();

await scheduler.Shutdown(waitForJobsToComplete: true);
```

`Create` takes the same callback as `AddQuartz`. Everything in [Configure a scheduler](https://www.quartz-scheduler.net/docs/4.x/configuration/index.html.md) works here, database stores and clustering included.

## Who stops the scheduler

You do. Disposing the factory shuts the scheduler down, and then disposes the services it created.

- **Disposing does not wait for running jobs.** Call `Shutdown(waitForJobsToComplete: true)` first, as above.
- Prefer `await using`. `Dispose()` blocks the thread until the shutdown is done.
- After a shutdown, the factory cannot give you another scheduler. Build a new factory. To pause and go on, use `Standby()` and `Start()`.

If the scheduler lives as long as the process and nothing needs to be cleaned up, skip the factory:

```csharp
IScheduler scheduler = await QuartzSchedulerBuilder
    .Create(q => q.AddDeclaredJobs())
    .BuildScheduler();
```

## Register services and logging

The builder has a service container of its own. Register what your jobs need on `q.Services`:

```csharp
QuartzSchedulerBuilder builder = QuartzSchedulerBuilder.Create(q =>
{
    q.Services.AddSingleton<IEmailSender, SmtpEmailSender>();
    q.Services.AddLogging(logging => logging.AddConsole());

    q.AddDeclaredJobs();
});
```

Without a logging provider here, Quartz writes no logs. If you already have a logger factory, hand it over once instead, before you build the scheduler:

```csharp
LogProvider.SetLogProvider(loggerFactory);
```

`LogProvider` is in the namespace `Quartz.Diagnostics`.

## Read a configuration file

```csharp
IConfiguration configuration = new ConfigurationBuilder()
    .AddJsonFile("appsettings.json")
    .AddEnvironmentVariables()
    .Build();

await using StandaloneSchedulerFactory factory = QuartzSchedulerBuilder
    .Create(q => q.AddDeclaredJobs())
    .UseConfiguration(configuration.GetSection("Quartz"))
    .Build();
```

The section has the same form as [under a host](https://www.quartz-scheduler.net/docs/4.x/configuration/json/index.html.md), jobs and triggers included. If a setting is in both places, code wins, whatever the order of the calls. `UseProperties(…)` reads [flat `quartz.*` keys](https://www.quartz-scheduler.net/docs/4.x/reference/property-keys/index.html.md).

## What differs from a host

| | With a host | Without |
|---|---|---|
| Start and stop | `AddQuartzHostedService` | You call `Start()` and `Shutdown()` |
| Schedulers | Several, each with a name | One for each builder |
| Scheduler name | The name given to `AddQuartz` | `ConfigureScheduler(options => options.InstanceName = "reports")` |
| Wrong options | Stop the app's start | Throw from `GetScheduler()` |
| Missing services of a job | Found at start in Development | Throw from `Build()` |
| Health checks, HTTP API, dashboard | Yes | No |

Two factories know nothing of each other, even in the same process. That makes them safe for tests that run in parallel.

## Next

- [Configure a scheduler](https://www.quartz-scheduler.net/docs/4.x/configuration/index.html.md)
- [Test jobs and schedules](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md)
- [Control the clock](https://www.quartz-scheduler.net/docs/4.x/configuration/time-provider/index.html.md)
- [Use Quartz inside a library](https://www.quartz-scheduler.net/docs/4.x/extend/libraries/index.html.md)

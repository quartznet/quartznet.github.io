# Quick start

> Quartz.NET 4.x, the current version. Run your first scheduled job in a .NET app, then keep its schedule in a database.


You need the .NET 10 SDK or later. Quartz.NET runs inside your app, so there is no server to install. For .NET Framework or an older .NET, use [Quartz.NET 3.x](https://www.quartz-scheduler.net/docs/3.x/index.html.md), which is maintained too.

## 1. Create an app

```shell
dotnet new worker --name Digest
cd Digest
rm Worker.cs
dotnet add package Quartz
```

A web app works the same way: `WebApplication.CreateBuilder(args)` has the same `AddQuartz` methods. [Packages](https://www.quartz-scheduler.net/docs/4.x/reference/packages/index.html.md) lists what else there is.

## 2. Write and schedule a job

There are three equal ways to declare a job. Pick one. [Run a job on a schedule](https://www.quartz-scheduler.net/docs/4.x/jobs/recurring/index.html.md) compares them.

Each file starts with `using Quartz;`.

::::tabs[Declare a job]

:::tab[Attributes]

```csharp title="SendDigest.cs"
[QuartzJob]
[CronTrigger("0/10 * * * * ?")]
public sealed class SendDigest(ILogger<SendDigest> logger) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        logger.LogInformation("Sending the digest");
        return ValueTask.CompletedTask;
    }
}
```

```csharp title="Program.cs"
HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q => q.AddDeclaredJobs());
builder.AddQuartzHostedService(options => options.WaitForJobsToComplete = true);

builder.Build().Run();
```

:::

:::tab[Fluent]

```csharp title="SendDigest.cs"
public sealed class SendDigest(ILogger<SendDigest> logger) : IJob
{
    public ValueTask Execute(
        IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        logger.LogInformation("Sending the digest");
        return ValueTask.CompletedTask;
    }
}
```

```csharp title="Program.cs"
HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q => q.ScheduleJob<SendDigest>(trigger => trigger
    .WithIdentity("send-digest")
    .WithCronSchedule("0/10 * * * * ?")));
builder.AddQuartzHostedService(options => options.WaitForJobsToComplete = true);

builder.Build().Run();
```

:::

:::tab[Lambda]

```csharp title="Program.cs"
HostApplicationBuilder builder = Host.CreateApplicationBuilder(args);

builder.AddQuartz(q => q.ScheduleJob(
    "send-digest",
    static (ILogger<Program> logger) => logger.LogInformation("Sending the digest"),
    trigger => trigger.WithCronSchedule("0/10 * * * * ?")));
builder.AddQuartzHostedService(options => options.WaitForJobsToComplete = true);

builder.Build().Run();
```

:::

::::

- `0/10 * * * * ?` means every ten seconds. [Cron triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md) explains the format. A mistake in it fails the build.
- Quartz creates a new job object for each run, in its own dependency injection scope. The constructor takes any service your app has registered.
- `WaitForJobsToComplete` lets running jobs finish when the app stops.

## 3. Run it

```shell
dotnet run
```

```text
info: Quartz.Core.QuartzScheduler[1002]
      Scheduler QuartzScheduler_$_NON_CLUSTERED started.
info: SendDigest[0]
      Sending the digest
info: SendDigest[0]
      Sending the digest
```

## Run a job once

Ask for `IScheduler` anywhere in your app and hand it a job with its input. This sends an email five minutes from now:

```csharp
public sealed class SignUp(IScheduler scheduler)
{
    public async ValueTask Complete(string email, CancellationToken cancellationToken)
    {
        await scheduler.ScheduleJob<SendWelcomeEmail, string>(
            email,
            TimeSpan.FromMinutes(5),
            cancellationToken: cancellationToken);
    }
}
```

The input arrives as a parameter of the job:

```csharp
public sealed class SendWelcomeEmail(ILogger<SendWelcomeEmail> logger) : IJob<string>
{
    public ValueTask Execute(
        IJobExecutionContext context,
        string email,
        CancellationToken cancellationToken = default)
    {
        logger.LogInformation("Welcome, {Email}", email);
        return ValueTask.CompletedTask;
    }
}
```

[Run a job once](https://www.quartz-scheduler.net/docs/4.x/jobs/run-once/index.html.md) shows how to cancel or replace such a run.

## Keep schedules in a database

Quartz keeps jobs in memory unless you tell it otherwise, and forgets them when the app stops. A run planned for next week needs a database:

```csharp
builder.AddQuartz(q =>
{
    q.UsePersistentStore(store =>
    {
        store.UseSqlServer(connectionString);
        store.ConfigureStore(options => options.StoreJobDataAsStrings = true);
        store.UseExecutionHistory();

        if (builder.Environment.IsDevelopment())
        {
            store.ProvisionSchema(); // creates the tables that are missing
        }
    });

    q.AddDeclaredJobs();
});
```

Add the driver for your database as well:

| Database | Call | Package |
|---|---|---|
| SQL Server | `UseSqlServer` | `Microsoft.Data.SqlClient` |
| PostgreSQL | `UsePostgres` | `Npgsql` |
| MySQL | `UseMySqlConnector` | `MySqlConnector` |
| Oracle | `UseOracle` | `Oracle.ManagedDataAccess.Core` |
| Firebird | `UseFirebird` | `FirebirdSql.Data.FirebirdClient` |
| SQLite, a file for trying it out | `UseSqlite` | `Microsoft.Data.Sqlite` |

`ProvisionSchema()` only creates tables. It never changes or drops one, and it needs the permission to create them. In production, run the scripts yourself: [Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md) shows how.

To share the work between several servers, add `store.UseClustering()`. [Clustering](https://www.quartz-scheduler.net/docs/4.x/operations/clustering/index.html.md) says what else a cluster needs.

## Change settings without a rebuild

`builder.AddQuartz(…)` reads the `Quartz` section of your configuration. An option has the same name there as in code:

```json title="appsettings.json"
{
  "Quartz": {
    "Scheduler": { "InstanceName": "Digest" },
    "ThreadPool": { "MaxConcurrency": 5 }
  }
}
```

The default is ten jobs at once. [Configuration options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/index.html.md) lists every setting.

## Next

| You want to | Read |
|---|---|
| Know the words Quartz uses | [Jobs, triggers and the scheduler](https://www.quartz-scheduler.net/docs/4.x/concepts/index.html.md) |
| Give a job data, retry it, or limit it | [Write a job](https://www.quartz-scheduler.net/docs/4.x/jobs/index.html.md) |
| Choose when it runs | [Triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/index.html.md) |
| See and control your jobs in a browser | [Set up the dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/index.html.md) |
| Go to production | [Before you go live](https://www.quartz-scheduler.net/docs/4.x/operations/index.html.md) |
| Use Quartz in a console app or a test without a host | [Run without a host](https://www.quartz-scheduler.net/docs/4.x/configuration/without-a-host/index.html.md) |

The repository has [thirteen small programs](https://github.com/quartznet/quartznet/blob/main/src/Quartz.Examples/README.md) to run and change.

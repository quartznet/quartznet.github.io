# Packages

> Quartz.NET 4.x, the current version. Every NuGet package of Quartz.NET 4, what it adds, and where to read about it.


Most apps need one package:

```shell
dotnet add package Quartz
```

`Quartz` contains hosting, dependency injection, the in-memory and database stores, clustering, System.Text.Json serialization, health checks, telemetry and the compiler checks. For a database, add its [driver](https://www.quartz-scheduler.net/docs/4.x/stores/drivers/index.html.md) too.

Keep all Quartz packages on the same version.

| Package | What it adds | Read |
|---|---|---|
| `Quartz.Dashboard` | A web page to see and control schedulers | [Dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/index.html.md) |
| `Quartz.Dashboard.Agent` | Connects a worker to a dashboard elsewhere (4.5 and later) | [Agent](https://www.quartz-scheduler.net/docs/4.x/dashboard/agent/index.html.md) |
| `Quartz.Dashboard.Host` | The dashboard as a .NET tool (4.8 and later) | [Dashboard host](https://www.quartz-scheduler.net/docs/4.x/dashboard/host/index.html.md) |
| `Quartz.AspNetCore` | The HTTP API and a health check endpoint | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/http-api/index.html.md) |
| `Quartz.HttpClient` | An `IScheduler` that calls the HTTP API | [HTTP client](https://www.quartz-scheduler.net/docs/4.x/http-api/client/index.html.md) |
| `Quartz.Mcp` | Lets AI agents read and control schedulers (4.9 and later) | [MCP](https://www.quartz-scheduler.net/docs/4.x/mcp/index.html.md) |
| `Quartz.Jobs` | Jobs for commands, mail and file watching | [Ready-made jobs](https://www.quartz-scheduler.net/docs/4.x/integrations/quartz-jobs/index.html.md) |
| `Quartz.Plugins` | Schedules from files, and logging of every run | [Plugins](https://www.quartz-scheduler.net/docs/4.x/integrations/plugins/index.html.md) |
| `Quartz.Plugins.TimeZoneConverter` | More time zone names | [Time zones](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md) |
| `Quartz.EntityFrameworkCore` | The Quartz tables in your EF Core migrations (4.9 and later) | [EF Core](https://www.quartz-scheduler.net/docs/4.x/stores/ef-core/index.html.md) |
| `Quartz.Weasel.*` | The Quartz tables in Weasel, one package per database (4.3 and later) | [Weasel](https://www.quartz-scheduler.net/docs/4.x/stores/weasel/index.html.md) |
| `Quartz.Extensions.Redis` | Cluster locks in Redis | [Redis locks](https://www.quartz-scheduler.net/docs/4.x/stores/redis-locks/index.html.md) |
| `Quartz.Serialization.Newtonsoft` | Json.NET, for data it has already written | [Serialization](https://www.quartz-scheduler.net/docs/4.x/stores/serialization/index.html.md) |
| `Quartz.Aspire` | A store set up from an Aspire connection name | [Aspire](https://www.quartz-scheduler.net/docs/4.x/integrations/aspire/index.html.md) |
| `Quartz.Aspire.Hosting` | The dashboard as an Aspire resource (4.8 and later) | [Aspire](https://www.quartz-scheduler.net/docs/4.x/integrations/aspire/index.html.md) |

## Packages to remove

These are empty in 4.x. They exist so that automatic updates can reach version 4:

- `Quartz.Extensions.DependencyInjection`, `Quartz.Extensions.Hosting` and `Quartz.Serialization.SystemTextJson` are now part of `Quartz`.
- `Quartz.Serialization.Json` is now `Quartz.Serialization.Newtonsoft`.

## Next

- [Quick start](https://www.quartz-scheduler.net/docs/4.x/quick-start/index.html.md)
- [Community packages](https://www.quartz-scheduler.net/docs/4.x/integrations/community/index.html.md)
- [Packages and target framework](https://www.quartz-scheduler.net/docs/4.x/upgrade/packages/index.html.md), when you come from 3.x

# Upgrade to 4.5

> Quartz.NET 4.x, the current version. What to check when you upgrade from Quartz.NET 4.4 to 4.5, and what is new.


There is nothing to do. The database did not change, and an application on 4.4 behaves the same. This release is about dashboards that show schedulers of other processes.

## What to check

Only if one of these applies to you:

| You have | What to check |
|---|---|
| A dashboard | It brings the package `Quartz.HttpClient` along. Allow it if you restrict packages |
| A dashboard over several processes with the same scheduler name | The Schedulers page has a row for each process, and one row for a cluster it recognizes. `ClusterDetectionInterval = null` turns the merging off |
| Your own `IQuartzApiClient` | The scheduler name it receives can be a key such as `prod/reporting`. Read it with [`Parse`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.schedulerref/) |
| Your own authorization policy for schedulers | `SchedulerResource.Target` says which process is meant. `SchedulerName` stays the bare name |
| An allow-list for the names of cookies | The dashboard remembers the selected scheduler in `qz_scheduler` |

When you set the new `Target` on an HTTP client, three things follow:

- The client is registered under the target. Resolve it with `GetRequiredKeyedService<IScheduler>(target)`.
- Each process needs a target of its own. A second use of one name throws `SchedulerConfigException`.
- The HTTP API answers `404` for a name that only targets have.

## What is new

| New | What it does |
|---|---|
| Package `Quartz.Dashboard.Agent` | A worker connects to a dashboard elsewhere, so it needs no open port. See [Connect workers with the agent](https://www.quartz-scheduler.net/docs/4.x/dashboard/agent/index.html.md) |
| `UseDashboardAgent(…)` | Turns the agent on in the worker. It records history in memory |
| `QuartzDashboardOptions.AcceptAgents(…)` | Lets the dashboard accept agents, with tokens you can rotate |
| `HttpClientOptions.Target` | Names a process, so [several processes](https://www.quartz-scheduler.net/docs/4.x/dashboard/remote/index.html.md) can have schedulers of the same name |
| One row per cluster | The dashboard recognizes targets that belong to one cluster, asks another member when one fails, and shows when an agent was last seen |
| Dashboard without a scheduler | A process with `AddQuartzDashboard()` and no `AddQuartz` accepts agents |
| Native AOT for more packages | `Quartz.Jobs`, `Quartz.Plugins`, `Quartz.HttpClient`, `Quartz.AspNetCore` and the agent. See [Publish trimmed or native AOT](https://www.quartz-scheduler.net/docs/4.x/configuration/native-aot/index.html.md#packages) |

:::caution
An agent refuses every job type a dashboard names until you set `IsJobTypeAllowed`. The agent's other operations are allowed. See [Security](https://www.quartz-scheduler.net/docs/4.x/operations/security/index.html.md#limit-the-job-classes).
:::

## Next

- [Upgrade to 4.6](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.6/index.html.md), which has a database migration
- [Upgrade between 4.x releases](https://www.quartz-scheduler.net/docs/4.x/upgrade/releases/index.html.md)

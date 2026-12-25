# Upgrade between 4.x releases

> Quartz.NET 4.x, the current version. Which 4.x releases have a database migration, and what to check in each.


Code written for one 4.x release compiles on the next. The exceptions are a logging package you may have to add (4.1) and new compiler checks (4.2 and 4.6). What can bite is the database, or a behavior that changed.

1. Find your version in the table. Read each page below it, up to the version you are going to.
2. Run the migrations of all those versions in ascending order, and skip none. Run them before the first node with the new version starts. If [Weasel](https://www.quartz-scheduler.net/docs/4.x/stores/weasel/index.html.md) or [EF Core](https://www.quartz-scheduler.net/docs/4.x/stores/ef-core/index.html.md#upgrade-quartz) manages your tables, use that instead.
3. Install the newest patch of the version you chose. Give all `Quartz` packages the same version.
4. Replace the nodes one by one. [Rolling updates](https://www.quartz-scheduler.net/docs/4.x/operations/rolling-updates/index.html.md) describes the order.

| Upgrade to | Database migration | Check first |
|---|---|---|
| [4.1](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.1/index.html.md) | None | `MON-FRI/2` and `MON/2` in cron expressions, a missing logging package |
| [4.2](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.2/index.html.md) | **Required** | Continuations only when every node runs 4.2 |
| [4.3](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.3/index.html.md) | **Required** | Stores fire in batches. Braces in execution group names |
| [4.4](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.4/index.html.md) | With history only | Triggers that keep failing go to `Error`. Alerts on exception messages |
| [4.5](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.5/index.html.md) | None | Nothing for most applications |
| [4.6](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.6/index.html.md) | **Required** | Trimmed applications, names in configuration sections |
| [4.7](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.7/index.html.md) | **Required** | `CronExpressionBuilder` without a second |
| [4.8](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.8/index.html.md) | None | History stores that cannot be built, dashboard agents that refuse operations |
| [4.9](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.9/index.html.md) | **Required** | Status codes of the HTTP API behind a dashboard host |
| [4.10](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.10/index.html.md) | With history only | Month names in cron expressions, jobs that report `Failed` |
| [4.11](https://www.quartz-scheduler.net/docs/4.x/upgrade/4.11/index.html.md) (not released yet) | None | Alerts on job timeouts, stores that are not clustered |

"With history only" means that your store calls `UseExecutionHistory()`.

:::caution
Quartz never adds a column to an existing table by itself, not even with `ProvisionSchema()`. A node whose database lacks a required column refuses to start, and its error names the script.
:::

## Next

- [Schema changes in 4.x releases](https://www.quartz-scheduler.net/docs/4.x/upgrade/schema/4x-releases/index.html.md): every script and column
- [Upgrade to Quartz.NET 4](https://www.quartz-scheduler.net/docs/4.x/upgrade/index.html.md): when you come from 3.x
- [Release notes](https://github.com/quartznet/quartznet/releases): the fixes in each patch

# Dashboard pages

> Quartz.NET 4.x, the current version. What each page of the dashboard shows, how to filter lists, and how to act on several triggers at once.


Every page shows one scheduler. Choose it in the header, and the page you are on follows.

| Page | Address | Use it to |
|---|---|---|
| Overview | `/quartz` | See whether anything is wrong. Start, pause and stop the scheduler |
| Jobs | `/quartz/jobs` | Find a job, run it, pause it, see its last run |
| Triggers | `/quartz/triggers` | See every schedule in words, with its next run |
| Calendars | `/quartz/calendars` | See and edit [excluded dates](https://www.quartz-scheduler.net/docs/4.x/dashboard/edit/index.html.md#calendars) |
| Currently Executing | `/quartz/executing` | Watch and [interrupt running jobs](https://www.quartz-scheduler.net/docs/4.x/dashboard/triage/index.html.md#jobs-that-are-running) |
| Execution History | `/quartz/history` | [Look up past runs](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md) and run a failed one again |
| Timeline | `/quartz/timeline` | See [runs on a time axis](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md#timeline) |
| Agenda | `/quartz/agenda` | See [everything that will run](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md#agenda) tonight or this week (4.9 and later) |
| Live Logs | `/quartz/live` | Watch [events as they happen](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md#live-logs) |
| Action Log | `/quartz/actions` | See [who changed what](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md#action-log) |
| Schedulers | `/quartz/schedulers` | See all schedulers the dashboard knows, and which [need attention](#schedulers) |
| Cluster | `/quartz/cluster` | See the nodes of the scheduler |

`/quartz` changes with your [`DashboardPath`](https://www.quartz-scheduler.net/docs/4.x/dashboard/index.html.md#change-the-address). Each job, trigger, calendar and run has a page of its own, which you can link to: `/quartz/jobs/{group}/{name}`.

To find a job or trigger from any page, type at least two characters in the search box in the header (4.9 and later).

- Typing searches the selected scheduler. To search the rest, choose **Search the other schedulers**, the last entry of the list (4.11 and later). It names any that do not answer within 2 seconds.
- Choosing another scheduler's job or trigger selects that scheduler and opens it.
- **Ctrl+K**, or **⌘K** on a Mac, takes you to the search box (4.11 and later). It does this in the dashboard's own layout; on a page in [your application's layout](https://www.quartz-scheduler.net/docs/4.x/dashboard/embed/index.html.md#inside-your-blazor-layout), the key stays yours.

![The Jobs page: jobs by group, with the last run, the last success and the actions of each.](https://www.quartz-scheduler.net/assets/dashboard/jobs-light.webp)

## Actions

| On | You can |
|---|---|
| The scheduler | Start, stand by, pause all, resume all, shut down |
| A job | Trigger now, with changed job data if you like, pause, resume, delete, [add a trigger](https://www.quartz-scheduler.net/docs/4.x/dashboard/edit/index.html.md#add-a-trigger) |
| A trigger | Pause, resume, unschedule, [edit](https://www.quartz-scheduler.net/docs/4.x/dashboard/edit/index.html.md), reset after an error, [backfill](https://www.quartz-scheduler.net/docs/4.x/dashboard/edit/index.html.md#backfill-missed-times) |
| A group | Pause or resume it as a whole. On Jobs, trigger every job in it |
| A running job | Interrupt |
| A past run | Run again |

- A pause can carry a reason. The trigger then shows who paused it, when and why. See [Pause and resume](https://www.quartz-scheduler.net/docs/4.x/triggers/pause/index.html.md).
- A job or trigger you add to a paused group later is paused as well (4.8 and later).
- Buttons you may not use are not shown. Your [role](https://www.quartz-scheduler.net/docs/4.x/operations/security/index.html.md) decides that, and so does read-only mode.
- Deleting a job deletes its triggers. A job without a trigger is deleted too, unless it is durable.

:::caution[Shutdown is final]
A scheduler that was shut down cannot be started again from the dashboard. Its app must restart. Use **Standby** to stop new runs for a while.
:::

## Filter a list

Every filter is part of the address, so you can bookmark or share a filtered list:

```text
/quartz/triggers?jobGroup=reports&jobName=export&state=Paused
```

| Page | Parameter | Matches |
|---|---|---|
| Jobs, Triggers | `group`, `name` | Text it contains, in upper or lower case |
| Triggers | `jobGroup` and `jobName` | One job. Give both |
| Triggers | `state` | `Normal`, `Paused`, `Blocked`, `Error`, `Complete`, `Executing` or `Awaiting` |
| Triggers | `calendar` | The name of a calendar |
| Triggers | `before` | A next run before this time, in ISO 8601 with its offset |

The search box in the header ignores case too. Before 4.11.1, and for a remote scheduler of an older version, case can matter.

The history has [filters of its own](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md#find-runs). You cannot filter by values in job data.

## Act on several triggers

Select triggers with the checkboxes, or a whole group with the one in its heading. Then pause, resume or unschedule them with one press. The pause asks for one reason for all of them.

Triggers the action did not reach stay listed with the reason, such as already paused or gone.

To pause what runs in a given time, use the [Agenda](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md#agenda).

## Times and refresh

Times are in the time zone you pick in the header. A trigger's schedule in words uses the trigger's own time zone.

| Page | Reads again |
|---|---|
| Currently Executing, Execution History | Every second |
| Overview, Cluster | Every five seconds |
| Timeline | As you set it there |
| Schedulers | Every 30 seconds (4.11 and later) |
| All others | When you press **Refresh** |

A hidden browser tab reads nothing. If a refresh fails, the page keeps what it had and says **Stale**.

## Schedulers

The list has one row for each scheduler in the app and each one it reaches elsewhere. Select a scheduler's name to switch to it.

| Column | Shows |
|---|---|
| Target | The name you gave the [other process](https://www.quartz-scheduler.net/docs/4.x/dashboard/remote/index.html.md), [database](https://www.quartz-scheduler.net/docs/4.x/dashboard/database/index.html.md) or [agent](https://www.quartz-scheduler.net/docs/4.x/dashboard/agent/index.html.md), or a dash for this app. Under it, how the scheduler is reached: `this process`, `HTTP`, `agent`, `store` or `cluster` |
| Status | `not created` means that the app registered the scheduler but has not built it yet. `Unknown` means that nothing answered |
| Needs attention | How many jobs [need attention](https://www.quartz-scheduler.net/docs/4.x/dashboard/triage/index.html.md) and how many triggers are overdue, as a link to the scheduler's Overview (4.11 and later) |

A trigger is *overdue* as on the Overview: it waits, more than 5 minutes past its fire time.

- A line over the table says how many schedulers need attention, and how many did not answer (4.11 and later).
- A dash means that the scheduler could not say, did not answer or is not built.
- A scheduler that does not answer within 2 seconds holds up only its own row (4.11 and later).

## Cluster

One row for each node of the scheduler:

- **State**: `Alive`, `Overdue` or `Failed`, from the node's last check-in. See [Check-in and failover](https://www.quartz-scheduler.net/docs/4.x/operations/failover/index.html.md).
- **Version**: the Quartz version of the node (4.9 and later). A banner warns while nodes run different versions. Finish the [rolling update](https://www.quartz-scheduler.net/docs/4.x/operations/rolling-updates/index.html.md).
- **Serves**: the execution groups the node takes. Only the node that answers knows its own, so the others show a dash. See [Route work to nodes](https://www.quartz-scheduler.net/docs/4.x/operations/routing/index.html.md).

Without clustering, the page says so.

## Execution groups

The Overview shows each [execution group](https://www.quartz-scheduler.net/docs/4.x/jobs/execution-groups/index.html.md) with its limit, how many of its jobs run now, and how many more fit.

- With a database store, the numbers cover the whole cluster. In memory, they are this node's.
- If a limit applies to each node but the count is the cluster's, the panel says so.
- When nodes serve different groups, the panel shows whether this one serves the group, and how many of its triggers are more than five minutes late. Overdue triggers in a group that is *not served here* mean that the node for it may be down.

## Next

- [Find out what is wrong](https://www.quartz-scheduler.net/docs/4.x/dashboard/triage/index.html.md)
- [Change triggers and calendars](https://www.quartz-scheduler.net/docs/4.x/dashboard/edit/index.html.md)
- [History, timeline and action log](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md)
- [Secure the dashboard, HTTP API and MCP](https://www.quartz-scheduler.net/docs/4.x/operations/security/index.html.md)

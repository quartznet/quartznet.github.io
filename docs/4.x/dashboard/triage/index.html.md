# Find out what is wrong

> Quartz.NET 4.x, the current version. Use the dashboard to find failing jobs, explain why a trigger does not run, and watch or stop a running job.


Start on the Overview. **Needs attention** lists what is wrong right now, and each entry leads to its cause (4.9 and later). When several applications share the dashboard, start on [Schedulers](https://www.quartz-scheduler.net/docs/4.x/dashboard/pages/index.html.md#schedulers), which says which of them need attention (4.11 and later).

![Needs attention lists an overdue trigger and a job that failed several times in a row.](https://www.quartz-scheduler.net/assets/dashboard/attention-light.webp)

| It shows | Meaning | What to do |
|---|---|---|
| Overdue triggers | They wait, but are more than five minutes late | Open one and read [why it isn't firing](#why-isnt-it-firing) |
| *failing ×3* | The last three runs of the job failed for good, after all retries | Follow the link to the failed runs |
| *trigger in ERROR* | The trigger stopped and will not run again by itself | Fix the cause, then **Reset error state** |
| *no success in 26 h* | The job did not succeed within the time it promises | Look at its runs. See [Jobs that need attention](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md) |

The last two need 4.10. The panel shows the ten most serious jobs and says how many there are in all.

The Overview also counts misfires, paused groups and nodes that are not alive. Check the paused groups when nothing runs: a paused group can be empty and still hold back what you add to it.

## Why isn't it firing? {#why-isnt-it-firing}

Open the trigger. Its page checks everything that can hold a trigger back and puts the findings first (4.9 and later).

![The page of a paused trigger. Two findings name the paused trigger and its paused group, with who paused them, when and why.](https://www.quartz-scheduler.net/assets/dashboard/why-light.webp)

| Check | Holds the trigger back when | Fix |
|---|---|---|
| Scheduler | It is on standby, not started or shut down, or its node has not checked in to the cluster | Start it, or look at the Cluster page |
| Trigger | It is paused, complete or in error | Resume it, or **Reset error state** |
| Trigger group, job group | The group is paused | Resume the group |
| Its job's runs | The job is still running and does not allow a second run | Wait, or **Interrupt** |
| Next fire | It has none, or it is more than five minutes late | [Change its schedule](https://www.quartz-scheduler.net/docs/4.x/dashboard/edit/index.html.md#change-the-schedule), or look at the other checks |
| Execution group | The limit is reached or 0, or this node does not serve the group | Raise the limit, or start a node that serves it |
| Misfires | It missed runs before | Read the reason. See [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md) |
| Retry | A failed run waits for its next attempt | Nothing. It says when |

A question mark means that the dashboard could not find out. For an execution group, it can only speak for the node that answered: another node may serve the group.

If the dashboard finds nothing, go on with [Nothing is firing](https://www.quartz-scheduler.net/docs/4.x/operations/diagnose/index.html.md).

### When a trigger runs next

The trigger's page lists its next ten runs. They leave out what its calendar excludes. A paused trigger lists them too, but does not run until you resume it.

To see the next runs of all triggers together, use the [Agenda](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md#agenda).

## Jobs that are running

Currently Executing has one row for each run, with its node, how long it has been running, and its [progress](https://www.quartz-scheduler.net/docs/4.x/jobs/progress/index.html.md) if the job reports it. With a database store, it covers the whole cluster.

### Stop a run

**Interrupt** asks one run to stop. Other runs of the same job go on.

- The job stops when it reacts to its `CancellationToken`. A job that ignores the token keeps running. See [Stop a running job](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md).
- If another node runs the job, that node acts at its next check-in. The row says *Interrupt requested* until then. This needs Quartz 4.6 or later on every node.
- A run whose node has died stays listed until another node takes it over. See [Check-in and failover](https://www.quartz-scheduler.net/docs/4.x/operations/failover/index.html.md).

### Follow its log

**Show log** shows the log lines of a run while it happens (4.9 and later). It works when:

- the scheduler [keeps log lines](https://www.quartz-scheduler.net/docs/4.x/jobs/progress/index.html.md), with `UseExecutionLogCapture()`, and
- the dashboard can reach the node that runs the job: in this app, over HTTP or through an agent. It cannot when it is only [attached to the database](https://www.quartz-scheduler.net/docs/4.x/dashboard/database/index.html.md).

Everyone who may view the scheduler can read these lines.

When the run ends, its log is on the page of the run, if the scheduler keeps a history. Lines are dropped when a job writes faster than the dashboard reads. Raise `ExecutionLogCaptureOptions.MaxLines` if you see that.

## Health of one job

A job's page starts with its health: whether it is healthy, why not, its last run, and its last success and failure. A chart of its runs is below. Choose a column to see its runs in History, where **Any time** goes back to all of them (4.11 and later).

The Jobs list shows *failing ×N* and the last run of every job, so you can scan all of them.

These columns come from the execution history, which is in memory by default and covers one node. [Keep it in the database](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) to see the whole cluster and what happened before a restart.

## Next

- [Nothing is firing](https://www.quartz-scheduler.net/docs/4.x/operations/diagnose/index.html.md): checks outside the dashboard
- [Jobs that need attention](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md): alerts for the same conditions
- [History, timeline and action log](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md)

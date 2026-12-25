# Jobs, triggers and the scheduler

> Quartz.NET 4.x, the current version. The four parts of Quartz.NET, and what happens when a job runs.


A **job** is your code. A **trigger** says when it runs. The **scheduler** brings them together, and a **job store** remembers them.

```mermaid
flowchart LR
  accTitle: Two triggers fire one job
  T1[Trigger<br/>weekdays at 7:00] --> J[Job<br/>send-digest]
  T2[Trigger<br/>once, now] --> J
  J --> C[SendDigest.Execute]
  S[Scheduler] -.fires.-> T1
  S -.fires.-> T2
  S <--> D[(Job store)]
```

| Part | In code | What it holds |
|---|---|---|
| Job | A class with `IJob` or `IJob<TInput>`, or a lambda | The work |
| Job detail | `IJobDetail` | The job's name, its class and its settings |
| Trigger | `ITrigger` | A schedule, a time zone, a priority, and what to do about a missed run |
| Scheduler | `IScheduler` | Adds, changes, pauses, lists and runs jobs |
| Job store | `UseInMemoryStore`, `UsePersistentStore` | Jobs and triggers, in memory or in a database |

## Jobs and triggers are separate

- One job can have many triggers. The digest above runs every weekday, and once when someone asks for it.
- A trigger belongs to exactly one job.
- You can replace a trigger without touching its job.
- A job without a trigger is deleted, unless it is **durable**. A durable job waits for its next trigger.

## Names and groups

A job and a trigger each have a key: a name and a group. The name is unique within the group. Without a group, the key is in `DEFAULT`.

Name everything you schedule. A database store keeps jobs between starts, and the name is how Quartz recognizes them again. Groups let you list, pause or limit many jobs with one call.

## What happens when a trigger fires

1. The scheduler finds the triggers that are due and hands each one to a worker. Ten jobs run at once by default.
2. Quartz creates a new job object in a new dependency injection scope.
3. It calls `Execute` with the context of this run and a `CancellationToken`.
4. When `Execute` returns, the run is complete. When it throws, the run has failed, and a [retry policy](https://www.quartz-scheduler.net/docs/4.x/jobs/retries/index.html.md) can run it again.
5. The trigger moves to its next time, or is deleted when there is none.

Two runs of the same job can overlap. [Overlap policies](https://www.quartz-scheduler.net/docs/4.x/triggers/overlap/index.html.md) prevent that. When the scheduler was down or too busy at the planned time, the run is a [misfire](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md), and the trigger says what happens.

## Next

- [Write a job](https://www.quartz-scheduler.net/docs/4.x/jobs/index.html.md)
- [Run a job on a schedule: three ways](https://www.quartz-scheduler.net/docs/4.x/jobs/recurring/index.html.md)
- [Triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/index.html.md)
- [Choose a job store](https://www.quartz-scheduler.net/docs/4.x/stores/index.html.md)

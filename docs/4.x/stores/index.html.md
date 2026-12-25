# Choose a job store

> Quartz.NET 4.x, the current version. Keep jobs and triggers in memory or in a database.


Use a database in production. Memory is enough when your code declares every schedule and a missed run does not matter.

| | In memory | In a database |
|---|---|---|
| Set up with | Nothing, it is the default | [`UsePersistentStore`](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md) |
| After a restart | Only what your code declares | Everything |
| A run planned at run time, such as a reminder | Lost on restart | Kept |
| A run missed while the app was down | Not noticed | Handled as a [misfire](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md) |
| A run cut off by a crash | Lost | Can be [recovered](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md#recovery) |
| Several servers | Each one runs every job | They share the work, with [clustering](https://www.quartz-scheduler.net/docs/4.x/operations/clustering/index.html.md) |
| Execution history | Lost on restart | Kept, with [`UseExecutionHistory`](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) |
| Speed | Fastest | Each run costs a few database round trips |

Your job code is the same with both, so you can start in memory and change the store later.

## Use a database

[Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md) has the steps. SQL Server, PostgreSQL, MySQL, Oracle, SQLite and Firebird work out of the box, and [another database](https://www.quartz-scheduler.net/docs/4.x/extend/database/index.html.md) can be added.

To try it without a server, use SQLite. It is one file, and Quartz can create the tables in it. It cannot be shared by a cluster, and it writes one change at a time, so a busy scheduler needs another database.

## Use memory

A scheduler without a store setting uses memory. Call `UseInMemoryStore` only to change an option:

```csharp
builder.AddQuartz(q => q.UseInMemoryStore(options =>
    options.MisfireThreshold = TimeSpan.FromSeconds(30)));
```

| Option | Default | Meaning |
|---|---|---|
| `MisfireThreshold` | 5 seconds | How late a run may start before it counts as a misfire. A database store waits one minute |
| `MaxConsecutiveFireFailures` | 5 | After this many failures to fire in a row, the trigger goes to the `Error` state. `0` turns it off |

## Use something else

[Write a job store](https://www.quartz-scheduler.net/docs/4.x/extend/job-store/index.html.md) shows how to keep jobs elsewhere, or to wrap a store with logging or metrics.

:::caution
Never call a job store, or change its tables, from your own code. Use `IScheduler`.
:::

## Next

- [Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md)
- [Job data serialization](https://www.quartz-scheduler.net/docs/4.x/stores/serialization/index.html.md)
- [What a restart changes](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md)

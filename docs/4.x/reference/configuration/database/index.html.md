# Database store options

> Quartz.NET 4.x, the current version. Options of the database store, its connection and its cluster, with defaults and allowed values.


Most apps set a connection string and leave the rest. [Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md) shows that. This page is for looking up a single option.

```csharp
builder.AddQuartz(q => q.UsePersistentStore(store =>
{
    store.UseSqlServer(connectionString);

    store.ConfigureStore(options =>
    {
        options.StoreJobDataAsStrings = true;
        options.CommandTimeout = TimeSpan.FromSeconds(20);
    });

    store.UseClustering(cluster =>
        cluster.CheckinMisfireThreshold = TimeSpan.FromSeconds(20));
}));
```

In `appsettings.json`, the same options are:

```json title="appsettings.json"
{
  "Quartz": {
    "JobStore": {
      "StoreJobDataAsStrings": true,
      "CommandTimeout": "00:00:20",
      "Clustering": {
        "Enabled": true,
        "CheckinMisfireThreshold": "00:00:20"
      }
    }
  }
}
```

The file cannot choose the store: call `UsePersistentStore` in code as well.

## Store

[`AdoJobStoreOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.adojobstoreoptions/), section `Quartz:JobStore`.

| Option | Default | Meaning |
|---|---|---|
| `TablePrefix` | `QRTZ_` | Start of each table name. May include a schema, such as `jobs.QRTZ_` |
| `SchemaProvisioning` | `Validate` | Check the [tables](https://www.quartz-scheduler.net/docs/4.x/stores/schema/index.html.md) at the start. `CreateIfMissing` creates them, `None` does nothing |
| `StoreJobDataAsStrings` | `false` | Job data holds only strings, stored as names and values |
| `ExecutionHistory` (4.2 and later) | `false` | Keep the [history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md) in this database. Set by `UseExecutionHistory()` |
| `DataSource` | Set for you | Name of the connection to use |

### Misfires and failures

| Option | Default | Meaning |
|---|---|---|
| `MisfireThreshold` | 1 min | How late a run may start before it counts as [misfired](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md). At least 1 ms |
| `MisfireHandlerFrequency` | As above | How often to look for misfired triggers |
| `MaxMisfiresToHandleAtATime` | `20` | Triggers handled in one transaction. At least 1 |
| `MaxConsecutiveFireFailures` (4.4 and later) | `5` | After so many failures in a row to fire a trigger, for example because its calendar throws, it goes to `ERROR`. Database outages and short errors do not count. `0` never gives up |
| `RecoverFiringsCancelledByShutdown` (4.4 and later) | `false` | Run a job again that a shutdown canceled, if it asks for recovery |

### Database errors

| Option | Default | Meaning |
|---|---|---|
| `CommandTimeout` | The driver's | Limit for one command, rounded up to whole seconds |
| `MaxTransientRetries` | `3` | Retries after a deadlock or a similar short error |
| `TransientRetryInterval` | 1 s | Wait between those retries |
| `DbRetryInterval` | 15 s | Wait before trying again when the database is away |
| `RetryableActionErrorLogThreshold` | `4` | Log an error at every so many failed tries. At least 1 |
| `IsTransient` | Built in | Your own test for a short error. Only in code |

### Locks and transactions

The defaults are right for nearly every app. Read [Locking](https://www.quartz-scheduler.net/docs/4.x/operations/locking/index.html.md) before you change one.

| Option | Default | Meaning |
|---|---|---|
| `LockFreeFiringRounds` (4.6 and later) | `true` | Take triggers without the cluster lock |
| `UseDbLocks` | `false` | Lock in the database rather than in the process. Clustering turns it on, and so does `UseClusterObserver()` (4.11 and later) |
| `LockOnInsert` | `true` | Take the lock to add a job or trigger |
| `AcquireTriggersWithinLock` | `false` | Take the lock to pick triggers |
| `DoubleCheckLockMisfireHandler` | `true` | Look for misfires before taking the lock |
| `LockWaitWarningThreshold` (4.1 and later) | 30 s | Log warning `3716` after waiting this long for a lock. `null` turns it off |
| `SelectWithLockSql` | The dialect's | Your own SQL for the lock |
| `TransactionIsolationLevel` | `ReadCommitted` | `Serializable` on SQLite. Any other level brings the lock back to every round |
| `AcceptEnlistedTransactions` | `false` | [Schedule in your own transaction](https://www.quartz-scheduler.net/docs/4.x/stores/transactions/index.html.md) |
| `EnlistmentSource` (4.8 and later) | None | Where that transaction comes from. Only in code |
| `OpenConnection` | `false` | Open the connection for you. Only for the store with ambient transactions |
| `UseBackgroundThreads` | `false` | The store's own threads do not keep the process alive |

On SQL Server, rounds go without the lock only in a cluster of two or more live nodes, all on 4.7 or later, and with the database setting `READ_COMMITTED_SNAPSHOT` on.

## Cluster

[`ClusteringOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.clusteringoptions/), section `Quartz:JobStore:Clustering`. See [Clustering](https://www.quartz-scheduler.net/docs/4.x/operations/clustering/index.html.md).

| Option | Default | Meaning |
|---|---|---|
| `Enabled` | `false` | Set by `UseClustering()` |
| `CheckinInterval` | 7.5 s | How often a node reports that it is alive |
| `CheckinMisfireThreshold` | 7.5 s | How much later than that a node may report before others take over its jobs |

- Use the same values on every node.
- `"Enabled": false` in the file together with `UseClustering()` in code stops the start. Remove the call to turn clustering off.

`ClusterObserver` (4.9.2 and later, default `false`) belongs to the section `JobStore`: this process [only schedules](https://www.quartz-scheduler.net/docs/4.x/configuration/schedule-only/index.html.md) and never runs jobs. Call `UseClusterObserver()` to set it.

## Connection

[`DataSourceOptions`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.datasourceoptions/), section `Quartz:DataSource:<name>`. The name is that of the scheduler, or `quartz` for a scheduler without a name. To choose another, call `store.UseDataSource("name")` before `UseSqlServer` and the like.

| Option | Default | Meaning |
|---|---|---|
| `Provider` | Set by `UseSqlServer` and the like | Name of the driver |
| `ConnectionString` | None | Wins over the next one |
| `ConnectionStringName` | None | An entry of `ConnectionStrings` |
| `UseRegisteredDataSource` | `false` | Take the [`DbDataSource`](https://www.quartz-scheduler.net/docs/4.x/stores/drivers/index.html.md#use-a-registered-dbdatasource) from the service container. Wins over both connection strings |
| `DataSourceServiceKey` | None | The key of that `DbDataSource`. Only in code |
| `DataSourceFactory` | None | A function that returns it. Only in code |

Names for `Provider`:

| Database | Name |
|---|---|
| SQL Server | `SqlServer` |
| PostgreSQL | `Npgsql` |
| MySQL, MariaDB | `MySqlConnector`, `MySql` |
| Oracle | `OracleODPManaged` |
| SQLite | `SQLite-Microsoft`, `SQLite` |
| Firebird | `Firebird` |

[Database drivers and connections](https://www.quartz-scheduler.net/docs/4.x/stores/drivers/index.html.md) says which package each needs, and how to use another one.

## Next

- [Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md)
- [Clustering](https://www.quartz-scheduler.net/docs/4.x/operations/clustering/index.html.md)
- [Database timeouts](https://www.quartz-scheduler.net/docs/4.x/operations/timeouts/index.html.md)
- [All other options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/index.html.md)

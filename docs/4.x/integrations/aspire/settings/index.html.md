# Aspire client settings

> Quartz.NET 4.x, the current version. Every setting of AddQuartzPersistentStore, and how it finds your database.


You need this page when `AddQuartzPersistentStore` guesses wrong, or when an app has several databases. Change settings in code:

```csharp
builder.AddQuartzPersistentStore("quartz", settings =>
{
    settings.Provider = DataSourceOptions.Providers.Npgsql;
    settings.Clustered = true;
});
```

Or in configuration:

```json title="appsettings.json"
{
  "Aspire": {
    "Quartz": {
      "Provider": "Npgsql",
      "Clustered": true
    }
  }
}
```

## Settings

[`QuartzAspireSettings`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.quartzaspiresettings/) has only what concerns the connection. For everything else, use the normal [store options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/database/index.html.md).

| Setting | Default | Meaning |
|---|---|---|
| `ConnectionString` | `ConnectionStrings:<name>` | The connection string |
| `Provider` | [Found by itself](#provider) | The database driver |
| `SchedulerName` | All schedulers | The [scheduler](#several) that uses this database |
| `TablePrefix` | As in the store options | Start of each table name |
| `SchemaProvisioning` | [By environment](#schema) | Create the tables, check them, or neither |
| `Clustered` | `false` | Share the work with other servers. Also gives each its own id |
| `DisableHealthChecks` | `false` | No health check |
| `DisableTracing` | `false` | No traces |
| `DisableMetrics` | `false` | No metrics |

`Clustered = false` does not turn off clustering that you set elsewhere. An instance id that you set yourself is kept.

These places are read in this order, and a later one wins:

1. `Aspire:Quartz`, for all databases
2. `Aspire:Quartz:<name>`, for one database
3. `ConnectionStrings:<name>`, for the connection string
4. Your code

## Which driver it chooses {#provider}

Without `Provider`, the connection string decides:

| `Provider` | Chosen when the connection string has |
|---|---|
| `Npgsql` | `Host` and `Database`, but no `Uid` |
| `SqlServer` | A server, and a database or integrated security, but no `Port` or `Host` |
| `MySqlConnector` | A server, `Port` and a user, but no `Host` |
| `SQLite-Microsoft` | A `Data Source` that is `:memory:` or ends in `.db`, `.db3`, `.sqlite` or `.sqlite3`. Or `Mode=Memory` |
| `OracleODPManaged` | A `Data Source` with a TNS descriptor or `host:port/service` |

A server is `Server`, `Data Source`, `Address`, `Addr` or `Network Address`.

:::caution[No guess when in doubt]
If none or several match, the call throws a `SchedulerConfigException` that asks for `Provider`.
:::

Set `Provider` yourself for:

- MySQL with `Host=` instead of `Server=`
- Oracle with only an alias, such as `Data Source=orcl`
- Firebird, `MySql.Data` and `System.Data.SQLite`. The names are in `DataSourceOptions.Providers`

Any other name counts as [a driver that Quartz does not know](https://www.quartz-scheduler.net/docs/4.x/stores/drivers/index.html.md), and needs a `DbMetadata`.

## Where connections come from {#connections}

The first match is used:

1. SQL Server: always the connection string
2. A `DbDataSource` registered under the name of the connection, as `AddKeyedNpgsqlDataSource("quartz")` does
3. A `DbDataSource` without a name, as from `AddNpgsqlDataSource("quartz")`
4. The connection string

**Register the data source first.** The call sees only what is there already. The order of `AddQuartz` does not matter.

A data source is better than a connection string, because its settings, such as logging or token authentication, also apply to Quartz.

## Tables {#schema}

| `SchemaProvisioning` | What happens |
|---|---|
| Not set | In `Development`, missing tables are created. Anywhere else, the store options decide, and they only check |
| `CreateIfMissing` | Always creates missing tables |
| `Validate` | Always only checks |
| `None` | Does not even check |

A value in the store options wins over the default for `Development`, except `Validate`. That is the default there, so it cannot be told apart from no value. To only check during development, set `Validate` here.

## Several databases {#several}

One scheduler uses one database. For two databases, use two schedulers, and name the one that each belongs to:

```csharp
builder.AddQuartz("orders");
builder.AddQuartz("billing");

builder.AddQuartzPersistentStore("orders-db", settings => settings.SchedulerName = "orders");
builder.AddQuartzPersistentStore("billing-db", settings => settings.SchedulerName = "billing");
```

The same in configuration:

```json title="appsettings.json"
{
  "Aspire": {
    "Quartz": {
      "Clustered": true,
      "orders-db": { "SchedulerName": "orders" },
      "billing-db": {
        "SchedulerName": "billing",
        "TablePrefix": "BILLING_QRTZ_"
      }
    }
  }
}
```

Both are clustered here, and only `billing` has its own prefix.

## Without the package {#by-hand}

`Quartz.Aspire` only saves you typing. Use the core package if you want to decide everything, or if you publish with trimming, for which the call is not safe:

| Instead of | Write |
|---|---|
| The data source | [`UseRegisteredDataSource` or `DataSourceServiceKey`](https://www.quartz-scheduler.net/docs/4.x/stores/drivers/index.html.md) |
| The connection string | [`ConnectionStringName`](https://www.quartz-scheduler.net/docs/4.x/stores/drivers/index.html.md) |
| Health check | [`AddHealthChecks().AddQuartz()`](https://www.quartz-scheduler.net/docs/4.x/operations/health/index.html.md) |
| Metrics and traces | [`AddSource` and `AddMeter`](https://www.quartz-scheduler.net/docs/4.x/operations/telemetry/index.html.md) with `"Quartz"` |

## Next

- [Aspire](https://www.quartz-scheduler.net/docs/4.x/integrations/aspire/index.html.md)
- [Database store options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/database/index.html.md)
- [Several schedulers in one process](https://www.quartz-scheduler.net/docs/4.x/configuration/several-schedulers/index.html.md)

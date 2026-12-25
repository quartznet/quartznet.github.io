# Database drivers and connections

> Quartz.NET 4.x, the current version. Choose a driver and say where the store gets its connections.


A `Use…` method chooses both the SQL dialect and the driver. Add the driver's package to your app yourself.

| Method | Database | Package |
|---|---|---|
| `UseSqlServer` | SQL Server, Azure SQL | `Microsoft.Data.SqlClient` |
| `UsePostgres` | PostgreSQL | `Npgsql` |
| `UseMySqlConnector` | MySQL | `MySqlConnector` |
| `UseMySql` | MySQL, Oracle's driver | `MySql.Data` |
| `UseOracle` | Oracle | `Oracle.ManagedDataAccess.Core` |
| `UseFirebird` | Firebird | `FirebirdSql.Data.FirebirdClient` |
| `UseSqlite` | SQLite | `Microsoft.Data.Sqlite` |
| `UseSystemDataSqlite` | SQLite, older driver | `System.Data.SQLite.Core` |
| `UseGenericDatabase` | Any other | The one you describe |

If the package is missing, the scheduler fails to start:

```text
System.ArgumentException: Provider 'Npgsql' needs the Npgsql package: dotnet add package Npgsql.
```

## Use a connection string from configuration

```csharp
store.UseSqlServer(db => db.ConnectionStringName = "Scheduler");
```

The name is looked up in `ConnectionStrings`. If you also set `ConnectionString`, that one wins.

## Use a registered DbDataSource

When your app already registers a `DbDataSource`, for example with `AddNpgsqlDataSource`, let the store use it. Its pool, logging and credentials then apply to Quartz as well.

```csharp
store.UsePostgres(db => db.UseRegisteredDataSource = true);
```

With several data sources in the container, name the key of the right one:

```csharp
store.UsePostgres(db => db.DataSourceServiceKey = "scheduler");
```

`DataSourceFactory` takes a function that returns a `DbDataSource`, and wins over both.

## Trimmed and native AOT apps

The methods above find the driver by the name of its types, which trimming removes. Pass the driver's factory instead:

```csharp
store.UseSqlite(SqliteFactory.Instance, connectionString);
```

Every method has this overload. A registered `DbDataSource` works too.

:::caution[Oracle needs more than the factory]
Use the overload of `UseOracle` that also takes `configureCommand`, `configureBinaryParameter` and `configureLargeTextParameter`. Set `BindByName = true`, `OracleDbType.Blob` and `OracleDbType.Clob` in them. Without the first, the store reads the wrong columns.
:::

[Publish trimmed or native AOT](https://www.quartz-scheduler.net/docs/4.x/configuration/native-aot/index.html.md) covers the rest of the app.

## Use another driver

Describe a driver that Quartz does not know:

```csharp
store.UseGenericDatabase(acmeFactory, connectionString, new DbMetadata
{
    ProductName = "Acme Database",
    ParameterNamePrefix = "@",
    UseParameterNamePrefixInParameterCollection = true,
    BindByName = true,
});
```

`UseGenericDatabase` writes portable SQL that cannot limit a result, so it reads every candidate trigger. `ProvisionSchema()` does not work with it: adapt one of the [table scripts](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md#2-create-the-tables). With many triggers, [write a delegate for your database](https://www.quartz-scheduler.net/docs/4.x/extend/database/index.html.md).

## Create the connections yourself

For anything a `DbDataSource` cannot do, implement `IDbProvider`:

```csharp
builder.AddQuartz(q => q.UsePersistentStore(store =>
{
    store.UseSqlServer(connectionString);               // the SQL dialect
    store.UseConnectionProvider<RotatingDbProvider>();  // the connections
}));
```

It replaces the connections of the `Use…` method, whichever you call first.

## PostgreSQL: save a round trip

Npgsql sends `DISCARD ALL` each time a connection returns to the pool. PostgreSQL counts it as a transaction, so you see about twice as many as Quartz opens. Turn it off in the connection string:

```text
Host=db;Database=quartz;Username=quartz;No Reset On Close=true
```

Do this only when nothing but Quartz uses the connection string. Settings that other code makes on a connection would stay on it.

## Next

- [Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md)
- [Size the pools](https://www.quartz-scheduler.net/docs/4.x/operations/sizing/index.html.md)
- [Database timeouts and retries](https://www.quartz-scheduler.net/docs/4.x/operations/timeouts/index.html.md)
- [Database store options](https://www.quartz-scheduler.net/docs/4.x/reference/configuration/database/index.html.md)

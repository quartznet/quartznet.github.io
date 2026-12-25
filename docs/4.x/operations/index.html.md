# Before you go live

> Quartz.NET 4.x, the current version. A checklist for the settings, schema, alerts and rehearsals of a production scheduler.


Go through the list once before the first deployment. Each link explains the setting. Skip what does not apply: an in-memory scheduler has no schema, and a worker without a web server has no endpoints to secure.

## Configuration

- [ ] **`InstanceName` is set, and is the same on every node.** Two names in one database are two schedulers, and each runs every job of its own. [Clustering](https://www.quartz-scheduler.net/docs/4.x/operations/clustering/index.html.md)
- [ ] **Clustering is on for every node that shares the database**, and each node has its own id. [Node ids in containers](https://www.quartz-scheduler.net/docs/4.x/operations/node-ids/index.html.md)
- [ ] **Clocks are synchronized** on all nodes. [Check-in and failover](https://www.quartz-scheduler.net/docs/4.x/operations/failover/index.html.md)
- [ ] **Every job and trigger has a name you chose.** A generated name adds a new row to the database at each start. [What a restart changes](https://www.quartz-scheduler.net/docs/4.x/configuration/restarts/index.html.md)
- [ ] **`StoreJobDataAsStrings` is on**, from the first deployment. [Job data serialization](https://www.quartz-scheduler.net/docs/4.x/stores/serialization/index.html.md)
- [ ] **`MaxConcurrency` is a number you chose.** The default is 10. [Size the pools](https://www.quartz-scheduler.net/docs/4.x/operations/sizing/index.html.md)
- [ ] **The connection pool is larger than `MaxConcurrency` plus three.** [Size the pools](https://www.quartz-scheduler.net/docs/4.x/operations/sizing/index.html.md#size-the-connection-pool)
- [ ] **`CommandTimeout` is set.** Otherwise the driver decides, usually 30 seconds. [Database timeouts and retries](https://www.quartz-scheduler.net/docs/4.x/operations/timeouts/index.html.md)
- [ ] **`WaitForJobsToComplete` is on**, and the shutdown timeouts of the host and the platform are longer than your longest job. [Shutdown](https://www.quartz-scheduler.net/docs/4.x/operations/shutdown/index.html.md)
- [ ] **Cron triggers name their time zone.** A container often runs in UTC. [Time zones and daylight saving](https://www.quartz-scheduler.net/docs/4.x/triggers/time-zones/index.html.md)
- [ ] **Each important trigger has a misfire instruction you chose.** [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md)

## Jobs

- [ ] **A job can run twice without harm.** A failover, a retry or a person can repeat a run. [Recovery and duplicate runs](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md#key)
- [ ] **Jobs that must not be lost request recovery.** It is off by default. [Recovery and duplicate runs](https://www.quartz-scheduler.net/docs/4.x/jobs/idempotency/index.html.md#recovery)
- [ ] **Jobs pass on their `CancellationToken`**, so that a timeout, an interrupt or a shutdown can stop them. [Stop a running job](https://www.quartz-scheduler.net/docs/4.x/jobs/stop/index.html.md)
- [ ] **Job data holds no secrets.** It is readable in the database, the dashboard and the HTTP API. [Job data](https://www.quartz-scheduler.net/docs/4.x/jobs/data/index.html.md#what-to-keep-out)

## Schema

- [ ] **Your deployment applies the schema**, and `SchemaProvisioning` stays at `Validate`. [Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md)
- [ ] **The drop switch in the table script is `0`.** It defaults to dropping existing Quartz tables. [Set up a database store](https://www.quartz-scheduler.net/docs/4.x/stores/database/index.html.md)
- [ ] **On SQL Server, `READ_COMMITTED_SNAPSHOT` is on** if you run a cluster. [Lock-free firing](https://www.quartz-scheduler.net/docs/4.x/operations/locking/index.html.md#sql-server)
- [ ] **When you come from 3.x**, you have checked your cron expressions and run the 4.0 migration. [Upgrade to Quartz.NET 4](https://www.quartz-scheduler.net/docs/4.x/upgrade/index.html.md)

## Monitoring

- [ ] **The health check is registered** and tells a standby node from a broken one. [Health checks and probes](https://www.quartz-scheduler.net/docs/4.x/operations/health/index.html.md)
- [ ] **There is an alert on a job you expect to see.** A scheduler with nothing to run is healthy. [Jobs that need attention](https://www.quartz-scheduler.net/docs/4.x/operations/job-health/index.html.md)
- [ ] **There are alerts on** `quartz.trigger.misfire` and `quartz.cluster.recovery.trigger`. Both normally stay flat. [Traces, metrics and logs](https://www.quartz-scheduler.net/docs/4.x/operations/telemetry/index.html.md)
- [ ] **There is an alert on event 3716**, a long wait for a database lock. [Database timeouts and retries](https://www.quartz-scheduler.net/docs/4.x/operations/timeouts/index.html.md)
- [ ] **Execution history is on**, with a retention you chose. [Execution history](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md)
- [ ] **Log alerts use event ids**, not message texts. [Log events](https://www.quartz-scheduler.net/docs/4.x/reference/log-events/index.html.md)

## Security

- [ ] **The dashboard, the HTTP API and MCP require authorization**, or are read-only. They can start, stop and delete. [Secure the dashboard, HTTP API and MCP](https://www.quartz-scheduler.net/docs/4.x/operations/security/index.html.md)
- [ ] **Users cannot choose a job type.** Some ready-made jobs run any command. [Secure the dashboard, HTTP API and MCP](https://www.quartz-scheduler.net/docs/4.x/operations/security/index.html.md)

## Rehearsal

- [ ] **Tests check the fire times** of important schedules, including a daylight saving change. [Test jobs and schedules](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md)
- [ ] **You have killed a node in the middle of a job**, seen another take over, and checked the result. [Check-in and failover](https://www.quartz-scheduler.net/docs/4.x/operations/failover/index.html.md)
- [ ] **You have cut a node's network while it worked.** Unlike a kill, this can leave a database lock behind. [A lock held by a dead connection](https://www.quartz-scheduler.net/docs/4.x/operations/stale-locks/index.html.md)
- [ ] **You have restored a backup** to a copy. [Backup and restore](https://www.quartz-scheduler.net/docs/4.x/operations/backup/index.html.md)

## Next

- [Clustering](https://www.quartz-scheduler.net/docs/4.x/operations/clustering/index.html.md)
- [Rolling updates](https://www.quartz-scheduler.net/docs/4.x/operations/rolling-updates/index.html.md)
- [Nothing is firing](https://www.quartz-scheduler.net/docs/4.x/operations/diagnose/index.html.md)

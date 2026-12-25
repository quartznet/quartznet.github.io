# Time zones and daylight saving

> Quartz.NET 4.x, the current version. Say which zone a schedule is in, and know what happens when the clocks change.


Set the time zone once for the scheduler. Every trigger that names no other uses it (4.7 and later):

```csharp title="Program.cs"
builder.AddQuartz(q =>
{
    q.UseDefaultTimeZone(TimeZones.FindById("Europe/Helsinki"));

    q.ScheduleJob<SendDigest>(trigger => trigger
        .WithIdentity("send-digest")
        .WithCronSchedule("0 0 7 * * ?")); // 7:00 in Helsinki
});
```

:::caution[Do not rely on the machine]
Without a zone, a trigger uses the zone of the machine. That is often your own zone on a laptop and UTC in a container, so the same job runs at another time in production.
:::

In configuration, the same option is `DefaultTimeZone`:

```json title="appsettings.json"
{
  "Quartz": {
    "Scheduler": { "DefaultTimeZone": "Europe/Helsinki" }
  }
}
```

## Name a zone on one trigger

```csharp
builder.AddQuartz(q => q.ScheduleJob<SendDigest>(trigger => trigger
    .WithIdentity("send-digest-new-york")
    .WithCronSchedule("0 0 7 * * ?", schedule => schedule
        .InTimeZone(TimeZones.FindById("America/New_York")))));
```

`[CronTrigger]` takes it as `TimeZone = "America/New_York"`. Calendar-interval, daily and recurrence triggers have `InTimeZone` too. A simple trigger has no zone, because it only counts an interval.

- The zone is stored with the trigger. If you change the default, triggers that are already in the database keep the old zone until they are scheduled again.
- In a cluster, set the same default on every node.
- A [calendar](https://www.quartz-scheduler.net/docs/4.x/triggers/calendars/index.html.md) has a zone of its own.
- A trigger scheduled over the [HTTP API](https://www.quartz-scheduler.net/docs/4.x/http-api/jobs-and-triggers/index.html.md) keeps the zone of the client, not the default of the server.

## Which ids work

`TimeZones.FindById` takes IANA ids (`Europe/Helsinki`) and Windows ids (`FLE Standard Time`). Prefer IANA ids. An id the system does not know throws `TimeZoneNotFoundException`, and an unknown default stops the scheduler from starting.

.NET translates between the two forms on Windows, Linux and macOS. It cannot where the ICU data is missing, as in some small container images. Add the `Quartz.Plugins.TimeZoneConverter` package there:

```csharp
builder.AddQuartz(q => q.UseTimeZoneConverter());
```

It applies to the whole process. For ids of your own, register a function with [`AddResolver`](https://www.quartz-scheduler.net/docs/4.x/api/quartz.timezones/) before you schedule anything.

## When the clocks change

Two nights a year are different. In spring an hour is missing, for example 2:00 to 3:00. In autumn an hour happens twice.

**A cron trigger never misses a run because of it.** What it does depends on the expression:

| | Spring: the hour is missing | Autumn: the hour is repeated |
|---|---|---|
| A set time, `0 30 2 * * ?` | Runs once, at 3:00 | Runs once, the first time |
| An interval, `0 0/30 * * * ?` | Goes on, with a run at 3:00 | Goes on through both hours |

- An expression is an interval when its second, minute or hour field has `*`, `/` or `-`.
- An hourly expression such as `0 30 * * * ?` runs at 3:00 for the missing 2:30, and again at 3:30.

If a job must not run in those hours at all, give it a time outside them, or a zone without daylight saving, such as `Etc/UTC`.

### What each kind of trigger does

| Trigger | After a change |
|---|---|
| [Cron](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md) | Keeps the time of day |
| [Daily](https://www.quartz-scheduler.net/docs/4.x/triggers/intervals/index.html.md#an-interval-inside-a-daily-window) | Keeps the window. That day has an hour more or less in it |
| [Recurrence](https://www.quartz-scheduler.net/docs/4.x/triggers/recurrence/index.html.md) | Keeps the time of day. A missing 2:30 runs at 3:30, and a repeated hour runs once |
| [Calendar interval](https://www.quartz-scheduler.net/docs/4.x/triggers/intervals/index.html.md) | Moves by an hour, unless you set `PreserveHourOfDayAcrossDaylightSavings` |
| [Simple](https://www.quartz-scheduler.net/docs/4.x/triggers/simple/index.html.md) | Moves by an hour. The interval stays the same |

A job every 24 hours is therefore not a job every day at 3:00. Use cron for the second.

## When the machine's clock changes

Quartz uses the system clock, which time synchronization and virtual machines can move.

- **Forward**: runs that were passed over are [misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md).
- **Back**: a trigger waits until the clock reaches its next fire time again.

The scheduler continues by itself in both cases. In a cluster, the clocks of all nodes must agree. See [Check-in and failover](https://www.quartz-scheduler.net/docs/4.x/operations/failover/index.html.md).

## Test a change of the clocks

Give the scheduler or the trigger a fake `TimeProvider`, and never change the clock of the machine. [Test jobs and schedules](https://www.quartz-scheduler.net/docs/4.x/jobs/testing/index.html.md) shows how.

## Next

- [Cron triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/cron/index.html.md)
- [Control the clock](https://www.quartz-scheduler.net/docs/4.x/configuration/time-provider/index.html.md)
- [Misfires](https://www.quartz-scheduler.net/docs/4.x/triggers/misfires/index.html.md)

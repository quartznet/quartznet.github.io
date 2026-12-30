# Exclude dates with calendars

> Quartz.NET 4.x, the current version. Skip holidays, weekends or hours of the day without changing the schedule of a trigger.


Register a calendar under a name, and name it on each trigger that must respect it. This digest is not sent on the two holidays:

```csharp
builder.AddQuartz(q =>
{
    q.AddCalendar<HolidayCalendar>(
        "holidays",
        AddCalendarOptions.ReplacingAndUpdatingTriggers,
        calendar =>
        {
            calendar.TimeZone = TimeZones.FindById("Europe/Helsinki");
            calendar.AddExcludedDay(new DateOnly(2027, 1, 1));
            calendar.AddExcludedDay(new DateOnly(2027, 1, 6));
        });

    q.ScheduleJob<SendDigest>(trigger => trigger
        .WithIdentity("send-digest")
        .WithCronSchedule("0 0 7 ? * MON-FRI", schedule => schedule
            .InTimeZone(TimeZones.FindById("Europe/Helsinki")))
        .WithCalendarName("holidays"));
});
```

A run on an excluded date is skipped. It is not a misfire and does not run later.

Set `TimeZone` on the calendar. A calendar without one uses the zone of the machine, also when the trigger or the scheduler has another.

## Choose a calendar

They are in `Quartz.Impl.Calendar`.

| Calendar | Excludes |
|---|---|
| `HolidayCalendar` | Single dates |
| `AnnualCalendar` | The same dates every year |
| `MonthlyCalendar` | Days of the month |
| `WeeklyCalendar` | Days of the week, Saturday and Sunday by default |
| `DailyCalendar` | A time range every day, or everything outside it with `InvertTimeRange` |
| `CronCalendar` | Every time that matches a cron expression |

To combine two, set `CalendarBase` on one of them. A time is then excluded when either excludes it.

## Change a calendar while the app runs

```csharp
holidays.AddExcludedDay(new DateOnly(2027, 5, 1));

await scheduler.AddCalendar(
    "holidays",
    holidays,
    AddCalendarOptions.ReplacingAndUpdatingTriggers,
    cancellationToken);
```

Without `UpdateTriggers`, a trigger keeps the next fire time it already has, even if the new calendar excludes it. Without `Replace`, a name that is taken throws `ObjectAlreadyExistsException`.

## Next

- [Triggers](https://www.quartz-scheduler.net/docs/4.x/triggers/index.html.md)
- [Job data serialization](https://www.quartz-scheduler.net/docs/4.x/stores/serialization/index.html.md): store a calendar class of your own
- [Change triggers and calendars](https://www.quartz-scheduler.net/docs/4.x/dashboard/edit/index.html.md) in the dashboard

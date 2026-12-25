# Find a 3.x name

> Quartz.NET 4.x, the current version. Every public 3.x name that is gone, renamed or moved in 4.x, in alphabetical order, with what to write instead.


Search this page for the name in the compile error. A name with a dot is a member of the type before the dot.
"None" means that nothing replaces it.

No missing name in the error? See [sealed classes](#sealed), [names that collide](#collisions) and [parameter names](#parameters).

| 3.x | 4.x | Page |
|---|---|---|
| `AbstractTrigger` | `TriggerBase` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `AbstractTrigger.CompareTo` | `Key.CompareTo` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `AbstractTrigger.FullJobName` | `JobKey.ToString()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `AbstractTrigger.FullName` | `Key.ToString()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `AbstractTrigger.Group` | `Key.Group` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `AbstractTrigger.JobGroup` | `JobKey.Group` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `AbstractTrigger.JobName` | `JobKey.Name` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `AbstractTrigger.Name` | `Key.Name` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `AdoConstants.AliasColumnNextFireTime` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `AdoConstants.ColumnMifireInstruction` | `ColumnMisfireInstruction` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `AdoJobStoreUtil` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `AdoProviderExtensions` | `PersistentStoreBuilderExtensions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `AdoProviderExtensions.UseMicrosoftSQLite` | `UseSqlite` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `AdoProviderExtensions.UseSQLite` | `UseSystemDataSqlite` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `AdoProviderOptionsExtensions` | `DataSourceOptions.UseRegisteredDataSource` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `AdoUtil` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `AndMatcher<T>` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `AndMatcher<T>.And` | `left.And(right)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `AnnualCalendar.SetDayExcluded` | `AddExcludedDay` or `RemoveExcludedDay` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `BinaryObjectSerializer` | `SystemTextJsonObjectSerializer` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `BroadcastJobListener` | Register each listener | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `BroadcastSchedulerListener` | Register each listener | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `BroadcastTriggerListener` | Register each listener | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `CalendarDetailDto` | `ICalendar` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithIntervalInDays` | `WithInterval(n, IntervalUnit.Day)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithIntervalInHours` | `WithInterval(n, IntervalUnit.Hour)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithIntervalInMinutes` | `WithInterval(n, IntervalUnit.Minute)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithIntervalInMonths` | `WithInterval(n, IntervalUnit.Month)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithIntervalInSeconds` | `WithInterval(n, IntervalUnit.Second)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithIntervalInWeeks` | `WithInterval(n, IntervalUnit.Week)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithIntervalInYears` | `WithInterval(n, IntervalUnit.Year)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithMisfireHandlingInstructionDoNothing` | `WithMisfireInstruction(CalendarIntervalTriggerMisfireInstruction.DoNothing)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithMisfireHandlingInstructionFireAndProceed` | `WithMisfireInstruction(CalendarIntervalTriggerMisfireInstruction.FireAndProceed)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalScheduleBuilder.WithMisfireHandlingInstructionIgnoreMisfires` | `WithMisfireInstruction(CalendarIntervalTriggerMisfireInstruction.IgnoreMisfires)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalTriggerBuilderExtensions` | `TriggerConfiguratorExtensions` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CalendarIntervalTriggerSerializer` | In `Quartz.Serialization.Newtonsoft.Triggers` or `Quartz.Serialization.SystemTextJson.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `CalendarSerializer<T>` | In `Quartz.Serialization.Newtonsoft.Calendars` or `Quartz.Serialization.SystemTextJson.Calendars` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `ConfigurationBasedDbMetadataFactory` | The metadata argument of `UseGenericDatabase` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `ConnectionAndTransactionHolder.Commit` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `ConnectionAndTransactionHolder.Rollback` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `CronCalendar.SetCronExpressionString` | `CronExpression` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CronExpression.Clone` | Reuse the instance: it is immutable | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.GetExpressionSummary` | `CronExpressionString` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.GetFinalFireTime` | None | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.GetTimeAfter` | `GetNextValidTimeAfter` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.GetTimeBefore` | `GetPreviousValidTimeBefore` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.IsValidExpression` | `CronExpression.TryParse` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.MaxYear` | None | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.OnDeserialization` | None | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.TimeZone setter` | `WithTimeZone` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpression.ValidateExpression` | `CronExpression.Parse` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpressionBuilder.OnDayOfWeekIncrements` | `WithDayOfWeekIncrements` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpressionBuilder.OnDayOfWeekRange` | `WithDayOfWeekRange` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronExpressionBuilder.OnDaysOfWeek` | `WithDaysOfWeek` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronScheduleBuilder.AtHourAndMinuteOnGivenDaysOfWeek` | `CronExpressionBuilder.Create().AtTime(…).WithDaysOfWeek(…)` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronScheduleBuilder.CronSchedule` | `CronScheduleBuilder.Create` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronScheduleBuilder.CronScheduleWithHash` | `CronScheduleBuilder.Create(CronExpression.ParseWithHash(…))` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronScheduleBuilder.DailyAtHourAndMinute` | `CronExpressionBuilder.Create().AtTime(…)` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronScheduleBuilder.MonthlyOnDayAndHourAndMinute` | `CronExpressionBuilder.Create().AtTime(…).WithDayOfMonth(…)` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronScheduleBuilder.WeeklyOnDayAndHourAndMinute` | `CronExpressionBuilder.Create().AtTime(…).WithDaysOfWeek(…)` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronScheduleBuilder.WithMisfireHandlingInstructionDoNothing` | `WithMisfireInstruction(CronTriggerMisfireInstruction.DoNothing)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CronScheduleBuilder.WithMisfireHandlingInstructionFireAndProceed` | `WithMisfireInstruction(CronTriggerMisfireInstruction.FireAndProceed)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CronScheduleBuilder.WithMisfireHandlingInstructionIgnoreMisfires` | `WithMisfireInstruction(CronTriggerMisfireInstruction.IgnoreMisfires)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CronScheduleTriggerBuilderExtensions` | `TriggerConfiguratorExtensions` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `CronTriggerImpl.GetTimeAfter` | `GetFireTimeAfter` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronTriggerImpl.GetTimeBefore` | `GetPreviousValidTimeBefore` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronTriggerImpl.YearToGiveupSchedulingAt` | None | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `CronTriggerSerializer` | In `Quartz.Serialization.Newtonsoft.Triggers` or `Quartz.Serialization.SystemTextJson.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `CurrentlyExecutingJobDto` | `FireInstanceDto` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `DailyCalendar.RangeEndingTime` | `TimeRange.End` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyCalendar.RangeStartingTime` | `TimeRange.Start` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyCalendar.SetTimeRange` | `TimeRange` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.AllDaysOfTheWeek` | `OnEveryDay()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.MondayThroughFriday` | `OnMondayThroughFriday()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.SaturdayAndSunday` | `OnSaturdayAndSunday()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.WithIntervalInHours` | `WithInterval(n, IntervalUnit.Hour)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.WithIntervalInMinutes` | `WithInterval(n, IntervalUnit.Minute)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.WithIntervalInSeconds` | `WithInterval(n, IntervalUnit.Second)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.WithMisfireHandlingInstructionDoNothing` | `WithMisfireInstruction(DailyTimeIntervalTriggerMisfireInstruction.DoNothing)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.WithMisfireHandlingInstructionFireAndProceed` | `WithMisfireInstruction(DailyTimeIntervalTriggerMisfireInstruction.FireAndProceed)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalScheduleBuilder.WithMisfireHandlingInstructionIgnoreMisfires` | `WithMisfireInstruction(DailyTimeIntervalTriggerMisfireInstruction.IgnoreMisfires)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalTriggerBuilderExtensions` | `TriggerConfiguratorExtensions` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DailyTimeIntervalTriggerSerializer` | In `Quartz.Serialization.Newtonsoft.Triggers` or `Quartz.Serialization.SystemTextJson.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `DashboardHistoryEntry.DurationMs` | `Duration`, a `TimeSpan` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `DashboardHistoryPage` | `PagedResult<DashboardHistoryEntry>` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `DataReaderExtensions` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DateBuilder.DateOf` | `DateBuilder.Create()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenHourDate` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenHourDateAfterNow` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenHourDateBefore` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenMinuteDate` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenMinuteDateAfterNow` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenMinuteDateBefore` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenSecondDate` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenSecondDateAfterNow` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.EvenSecondDateBefore` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.FutureDate` | `DateTimeOffset.UtcNow.Add…` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.NewDate` | `DateBuilder.Create()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.NewDateInTimeZone` | `DateBuilder.CreateInTimeZone` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.NextGivenMinuteDate` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.NextGivenSecondDate` | Round the `DateTimeOffset` yourself | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.TodayAt` | `DateBuilder.Create().AtHourMinuteAndSecond(h, m, s).Build()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.TomorrowAt` | As `DateBuilder.TodayAt`, then `.AddDays(1)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.ValidateDayOfMonth` | None | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.ValidateHour` | None | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.ValidateMinute` | None | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.ValidateMonth` | None | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.ValidateSecond` | None | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DateBuilder.ValidateYear` | None | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `DBConnectionManager` | `UseConnectionProvider`, then resolve `IDbProvider` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DbMetadata.DbBinaryType` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DbMetadata.Init` | None: use an object initializer | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DbMetadata.ParameterDbTypeProperty` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DbMetadata.ParameterIsNullableProperty` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DbMetadataFactory` | The metadata argument of `UseGenericDatabase` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DbProvider.CreateParameter` | `CreateCommand().CreateParameter()` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DbProvider.Initialize` | None: use the constructor | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DbProvider.RegisterDbMetadata` | The metadata argument of `UseGenericDatabase` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DBSemaphore` | `DbLockHandler` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DBSemaphore.ExecuteSQL` | `ExecuteSql` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DBSemaphore.InsertSQL` | `InsertSql` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DBSemaphore.ObtainLock` | `AcquireLock` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DBSemaphore.SchedName` | `SchedulerName` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DBSemaphore.SQL` | `LockSql` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DedicatedThreadPool` | `UseDefaultThreadPool`, or your own `IThreadPool` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DefaultThreadPool` | In `Quartz.Impl` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DelegateInitializationArgs` | `DriverDelegateContext` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `DiagnosticHeaders` | `ActivityTags` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `DictionaryExtensions` | None | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirectoryScanJob` | In `Quartz.Jobs` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirectoryScanJob.GetUpdatedOrNewFiles` | None | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirectSchedulerFactory` | `QuartzSchedulerBuilder` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `DirtyFlagMap.ClearDirtyFlag` | None: internal | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirtyFlagMap.Clone` | `new JobDataMap(map)` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirtyFlagMap.Dirty` | None: internal | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirtyFlagMap.EntrySet` | `foreach` over the map | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirtyFlagMap.KeySet` | `Keys` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirtyFlagMap.Put` | `map[key] = value` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirtyFlagMap.PutAll` | `map[key] = value` in a loop | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirtyFlagMap.WrappedMap` | The map itself | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `DirtyFlagMap<T>` | `JobDataMap` or `SchedulerContext` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `EmbeddedAssemblyResourceDbMetadataFactory` | The metadata argument of `UseGenericDatabase` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `EverythingMatcher<T>` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `EverythingMatcher<T>.AllJobs` | `Matchers.AllJobs()` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `EverythingMatcher<T>.AllTriggers` | `Matchers.AllTriggers()` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `FileScanJob` | In `Quartz.Jobs` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `FileScanJob.GetLastModifiedDate` | `GetLastModifiedTime` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `FileUtil` | None: internal | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `GroupMatcher<T>` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `HolidayCalendar.AddExcludedDate` | `AddExcludedDay(DateOnly)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `HolidayCalendar.ExcludedDates` | `DaysExcluded` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `HolidayCalendar.RemoveExcludedDate` | `RemoveExcludedDay(DateOnly)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `HostNameBasedIdGenerator` | In `Quartz.Impl` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `HostnameInstanceIdGenerator` | Your own `IInstanceIdGenerator` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `ICalendarSerializer` | In `Quartz.Serialization.Newtonsoft.Calendars` or `Quartz.Serialization.SystemTextJson.Calendars` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `ICancellableJobExecutionContext` | `IScheduler.Interrupt` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `ICronTrigger.GetExpressionSummary` | `CronExpressionString` | [Cron](https://www.quartz-scheduler.net/docs/4.x/upgrade/cron/index.html.md) |
| `IDashboardAuthorizationFilter` | `QuartzDashboardOptions.AuthorizationPolicy` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `IDbConnectionManager` | `UseConnectionProvider`, then resolve `IDbProvider` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDbProvider.Initialize` | None: use the constructor | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDirectoryProvider` | In `Quartz.Jobs` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IDirectoryScanListener` | In `Quartz.Jobs` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IDriverDelegate.DeleteAllPausedTriggerGroups` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.DeleteFiredTriggers(conn, instanceId)` | `DeleteFiredTriggers(conn, FiredTriggerQuery)` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.DeletePausedTriggerGroup(conn, groupName)` | The same, with a `GroupMatcher<TriggerKey>` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.HasMisfiredTriggersInState` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.IsExistingTriggerGroup` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectCalendars` | `SelectCalendarNames` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectFiredTriggerRecordsByJob` | `SelectFiredTriggerRecords(conn, FiredTriggerQuery)` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectInstancesFiredTriggerRecords` | `SelectFiredTriggerRecords(conn, FiredTriggerQuery)` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectJobExecutionCount` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectJobsInGroup` | `SelectJobKeysInGroup` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectMisfiredTriggers` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectMisfiredTriggersInGroupInState` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectNumCalendars` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectNumJobs` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectNumTriggers` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectNumTriggersForJob` | `CountTriggersForJob` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectPausedTriggerGroups` | `SelectTriggerGroups(conn, TriggerGroupQuery)` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectTriggerForFireTime` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectTriggerGroups(conn, matcher)` | `SelectTriggerGroupNames` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectTriggerNamesForJob` | `SelectTriggerKeysForJob` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectTriggersInGroup` | `SelectTriggerKeysInGroup` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectTriggerStatus` | `SelectTriggerHeader` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.SelectTriggerToAcquire` | `SelectTriggersToAcquire` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.UpdateFiredTrigger` | `ApplyTriggerFired` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IDriverDelegate.UpdateTriggerPreferredNode` | `UpdateTriggerPreferredNodeConditional` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IFileScanListener` | In `Quartz.Jobs` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IInstanceIdGenerator` | In `Quartz.Extensibility` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IJobConfigurator` | `IJobConfigurator<TJob>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IJobDiagnosticData` | `IJobExecutionContext` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `IJobExecutionContext.Get` | `Result`, or `JobDataMap` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IJobExecutionContext.Put` | `Result`, or `JobDataMap` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IJobFactory` | In `Quartz.Extensibility` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IJobFactory.NewJob` | `CreateJob` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IJobRunShellFactory` | None: internal | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IJobStore` | In `Quartz.Extensibility` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.CalendarExists` | `Exists` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.CheckExists` | `Exists` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.ClearAllSchedulingData` | `Clear` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetCalendarNames` | `QueryCalendarNames` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetJobGroupNames` | `QueryJobGroups` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetJobKeys` | `QueryJobs` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetNumberOfCalendars` | `QueryCalendarNames` with `IncludeTotalCount` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetNumberOfJobs` | `QueryJobs` with `IncludeTotalCount` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetNumberOfTriggers` | `QueryTriggers` with `IncludeTotalCount` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetPausedTriggerGroups` | `QueryTriggerGroups` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetTriggerGroupNames` | `QueryTriggerGroups` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.GetTriggerKeys` | `QueryTriggers` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.InstanceId` | The `SchedulerIdentity` that `Initialize` gets | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.InstanceName` | The `SchedulerIdentity` that `Initialize` gets | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.IsJobGroupPaused` | `QueryJobGroups` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.IsTriggerGroupPaused` | `QueryTriggerGroups` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.RemoveCalendar` | `DeleteCalendar` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.RemoveJob` | `DeleteJob` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.RemoveJobs` | `DeleteJobs` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.RemoveTrigger` | `DeleteTrigger` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.RemoveTriggers` | `DeleteTriggers` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.RetrieveCalendar` | `GetCalendar` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.RetrieveJob` | `GetJob` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.RetrieveTrigger` | `GetTrigger` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.StoreCalendar` | `AddCalendar` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.StoreJob` | `AddJob` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.StoreJobAndTrigger` | `ScheduleJob` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.StoreJobsAndTriggers` | `ScheduleJobs` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.StoreTrigger` | `AddTrigger` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobStore.ThreadPoolSize` | The `SchedulerIdentity` that `Initialize` gets | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IJobWrapper` | `JobScope.State` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `IListenerManager.AddJobListenerMatcher` | `AddJobListener(listener, matchers)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `IListenerManager.AddTriggerListenerMatcher` | `AddTriggerListener(listener, matchers)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `IListenerManager.GetJobListenerMatchers` | None | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `IListenerManager.GetTriggerListenerMatchers` | None | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `IListenerManager.RemoveJobListenerMatcher` | `AddJobListener(listener, matchers)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `IListenerManager.RemoveTriggerListenerMatcher` | `AddTriggerListener(listener, matchers)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `IListenerManager.SetJobListenerMatchers` | `AddJobListener(listener, matchers)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `IListenerManager.SetTriggerListenerMatchers` | `AddTriggerListener(listener, matchers)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `ILogProvider` | `ILoggerFactory` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `IMutableTrigger` | In `Quartz.Extensibility` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `IMutableTrigger.MisfireInstruction` | `MisfireInstructionCode` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `InProcessQuartzApiClient` | Resolve `IQuartzApiClient` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `InternalTriggerState` | `StoredTriggerState` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IObjectSerializer` | In `Quartz.Extensibility` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IObjectSerializer.DeSerialize` | `Deserialize` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IObjectSerializer.Initialize` | None: use the constructor | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IOperableTrigger` | In `Quartz.Extensibility` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `IOperableTrigger.SetNextFireTimeUtc` | `NextFireTimeUtc` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `IOperableTrigger.SetPreviousFireTimeUtc` | `PreviousFireTimeUtc` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `IPropertyConfigurationRoot` | Typed options | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IPropertyConfigurer` | Typed options | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IPropertySetter` | Typed options | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IQuartzApiClientExecutionLimits` | `IQuartzApiClient` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `IRemotableQuartzScheduler` | None | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IRemotableSchedulerProxyFactory` | The `Quartz.HttpClient` package | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.CheckExists` | `Exists` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.GetCurrentlyExecutingJobs` | `QueryFireInstances` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.GetMetaData` | `GetMetadata` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.InStandbyMode` | `Status` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.IsShutdown` | `Status is SchedulerStatus.Shutdown` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.IsStarted` | `Status is not SchedulerStatus.Created` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.JobFactory` | `IQuartzBuilder.UseJobFactory` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.PauseJobs(GroupMatcher)` | `PauseJobGroups` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.PauseTriggers(GroupMatcher)` | `PauseTriggerGroups` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.ResumeJobs(GroupMatcher)` | `ResumeJobGroups` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `IScheduler.ResumeTriggers(GroupMatcher)` | `ResumeTriggerGroups` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `ISchedulerExporter` | `AddQuartzHttpApi` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `ISchedulerListener.SchedulerShuttingdown` | `SchedulerShuttingDown` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `ISchedulerPlugin` | In `Quartz.Extensibility` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `ISchedulerRepository` | In `Quartz.Extensibility` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `ISchedulerSignaler` | In `Quartz.Extensibility` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `ISchedulerSignaler.NotifySchedulerListenersError` | The same, with a `SchedulerErrorContext` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `ISemaphore` | `ILockHandler` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `ISemaphore.ObtainLock` | `AcquireLock` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IServiceCollectionQuartzConfigurator` | `IQuartzBuilder` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.CheckConfiguration` | The key `quartz.checkConfiguration` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.InterruptJobsOnShutdown` | `QuartzSchedulerOptions.ShutdownJobInterruption` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.InterruptJobsOnShutdownWithWait` | `QuartzSchedulerOptions.ShutdownJobInterruption` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.MaxBatchSize` | `QuartzSchedulerOptions.MaxBatchSize` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.MisfireThreshold` | `MisfireThreshold` of the store options | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.SchedulerId` | `QuartzSchedulerOptions.InstanceId` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.SchedulerName` | `QuartzSchedulerOptions.InstanceName` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.UseDedicatedThreadPool` | `UseDefaultThreadPool` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.UseMicrosoftDependencyInjectionJobFactory` | None: it is the default | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `IServiceCollectionQuartzConfigurator.UseZeroSizeThreadPool` | `UseThreadPool<ZeroSizeThreadPool>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `ITablePrefixAware` | `ILockHandler.Initialize(LockHandlerContext)` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IThreadPool` | In `Quartz.Extensibility` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IThreadPool.BlockForAvailableThreads` | `WaitForAvailableThreads` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IThreadPool.InstanceId` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IThreadPool.InstanceName` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `IThreadPool.RunInThread` | `TryRun` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `ITrigger.GetMayFireAgain` | `MayFireAgain` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `ITrigger.GetNextFireTimeUtc` | `NextFireTimeUtc` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `ITrigger.GetPreviousFireTimeUtc` | `PreviousFireTimeUtc` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `ITrigger.HasMillisecondPrecision` | None: `protected` on `TriggerBase` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `ITrigger.MisfireInstruction` | `MisfireInstructionCode` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `ITriggerSerializer` | In `Quartz.Serialization.Newtonsoft.Triggers` or `Quartz.Serialization.SystemTextJson.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `ITypeLoadHelper` | `ITypeLoader` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `JobAutoInterruptOptions` | `AddJobTimeout(TimeSpan)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `JobBuilder.CreateForAsync` | `JobBuilder.Create<T>()` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobChainingJobListener` | In `Quartz.Listeners` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `JobDataMap.GetBooleanValue` | `GetBoolean` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetBooleanValueFromString` | `GetBoolean` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetCharFromString` | `Get<char>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetDateTimeOffsetValue` | `GetDateTimeOffset` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetDateTimeOffsetValueFromString` | `GetDateTimeOffset` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetDateTimeValue` | `Get<DateTime>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetDateTimeValueFromString` | `Get<DateTime>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetDoubleValue` | `GetDouble` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetDoubleValueFromString` | `GetDouble` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetFloatValue` | `GetFloat` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetFloatValueFromString` | `GetFloat` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetGuidValue` | `Get<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetGuidValueFromString` | `Get<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetIntValue` | `GetInt` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetIntValueFromString` | `GetInt` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetLongValue` | `GetLong` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetLongValueFromString` | `GetLong` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetNullableGuidValue` | `TryGet<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetTimeSpanValue` | `Get<TimeSpan>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.GetTimeSpanValueFromString` | `Get<TimeSpan>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetBooleanValue` | `TryGetBoolean` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetBooleanValueFromString` | `TryGetBoolean` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetCharFromString` | `TryGet<char>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetDateTimeOffsetValue` | `TryGetDateTimeOffset` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetDateTimeOffsetValueFromString` | `TryGetDateTimeOffset` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetDateTimeValue` | `TryGet<DateTime>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetDateTimeValueFromString` | `TryGet<DateTime>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetDoubleValue` | `TryGetDouble` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetDoubleValueFromString` | `TryGetDouble` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetFloatValue` | `TryGetFloat` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetFloatValueFromString` | `TryGetFloat` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetGuidValue` | `TryGet<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetGuidValueFromString` | `TryGet<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetIntValue` | `TryGetInt` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetIntValueFromString` | `TryGetInt` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetLongValue` | `TryGetLong` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetLongValueFromString` | `TryGetLong` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetTimeSpanValue` | `TryGet<TimeSpan>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDataMap.TryGetTimeSpanValueFromString` | `TryGet<TimeSpan>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobDetailImpl` | `JobBuilder.Create<TJob>()` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobExecutionProcessException` | In `Quartz` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobFactoryOptions.AllowDefaultConstructor` | None | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobFactoryOptions.CreateScope` | None: each run has a scope | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobHistoryPageDto` | `PagedResult<DashboardHistoryEntry>` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `JobHistoryQueryDto` | `DashboardHistoryQuery` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `JobInstantiationException` | In `Quartz` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobInterruptMonitorPlugin` | `AddJobTimeout`, or `[JobTimeout]` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `JobListenerSupport` | `IJobListener` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `JobRunShell` | None: internal | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `JobStoreCMT` | `UsePersistentStore(store => store.UseAmbientTransactions())` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `JobStoreSupport` | `DelegatingJobStore`, or your own `IJobStore` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `JobStoreTX` | `UsePersistentStore` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `JsonConfigurationExtensions.UseJsonSerializer` | `UseNewtonsoftJsonSerializer` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `JsonObjectSerializer` | `NewtonsoftJsonObjectSerializer` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `JsonSchedulingDataProcessorPlugin` | In `Quartz.Plugins.Json` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `JsonSchedulingOptions` | `FileSchedulingOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `JsonSerializerOptions` | `NewtonsoftJsonSerializerRegistry` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `KeyMatcher<T>` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `KeyMatcher<T>.KeyEquals` | `Matchers.Key(key)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `Key<T>` | In `Quartz` |  |
| `LibLogException` | None | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `ListenerManagerImpl` | `IScheduler.ListenerManager` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `LogContext` | `LogProvider.SetLogProvider` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `Logger` | `ILogger` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `LoggingJobHistoryPlugin` | In `Quartz.Plugins.History` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `LoggingTriggerHistoryPlugin` | In `Quartz.Plugins.History` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `LogLevel` | `Microsoft.Extensions.Logging.LogLevel` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `LogProvider` | In `Quartz.Diagnostics` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `LogProvider.IsDisabled` | A filter in your `ILoggerFactory` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `LogProvider.SetCurrentLogProvider` | `LogProvider.SetLogProvider` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `MicrosoftDependencyInjectionJobFactory` | In `Quartz.Impl` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `MisfireInstruction` | `MisfireInstructionCode`, or the enum of the trigger type | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `MisfireInstruction.CalendarIntervalTrigger` | `CalendarIntervalTriggerMisfireInstruction` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `MisfireInstruction.CronTrigger` | `CronTriggerMisfireInstruction` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `MisfireInstruction.DailyTimeIntervalTrigger` | `DailyTimeIntervalTriggerMisfireInstruction` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `MisfireInstruction.RecurrenceTrigger` | `RecurrenceTriggerMisfireInstruction` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `MisfireInstruction.SimpleTrigger` | `SimpleTriggerMisfireInstruction` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `MonthlyCalendar.SetDayExcluded` | `AddExcludedDay` or `RemoveExcludedDay` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `NameMatcher<T>` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `NameValueCollectionConverter` | None | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `NativeJob` | In `Quartz.Jobs` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `NewtonsoftJsonSerializerOptions` | `NewtonsoftJsonSerializerRegistry` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `NoOpJob` | In `Quartz.Jobs` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `NotMatcher<T>` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `NotMatcher<T>.Not` | `matcher.Not()` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `ObjectExtensions` | None: internal | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `ObjectUtils` | None | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `OperationName` | In `Quartz.Diagnostics` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `OrMatcher<T>` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `OrMatcher<T>.Or` | `left.Or(right)` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `PluginConfigurationExtensions.UseJobAutoInterrupt` | `AddJobTimeout` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `PostgreSQLRowLockSemaphore` | `PostgreSqlSelectForUpdateLockHandler` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `PropertiesHolder` | Typed options | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `PropertiesParser` | None: internal | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `PropertiesSetter` | Typed options | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `PropertySettingJobFactory` | In `Quartz.Impl` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `PropertySettingJobFactory.InstantiateJob` | `CreateJobInstance` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `PropertySettingJobFactory.ThrowIfPropertyNotFound` | `PropertyMismatchBehavior.Throw` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `PropertySettingJobFactory.WarnIfPropertyNotFound` | `PropertyMismatchBehavior.Warn` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `Quartz.AspNetCore` | Namespace `Quartz` |  |
| `Quartz.Core` | None: internal. `JobExecutionProcessException` is in `Quartz` |  |
| `Quartz.Impl.Matchers` | Namespace `Quartz` |  |
| `Quartz.Impl.Redis` | Namespace `Quartz.Extensions.Redis` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `Quartz.Job` | Namespace `Quartz.Jobs` |  |
| `Quartz.Listener` | Namespace `Quartz.Listeners` |  |
| `Quartz.Logging` | Namespace `Quartz.Diagnostics` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `Quartz.Plugin` | Namespace `Quartz.Plugins` |  |
| `Quartz.Serialization.Json.Triggers` | Namespace `Quartz.Serialization.Newtonsoft.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `Quartz.Simpl` | Namespace `Quartz.Impl` |  |
| `Quartz.Spi` | Namespace `Quartz.Extensibility` |  |
| `Quartz.Triggers` | Namespace `Quartz.Serialization.SystemTextJson.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `Quartz.Util` | None. `Key<T>` is in `Quartz` |  |
| `Quartz.Xml` | None. No public type is left in it |  |
| `QuartzConfigurationHelper` | `AddQuartz(configuration)` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzConfiguratorExecutionLimitsExtensions` | `IQuartzBuilder.UseExecutionLimits` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzDashboardOptions.ApiPath` | None | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `QuartzDashboardOptions.AuthorizationFilter` | `AuthorizationPolicy` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `QuartzDiagnosticOptions` | `AddSource(QuartzInstrumentation.ActivitySourceName)` | [Telemetry](https://www.quartz-scheduler.net/docs/4.x/upgrade/telemetry/index.html.md) |
| `QuartzEnvironment` | `System.Environment` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `QuartzOptions.AddJob` | `AddQuartz(q => q.AddJob(…))` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzOptions.AddTrigger` | `AddQuartz(q => q.AddTrigger(…))` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzOptions.JobDetails` | `AddQuartz(q => q.AddJob(…))` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzOptions.JobFactory` | `UseJobFactory<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzOptions.MisfireThreshold` | `MisfireThreshold` of the store options | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzOptions.SchedulerId` | `QuartzSchedulerOptions.InstanceId` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzOptions.SchedulerName` | `QuartzSchedulerOptions.InstanceName` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzOptions.ToNameValueCollection` | `ToProperties` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzOptions.Triggers` | `AddQuartz(q => q.AddTrigger(…))` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzRandom` | `System.Random` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `QuartzScheduler` | Resolve `IScheduler` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `QuartzSchedulerResources` | `QuartzSchedulerOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `QuartzSchedulerThread` | None: internal | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `QuartzServiceCollectionExtensions.AddQuartzServer` | `AddQuartzHostedService` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `RAMJobStore` | In `Quartz.Impl` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `RecoverMisfiredJobsResult` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `RecurrenceScheduleBuilder.WithMisfireHandlingInstructionDoNothing` | `WithMisfireInstruction(RecurrenceTriggerMisfireInstruction.DoNothing)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `RecurrenceScheduleBuilder.WithMisfireHandlingInstructionFireAndProceed` | `WithMisfireInstruction(RecurrenceTriggerMisfireInstruction.FireAndProceed)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `RecurrenceScheduleBuilder.WithMisfireHandlingInstructionIgnoreMisfires` | `WithMisfireInstruction(RecurrenceTriggerMisfireInstruction.IgnoreMisfires)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `RecurrenceTriggerBuilderExtensions` | `TriggerConfiguratorExtensions` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `RecurrenceTriggerSerializer` | In `Quartz.Serialization.Newtonsoft.Triggers` or `Quartz.Serialization.SystemTextJson.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `RedisSemaphore` | `RedisLockHandler` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `RedisSemaphore.LockRetryIntervalMilliseconds` | `LockRetryInterval`, a `TimeSpan` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `RedisSemaphore.LockTtlMilliseconds` | `LockTimeToLive`, a `TimeSpan` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `RemoteScheduler` | The `Quartz.HttpClient` package | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `RemotingSchedulerProxyFactory` | The `Quartz.HttpClient` package | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `ScheduleBuilder<T>` | `IScheduleBuilder` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SchedulerBuilder` | `QuartzSchedulerBuilder` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.AdoProviderOptions` | `DataSourceOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.BuildScheduler` | `QuartzSchedulerBuilder.BuildScheduler`, a `ValueTask` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.ClusterOptions` | `ClusteringOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.InMemoryStoreOptions` | `InMemoryJobStoreOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.PersistentStoreOptions` | `IPersistentStoreBuilder` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.PersistentStoreOptions.AcceptEnlistedTransactions` | `AdoJobStoreOptions.AcceptEnlistedTransactions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.PersistentStoreOptions.CommandTimeout` | `AdoJobStoreOptions.CommandTimeout` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.PersistentStoreOptions.MaxTransientRetries` | `AdoJobStoreOptions.MaxTransientRetries` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.PersistentStoreOptions.PerformSchemaValidation` | `AdoJobStoreOptions.SchemaProvisioning` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.PersistentStoreOptions.RetryInterval` | `AdoJobStoreOptions.DbRetryInterval` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.PersistentStoreOptions.UseProperties` | `AdoJobStoreOptions.StoreJobDataAsStrings` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.ProxyToRemoteScheduler` | The `Quartz.HttpClient` package | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.StoreOptions` | `InMemoryJobStoreOptions` or `IPersistentStoreBuilder` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.ThreadPoolOptions` | `Quartz.ThreadPoolOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.WithBatchTriggerAcquisitionFireAheadTimeWindow` | `QuartzSchedulerOptions.BatchTriggerAcquisitionFireAheadTimeWindow` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.WithId` | `QuartzSchedulerOptions.InstanceId` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.WithInterruptJobsOnShutdown` | `QuartzSchedulerOptions.ShutdownJobInterruption` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.WithInterruptJobsOnShutdownWithWait` | `QuartzSchedulerOptions.ShutdownJobInterruption` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.WithMaxBatchSize` | `QuartzSchedulerOptions.MaxBatchSize` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.WithMisfireThreshold` | `MisfireThreshold` of the store options | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerBuilder.WithName` | `QuartzSchedulerOptions.InstanceName` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerConstants.DefaultGroup` | `JobKey.DefaultGroup` or `TriggerKey.DefaultGroup` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerConstants.FailedJobOriginalTriggerFiretime` | `FailedJobOriginalTriggerFireTime` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerConstants.FailedJobOriginalTriggerScheduledFiretime` | `FailedJobOriginalTriggerScheduledFireTime` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerExtensions` | The same methods on `IScheduler` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerListenerSupport` | `ISchedulerListener` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `SchedulerMetaData` | `SchedulerMetadata` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.InStandbyMode` | `Status` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.JobStoreSupportsPersistence` | `JobStorePersistent` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.JobStoreType` | `JobStoreTypeName` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.NumberOfJobsExecuted` | `JobsExecuted` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.SchedulerRemote` | `IsProxy` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.SchedulerType` | `SchedulerTypeName` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.Shutdown` | `Status` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.Started` | `Status` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerMetaData.ThreadPoolType` | `ThreadPoolTypeName` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `SchedulerPluginConfigurationExtensions` | `IQuartzBuilder.AddPlugin<T>()` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `SchedulerPluginConfigurationExtensions.UsePlugin` | `IQuartzBuilder.AddPlugin<T>()` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `SchedulerRepository` | Resolve `ISchedulerRepository` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SchedulerSignalerImpl` | Take `ISchedulerSignaler` in your constructor | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `SchedulingOptions.OverWriteExistingData` | `OverwriteExistingData` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SendMailJob` | In `Quartz.Jobs` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `SendMailJob.BuildMessageFromParameters` | `BuildMessage(SendMailOptions)` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `SendMailJob.GetOptionalParameter` | `SendMailOptions.FromJobData` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `SendMailJob.GetRequiredParameter` | `SendMailOptions.FromJobData` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `SendMailJob.MailInfo` | `Quartz.Jobs.MailInfo` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `SendMailJob.MailInfo.SmtpPassword` | `MailInfo.Credentials` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `SendMailJob.MailInfo.SmtpUserName` | `MailInfo.Credentials` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `ServiceCollectionExtensions` | `QuartzServiceCollectionExtensions` and `QuartzBuilderExtensions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `ServiceCollectionExtensions.AddDataSourceProvider` | `DataSourceOptions.UseRegisteredDataSource` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `ShutdownHookPlugin` | `AddQuartzHostedService` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `SimpleInstanceIdGenerator` | None: it is the default | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SimpleJobFactory` | In `Quartz.Impl` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `SimplePropertiesTriggerPersistenceDelegateSupport` | `SimplePropertiesTriggerPersistenceDelegateBase` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `SimpleScheduleBuilder.RepeatHourlyForever` | `WithInterval(TimeSpan.FromHours(n)).RepeatForever()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.RepeatHourlyForTotalCount` | `WithInterval(TimeSpan.FromHours(n)).WithRepeatCount(count - 1)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.RepeatMinutelyForever` | `WithInterval(TimeSpan.FromMinutes(n)).RepeatForever()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.RepeatMinutelyForTotalCount` | `WithInterval(TimeSpan.FromMinutes(n)).WithRepeatCount(count - 1)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.RepeatSecondlyForever` | `WithInterval(TimeSpan.FromSeconds(n)).RepeatForever()` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.RepeatSecondlyForTotalCount` | `WithInterval(TimeSpan.FromSeconds(n)).WithRepeatCount(count - 1)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithIntervalInHours` | `WithInterval(TimeSpan.FromHours(n))` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithIntervalInMinutes` | `WithInterval(TimeSpan.FromMinutes(n))` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithIntervalInSeconds` | `WithInterval(TimeSpan.FromSeconds(n))` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithMisfireHandlingInstructionFireNow` | `WithMisfireInstruction(SimpleTriggerMisfireInstruction.FireNow)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithMisfireHandlingInstructionIgnoreMisfires` | `WithMisfireInstruction(SimpleTriggerMisfireInstruction.IgnoreMisfires)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithMisfireHandlingInstructionNextWithExistingCount` | `WithMisfireInstruction(SimpleTriggerMisfireInstruction.NextWithExistingCount)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithMisfireHandlingInstructionNextWithRemainingCount` | `WithMisfireInstruction(SimpleTriggerMisfireInstruction.NextWithRemainingCount)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithMisfireHandlingInstructionNowWithExistingCount` | `WithMisfireInstruction(SimpleTriggerMisfireInstruction.NowWithExistingCount)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleBuilder.WithMisfireHandlingInstructionNowWithRemainingCount` | `WithMisfireInstruction(SimpleTriggerMisfireInstruction.NowWithRemainingCount)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleScheduleTriggerBuilderExtensions` | `TriggerConfiguratorExtensions` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleSemaphore` | None: internal. It is the default without clustering | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `SimpleTriggerImpl.ComputeNumTimesFiredBetween` | `ComputeNumberOfTimesFiredBetween` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `SimpleTriggerSerializer` | In `Quartz.Serialization.Newtonsoft.Triggers` or `Quartz.Serialization.SystemTextJson.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `SimpleTypeLoadHelper` | `UseSimpleTypeLoader`, or your own `ITypeLoader` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoConstants` | `AdoConstants` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.GetSelectNextMisfiredTriggersInStateToAcquireSql` | `GetSelectMisfiredTriggersToRecoverSql` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.GetSelectNextTriggerToAcquireWithExecutionGroupSql` | `GetSelectNextTriggerToAcquireSql` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.GetSelectNextTriggerToAcquireWithPreferredNodeOnlySql` | `GetSelectNextTriggerToAcquireSql` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.GetSelectNextTriggerToAcquireWithPreferredNodeSql` | `GetSelectNextTriggerToAcquireSql` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.GetStorableJobTypeName` | `new JobType(type).FullName` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.IsTriggerCurrentlyExecuting(conn, name, group)` | The same, with a `TriggerKey` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.SchedulerNameLiteral` | None: the name is a SQL parameter | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.SupportsExecutionGroupColumn` | None: the column is required | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.SupportsMisfireOriginalFireTimeColumn` | None: the column is required | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdAdoDelegate.SupportsPreferredNodeColumn` | None: the column is required | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdJobRunShellFactory` | None: internal | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdRowLockSemaphore` | `SelectForUpdateLockHandler` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `StdScheduler` | Resolve `IScheduler` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `StdSchedulerFactory` | `QuartzSchedulerBuilder.Create().UseProperties(properties)` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.AutoGenerateInstanceId` | `QuartzSchedulerOptions.GenerateInstanceId` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.ConfigurationSectionName` | None: use `IConfiguration` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.DefaultInstanceId` | `QuartzSchedulerOptions.DefaultInstanceId` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.GetDBConnectionManager` | Resolve `IDbProvider` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.GetDefaultScheduler` | Inject `IScheduler`, or keep the one you built | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.GetNamedConnectionString` | `DataSourceOptions.ConnectionStringName` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.GetSchedulerRepository` | Resolve `ISchedulerRepository` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.Initialize` | `QuartzSchedulerBuilder.UseProperties` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.Instantiate` | None | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.InstantiateType` | Register the type in the container | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.IsSupportedConfigurationKey` | The key `quartz.checkConfiguration` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.LoadType` | `ITypeLoader` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertiesFile` | None: the file is not read | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyCheckConfiguration` | Key `quartz.checkConfiguration` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyDataSourceConnectionString` | `DataSourceOptions.ConnectionString` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyDataSourceConnectionStringName` | `DataSourceOptions.ConnectionStringName` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyDataSourcePrefix` | `DataSourceOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyDataSourceProvider` | `DataSourceOptions.Provider` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyDbProvider` | The metadata argument of `UseGenericDatabase` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyDbProviderType` | `UseConnectionProvider<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyExecutionLimitPrefix` | `UseExecutionLimits` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyJobListenerPrefix` | `AddJobListener<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyJobStoreDbRetryInterval` | `AdoJobStoreOptions.DbRetryInterval` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyJobStoreLockHandlerPrefix` | `UseLockHandler<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyJobStoreLockHandlerType` | `UseLockHandler<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyJobStorePrefix` | `AdoJobStoreOptions` or `InMemoryJobStoreOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyJobStoreType` | `UseInMemoryStore`, `UsePersistentStore` or `UseJobStore` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyListenerType` | `AddJobListener<T>()` or `AddTriggerListener<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyObjectSerializer` | `UseSerializer<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyPluginPrefix` | `AddPlugin<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyPluginType` | `AddPlugin<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerBatchTimeWindow` | `QuartzSchedulerOptions.BatchTriggerAcquisitionFireAheadTimeWindow` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerContextPrefix` | `QuartzSchedulerOptions.Context` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerExporterPrefix` | None | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerExporterType` | None | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerIdleWaitTime` | `QuartzSchedulerOptions.IdleWaitTime` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerInstanceId` | `QuartzSchedulerOptions.InstanceId` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerInstanceIdGeneratorPrefix` | `UseInstanceIdGenerator<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerInstanceIdGeneratorType` | `UseInstanceIdGenerator<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerInstanceName` | `QuartzSchedulerOptions.InstanceName` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerInterruptJobsOnShutdown` | `QuartzSchedulerOptions.ShutdownJobInterruption` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerInterruptJobsOnShutdownWithWait` | `QuartzSchedulerOptions.ShutdownJobInterruption` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerJobFactoryPrefix` | `UseJobFactory<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerJobFactoryType` | `UseJobFactory<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerMakeSchedulerThreadDaemon` | None | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerMaxBatchSize` | `QuartzSchedulerOptions.MaxBatchSize` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerName` | None | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerProxy` | The `Quartz.HttpClient` package | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerProxyType` | The `Quartz.HttpClient` package | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerThreadName` | None | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertySchedulerTypeLoadHelperType` | `UseTypeLoader<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyTablePrefix` | `AdoJobStoreOptions.TablePrefix` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyThreadExecutor` | None | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyThreadExecutorType` | None | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyThreadPoolPrefix` | `ThreadPoolOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyThreadPoolType` | `UseThreadPool<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.PropertyTriggerListenerPrefix` | `AddTriggerListener<T>()` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.SystemPropertyAsInstanceId` | The value `SYS_PROP` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StdSchedulerFactory.ValidateConfiguration` | The key `quartz.checkConfiguration` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `StringExtensions` | None: internal | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap` | `JobDataMap` or `SchedulerContext` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.GetChar` | `Get<char>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.GetDateTime` | `Get<DateTime>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.GetGuid` | `Get<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.GetKeys` | `Keys` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.GetNullableGuid` | `TryGet<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.GetTimeSpan` | `Get<TimeSpan>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.TryGetChar` | `TryGet<char>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.TryGetDateTime` | `TryGet<DateTime>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.TryGetGuid` | `TryGet<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.TryGetNullableGuid` | `TryGet<Guid>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringKeyDirtyFlagMap.TryGetTimeSpan` | `TryGet<TimeSpan>` | [Jobs](https://www.quartz-scheduler.net/docs/4.x/upgrade/jobs/index.html.md) |
| `StringMatcher<T>` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `StringOperator` | In `Quartz` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `StructuredLoggingJobHistoryPlugin` | In `Quartz.Plugins.History` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `StructuredLoggingTriggerHistoryPlugin` | In `Quartz.Plugins.History` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `SystemPropertyInstanceIdGenerator` | The value `SYS_PROP` of `quartz.scheduler.instanceId` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `SystemTextJsonObjectSerializer` | In `Quartz.Impl` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `SystemTextJsonObjectSerializer.AddCalendarSerializer` | `SystemTextJsonSerializerRegistry` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `SystemTextJsonObjectSerializer.AddTriggerSerializer` | `SystemTextJsonSerializerRegistry` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `SystemTextJsonSerializerOptions` | `SystemTextJsonSerializerRegistry` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `SystemTime` | `TimeProvider` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TaskSchedulingThreadPool` | In `Quartz.Impl` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TaskSchedulingThreadPool.DefaultMaxConcurrency` | `ThreadPoolOptions.DefaultMaxConcurrency` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TaskSchedulingThreadPool.ThreadCount` | `MaxConcurrency` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TaskSchedulingThreadPool.ThreadPriority` | None | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TimeOfDay` | `TimeOnly` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TimeOfDay.Before` | The `<` operator | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TimeOfDay.HourAndMinuteOfDay` | `new TimeOnly(h, m)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TimeOfDay.HourMinuteAndSecondOfDay` | `new TimeOnly(h, m, s)` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TimeZoneConverterPlugin` | `UseTimeZoneConverter()` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `TimeZoneUtil` | `TimeZones` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TimeZoneUtil.ConvertTime` | `TimeZoneInfo.ConvertTime` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TimeZoneUtil.CustomResolver` | `TimeZones.AddResolver` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TimeZoneUtil.FindTimeZoneById` | `TimeZones.FindById` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TimeZoneUtil.GetUtcOffset` | `TimeZones.GetUtcOffset` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TriggerAcquireResult.JobType` | `JobTypeName` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TriggerAcquireResult.TriggerGroup` | `TriggerKey.Group` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TriggerAcquireResult.TriggerName` | `TriggerKey.Name` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TriggerDetailDto` | `ITrigger` | [HTTP API](https://www.quartz-scheduler.net/docs/4.x/upgrade/http-api/index.html.md) |
| `TriggerExtensions` | `TriggerConfiguratorExtensions` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TriggerFiredBundle` | In `Quartz.Extensibility`. An object initializer replaces the constructor | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TriggerFiredBundle.PrevFireTimeUtc` | `PreviousFireTimeUtc` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TriggerFiredResult` | In `Quartz.Extensibility` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TriggerListenerSupport` | `ITriggerListener` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `TriggerSerializer<T>` | In `Quartz.Serialization.Newtonsoft.Triggers` or `Quartz.Serialization.SystemTextJson.Triggers` | [Serialization](https://www.quartz-scheduler.net/docs/4.x/upgrade/serialization/index.html.md) |
| `TriggerStatus` | `StoredTriggerHeader` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `TriggerTimeComparator` | None: internal | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TriggerUtils` | `TriggerFireTimes` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TriggerUtils.ComputeEndTimeToAllowParticularNumberOfFirings` | `TriggerFireTimes.ComputeEndTimeForCount` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TriggerUtils.ComputeFireTimes` | `TriggerFireTimes.Compute` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TriggerUtils.ComputeFireTimesBetween` | `TriggerFireTimes.ComputeBetween` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `TriggerWrapper` | None: internal | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `UnableToInterruptJobException` | None: nothing throws it | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `UpdateLockRowSemaphore` | `UpdateRowLockHandler` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `UpdateLockRowSemaphoreMOT` | `SqlServerMemoryOptimizedUpdateRowLockHandler` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `ValidationException` | `SchedulingDataValidationException` | [Scheduler](https://www.quartz-scheduler.net/docs/4.x/upgrade/scheduler/index.html.md) |
| `WeeklyCalendar.SetDayExcluded` | `AddExcludedDay` or `RemoveExcludedDay` | [Schedules](https://www.quartz-scheduler.net/docs/4.x/upgrade/schedules/index.html.md) |
| `XMLSchedulingDataProcessor` | `UseXmlSchedulingConfiguration` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `XMLSchedulingDataProcessorPlugin` | `XmlSchedulingDataProcessorPlugin` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `XMLSchedulingDataProcessorPlugin.JobFile` | None: internal | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `XMLSchedulingDataProcessorPlugin.ProcessFile` | `FileUpdated` | [Listeners](https://www.quartz-scheduler.net/docs/4.x/upgrade/listeners/index.html.md) |
| `XmlSchedulingOptions` | `FileSchedulingOptions` | [Configuration](https://www.quartz-scheduler.net/docs/4.x/upgrade/configuration/index.html.md) |
| `ZeroSizeThreadPool` | In `Quartz.Impl` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |
| `ZeroSizeThreadPool.AvailableThreadCount` | `PoolSize` | [Stores](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md) |

## Sealed classes {#sealed}

You could derive from these on 3.x. Now the compiler reports `CS0509`, or `CS0506` for a member that is not virtual any more:

| Sealed in 4.x | Do this |
|---|---|
| The calendars, such as `HolidayCalendar` | Derive from `BaseCalendar`, or implement `ICalendar` |
| `DefaultThreadPool`, `ZeroSizeThreadPool` | Derive from `TaskSchedulingThreadPool`, or implement `IThreadPool` |
| `RAMJobStore` | Derive from [`DelegatingJobStore`](https://www.quartz-scheduler.net/docs/4.x/upgrade/job-stores/index.html.md#subclasses-of-a-shipped-store) |
| `LoggingJobHistoryPlugin`, `LoggingTriggerHistoryPlugin`, the XML plugin | Implement `ISchedulerPlugin`. To change where the history goes, pass an `ILogger` |
| `JobChainingJobListener` | Implement `IJobListener` and forward to one |
| `JobExecutionContextImpl` | Implement `IJobExecutionContext` |
| The trigger persistence delegates | Derive from `SimplePropertiesTriggerPersistenceDelegateBase` |
| `JobExecutionException`, `ObjectAlreadyExistsException`, `LockException` and other exceptions | Throw your own exception around it |
| Builders, matchers, `JobDataMap`, `CronExpression` | Write an extension method |

The trigger classes, such as `CronTriggerImpl`, are still open.

## Names that collide {#collisions}

These types are new in the namespace `Quartz`. If another library or your own code has the same name, the compiler reports `CS0104`:

| Name | Also in |
|---|---|
| `RetryPolicy` | Polly and other resilience libraries |
| `JsonSerializationException` | Newtonsoft.Json |
| `QuartzSchedulerOptions` | MassTransit |
| `TimeRange`, `MonthDay`, `PagedResult<T>`, `PagedQuery`, `ThreadPoolOptions`, `DataSourceOptions`, `JobType`, `SchedulerStatus` | Often your own code |

Say which one you mean at the top of the file: `using RetryPolicy = Polly.Retry.RetryPolicy;`.

## Parameter names {#parameters}

Short parameter names were spelled out. This matters only for named arguments (`CS1739`): `cal` is `calendar`, `calName` is `calendarName`, `schedName` is `schedulerName`, `tz` and `timezone` are `timeZone`.

## Old names in settings and data {#old-names}

A 3.x type name in a `….type` key or in the column `JOB_CLASS_NAME` still works, such as `Quartz.Job.SendMailJob, Quartz.Jobs`. Quartz logs a warning until you write the new name there. This covers the renamed namespaces, stores, lock handlers and plugins of Quartz. For your own classes, declare [an alias](https://www.quartz-scheduler.net/docs/4.x/jobs/rename/index.html.md).

## Next

- [Upgrade from 3.x](https://www.quartz-scheduler.net/docs/4.x/upgrade/index.html.md)
- [Behavior that changes silently](https://www.quartz-scheduler.net/docs/4.x/upgrade/behavior/index.html.md)

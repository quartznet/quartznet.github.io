# Miscellaneous Features

> Quartz.NET 3.x, the previous version. The current one: https://www.quartz-scheduler.net/docs/4.x/index.html.md Plug-ins, job factories and the ready-made jobs that ship with Quartz.NET 3.x.


## Plug-Ins

The `ISchedulerPlugin` interface plugs additional functionality into Quartz.

The plugins that ship with Quartz are in the `Quartz.Plugins` namespace. They auto-schedule jobs at scheduler startup, log a history of job and trigger events, and shut the scheduler down cleanly when the virtual machine exits.

## JobFactory

When a trigger fires, the Scheduler's JobFactory instantiates the associated Job. The default JobFactory activates a new instance of the job class. Write your own, for example, to have your application's IoC or DI container create and initialize the job instance.

See the `IJobFactory` interface and the `IScheduler.JobFactory` setter property.

:::tip
Since Quartz 3.1 there is [built-in Microsoft Dependency Injection integration](https://www.quartz-scheduler.net/docs/3.x/packages/microsoft-di-integration/index.html.md), which also lets you use other IoC containers.
:::

## 'Factory-Shipped' Jobs

The [Quartz.Jobs NuGet package](https://www.nuget.org/packages/Quartz.Jobs) has utility jobs, in the `Quartz.Jobs` namespace, for tasks such as sending e-mails and invoking remote objects.

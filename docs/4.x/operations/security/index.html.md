# Secure the dashboard, HTTP API and MCP

> Quartz.NET 4.x, the current version. Decide who may see your schedulers, what they may do there, and what is recorded.


Whoever can change jobs can run code in your app. Put the dashboard, the HTTP API and the MCP endpoint (4.9 and later) behind authentication, and give each caller a role. One policy serves all three:

```csharp title="Program.cs"
builder.Services.AddAuthorizationBuilder()
    // People, signed in with the application's own scheme
    .AddPolicy("QuartzVisitors", policy => policy.RequireAuthenticatedUser())
    // Scripts and AI agents, with a bearer token only
    .AddPolicy("QuartzMachines", policy => policy
        .AddAuthenticationSchemes("Bearer")
        .RequireAuthenticatedUser())
    // What each of them may do
    .AddPolicy("QuartzRoles", policy => policy.RequireSchedulerRoles(roles =>
    {
        roles.Viewers.Add("ops-readonly");
        roles.Operators.Add("ops-oncall");
        roles.Administrators.Add("ops-admin");
    }));

builder.Services.AddQuartzDashboard(options =>
{
    options.AuthorizationPolicy = "QuartzVisitors";
    options.OperationAuthorizationPolicy = "QuartzRoles";
});
builder.Services.AddQuartzHttpApi(options =>
    options.OperationAuthorizationPolicy = "QuartzRoles");
builder.Services.AddQuartzMcp(options =>
    options.OperationAuthorizationPolicy = "QuartzRoles");
```

```csharp
app.UseAuthentication();
app.UseAuthorization();
app.UseAntiforgery();

app.MapQuartzDashboard();
app.MapQuartzHttpApi().RequireAuthorization("QuartzMachines");
app.MapQuartzMcp().RequireAuthorization("QuartzMachines");
```

Your app brings the authentication: a sign-in for people, and a bearer scheme for machines. Quartz adds none. The [dashboard container](https://www.quartz-scheduler.net/docs/4.x/dashboard/host/index.html.md) has its own sign-in.

The app does not start when one of the three is mapped without a rule for who may use it. A `FallbackPolicy` of your app counts as a rule. If you really want it open, say so with `AllowAnonymous()`.

:::caution[No cookies for the HTTP API and MCP]
A browser sends a cookie by itself, so any page an operator visits could shut down your scheduler. Use a bearer token or an API key header.
:::

## The layers

Each layer narrows what the one before it allows:

| Setting | Decides | Default |
|---|---|---|
| `RequireAuthorization()`, or `AuthorizationPolicy` on the dashboard | Who gets in | None, and the app does not start |
| `SchedulerAuthorizationPolicy` | Which schedulers they see | All |
| `OperationAuthorizationPolicy` (4.8 and later) | What they may do | Everything |
| `ReadOnly` | Whether anyone may change something | `false`, but `true` for MCP |
| `IsJobTypeAllowed` (4.1 and later) | Which job classes may be named | All |

The options are set per surface: `QuartzDashboardOptions`, `QuartzHttpApiOptions` and `QuartzMcpOptions`. To allow changes over MCP, set its `ReadOnly` to `false`. It has no `IsJobTypeAllowed`, because it cannot add jobs. A read-only dashboard does not make the HTTP API read-only.

## Operator roles

`RequireSchedulerRoles` maps the roles of your app to three levels. Each includes the ones above it in this table:

| Role | May do | Operations |
|---|---|---|
| `View` | Read everything | Every `GET`, and `FetchJobs`, `FetchTriggers`, `FetchJobRunStatuses`, `FetchTriggerRunStatuses`, `FetchJobHealth` |
| `Operate` | Start, pause and run what exists | `Start`, `Standby`, `PauseAll`, `ResumeAll`, `PauseJob`, `PauseJobs`, `PauseJobKeys`, `ResumeJob`, `ResumeJobs`, `ResumeJobKeys`, `PauseTrigger`, `PauseTriggers`, `PauseTriggerKeys`, `ResumeTrigger`, `ResumeTriggers`, `ResumeTriggerKeys`, `ResetTriggerFromErrorState`, `ResetTriggerKeysFromErrorState`, `InterruptJob`, `InterruptJobInstance`, `BackfillTrigger`, `TriggerJob` |
| `Administer` | Add, change and delete | `Shutdown`, `Clear`, `SetExecutionLimits`, `ClearExecutionLimits`, `AddJob`, `DeleteJob`, `DeleteJobs`, `DeleteJobsByGroup`, `ScheduleJob`, `ScheduleJobs`, `UnscheduleJob`, `UnscheduleJobs`, `UnscheduleJobsByGroup`, `RescheduleJob`, `UpdateTriggerDetails`, `AddCalendar`, `DeleteCalendar` |
| `Administer` | Run a job with other data | `TriggerJob` with job data |

- A caller with none of the roles can do nothing, not even read.
- The dashboard hides what a visitor may not do. The HTTP API answers `403`, and `401` to a caller who is not signed in.
- An operator cannot supply job data, because a job such as `NativeJob` reads the command it runs from there.

Move a single operation to another level by its name:

```csharp
policy.RequireSchedulerRoles(roles =>
{
    roles.Operators.Add("ops-oncall");
    roles.Administrators.Add("ops-admin");

    // Whoever is on call may also change a schedule
    roles.Operations["RescheduleJob"] = SchedulerAccess.Operate;
});
```

Reads cannot be moved, and neither can `TriggerJob` with data.

## Separate the schedulers of several tenants

`SchedulerAuthorizationPolicy` is asked about each scheduler. Write the rule as an authorization handler:

```csharp
public sealed class SchedulerOwner : IAuthorizationRequirement;

public sealed class SchedulerOwnerHandler
    : AuthorizationHandler<SchedulerOwner, SchedulerResource>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        SchedulerOwner requirement,
        SchedulerResource resource)
    {
        // Scheduler names ignore case
        string? tenant = context.User.FindFirstValue("tenant");
        if (string.Equals(
            tenant, resource.SchedulerName, StringComparison.OrdinalIgnoreCase))
        {
            context.Succeed(requirement);
        }

        return Task.CompletedTask;
    }
}
```

```csharp title="Program.cs"
builder.Services.AddSingleton<IAuthorizationHandler, SchedulerOwnerHandler>();
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("SchedulerOwner", policy => policy
        .AddRequirements(new SchedulerOwner()));

builder.Services.AddQuartzDashboard(options =>
    options.SchedulerAuthorizationPolicy = "SchedulerOwner");
builder.Services.AddQuartzHttpApi(options =>
    options.SchedulerAuthorizationPolicy = "SchedulerOwner");
```

Lists leave out the schedulers a caller may not see. A direct request gets `403`, whether or not the scheduler exists. For a scheduler in [another process](https://www.quartz-scheduler.net/docs/4.x/dashboard/remote/index.html.md), `resource.Target` says which one.

For a different role on each scheduler, name such a policy in `OperationAuthorizationPolicy`. The handler then also gets `resource.Operation`, and the level it needs in `resource.Access`. To keep the logs of the runs from someone, refuse `GetExecution` and `GetFireInstanceLog` there.

:::caution[Dashboard pages in your own layout]
When the dashboard runs inside [your own Blazor app](https://www.quartz-scheduler.net/docs/4.x/dashboard/embed/index.html.md#who-may-open-the-pages), the page of a forbidden scheduler shows no message. Its data stays protected.
:::

## Limit the job classes

An administrator can name any job class your app can load, including `NativeJob`, which starts programs. Allow only your own:

```csharp
static bool IsOurs(string jobType) =>
    jobType.StartsWith("Acme.Jobs.", StringComparison.Ordinal);

builder.Services.AddQuartzDashboard(options => options.IsJobTypeAllowed = IsOurs);
builder.Services.AddQuartzHttpApi(options => options.IsJobTypeAllowed = IsOurs);
```

The function gets the name as the caller wrote it, with or without the assembly. Compare a namespace prefix, not whole names.

## Protect the browser

| Risk | What to do |
|---|---|
| Another site shows your dashboard in a frame and tricks an operator into clicking | Send the header below |
| A page on another site calls the HTTP API (4.9 and later) | List the allowed origins |
| Too many requests, or very large ones | Use the rate limiter of ASP.NET Core, and keep [`MaxPageSize`](https://www.quartz-scheduler.net/docs/4.x/http-api/index.html.md) set. Quartz only limits [changes over MCP](https://www.quartz-scheduler.net/docs/4.x/mcp/index.html.md) |

```csharp
app.Use(async (context, next) =>
{
    context.Response.Headers.ContentSecurityPolicy = "frame-ancestors 'none'";
    await next(context);
});
```

```csharp
builder.Services.AddQuartzHttpApi(options =>
    options.AllowedOrigins.Add("https://ops.example.com"));
```

Once `AllowedOrigins` has an entry, a request with any other `Origin` header gets `403`. Scripts send no such header and are not affected. MCP has the same option, and refuses every `Origin` while it is empty.

## Record who changed what

Every change is logged with the name of the user:

| Surface | Done | Refused |
|---|---|---|
| HTTP API | `9007` | `9005`, `9009` |
| MCP | `9500` | `9501` |
| Dashboard | [Action log](https://www.quartz-scheduler.net/docs/4.x/dashboard/history/index.html.md) | `9118` and the action log |

To keep your own record, or to refuse a change for a reason of your own, add an auditor (4.10 and later). It is asked before each change on all three surfaces:

```csharp
public sealed class ChangeAuditor(IAuditTrail trail) : IOperatorActionAuditor
{
    // Before the change. If this throws, the change is refused.
    public async ValueTask<OperatorActionDecision> Authorize(
        OperatorAction action,
        CancellationToken cancellationToken = default)
    {
        if (action.User.IsInRole("shared-account"))
        {
            return OperatorActionDecision.Refuse("sign in as yourself");
        }

        await Append(action, "Asked", cancellationToken);
        return OperatorActionDecision.Allow();
    }

    // After it: Done, NotApplied, Refused or Failed
    public ValueTask Record(
        OperatorAction action,
        OperatorActionOutcome outcome,
        CancellationToken cancellationToken = default)
    {
        return Append(action, outcome.Result.ToString(), cancellationToken);
    }

    private ValueTask Append(
        OperatorAction action, string result, CancellationToken cancellationToken)
    {
        return trail.Append(
            action.User.Identity?.Name,
            action.Operation,
            action.SchedulerName,
            result,
            cancellationToken);
    }
}
```

```csharp title="Program.cs"
builder.Services.AddScoped<IOperatorActionAuditor, ChangeAuditor>();
```

- It is not asked about reads, or about changes that `ReadOnly` refuses.
- On the dashboard, the scope of a service lives as long as the browser tab. Use an `IDbContextFactory<T>` and not a `DbContext`.
- `action.RequestedBy` is what the caller of the HTTP API wrote. `action.User` is who they are.

## Keep secrets out of job data

Every role can read job data, exception messages and [recorded inputs](https://www.quartz-scheduler.net/docs/4.x/operations/history/index.html.md#run-a-failed-job-again) on the dashboard and over the HTTP API. Keep passwords in your configuration or a key vault, and put only their name in the job data. MCP never returns job data.

For values that are in the job data all the same, name their keys (4.11 and later). They are then shown as `••••••`:

```csharp
string[] secrets = ["*password*", "*secret*", "*token*", "*connectionstring*"];

builder.Services.AddQuartzDashboard(options => options.MaskedJobDataKeys.AddRange(secrets));
builder.Services.AddQuartzHttpApi(options => options.MaskedJobDataKeys.AddRange(secrets));
```

`*` stands for any text and `?` for one character. Case is ignored. The list is empty by default, and the app does not start with a blank pattern in it. In a recorded input, the JSON properties whose names match are hidden.

Whoever may change job data can read it. The dashboard is stricter, because its pages end up on shared screens:

| Surface | Who gets the real value |
|---|---|
| Dashboard | Nobody. There is no button that reveals it |
| HTTP API | Callers with `Administer`, unless the API is `ReadOnly` |
| [Agent](https://www.quartz-scheduler.net/docs/4.x/dashboard/agent/index.html.md) | The dashboard it connects to, if the agent accepts changes of job data from it |
| MCP | Nobody. It returns the keys only |

:::caution[Without operator roles, the HTTP API hides nothing]
When `OperationAuthorizationPolicy` is not set, every caller counts as an administrator and gets the real values. Only a `ReadOnly` API hides them then.
:::

If you move `RescheduleJob`, `UpdateTriggerDetails` or another operation that writes job data to `Operate`, operators still get `••••••`. The HTTP API answers `400` to a change that has `••••••` as the value of such a key, so a program that reads a trigger and sends it back cannot overwrite the value.

These are never hidden:

- Exception messages, log lines and run summaries
- The entries of a dictionary in the job data, unless the key of the dictionary itself matches
- The scheduler context
- Keys that match no pattern, and the keys of Quartz itself, which start with `QRTZ_`

Leave `IncludeStackTraceInProblemDetails` off in production. It adds stack traces to the errors of the HTTP API.

## Next

- [Set up the dashboard](https://www.quartz-scheduler.net/docs/4.x/dashboard/index.html.md)
- [Set up the HTTP API](https://www.quartz-scheduler.net/docs/4.x/http-api/index.html.md)
- [MCP endpoint](https://www.quartz-scheduler.net/docs/4.x/mcp/index.html.md)
- [Connect workers with the agent](https://www.quartz-scheduler.net/docs/4.x/dashboard/agent/index.html.md): tokens between processes

---
id: xtk-workflow
title: "xtk:workflow methods"
kind: soap
build: "7 (9421)"
summary: "Start, pause, stop and signal workflows, run templates, answer approval tasks, and helpers used by the workflow editor."
apis: [xtk:workflow#CrmMscrmTestImportActivity_V1, xtk:workflow#CrmSfdcTestImportActivity_V1, xtk:workflow#SetCrmDataMgtImportExtension, xtk:workflow#SetCrmDataMgtExportExtension, xtk:workflow#SetCrmDataMgtRemotelyDeletedExtension, xtk:workflow#SetCrmDataMgtDeleteRemoteExtension, xtk:workflow#SetWebexImportExtension, xtk:workflow#readSurveySchema, xtk:workflow#describeWSDL, xtk:workflow#generateSOAPCode, xtk:workflow#Start, xtk:workflow#Pause, xtk:workflow#Stop, xtk:workflow#Kill, xtk:workflow#Restart, xtk:workflow#Cleanup, xtk:workflow#Simulate, xtk:workflow#Wakeup, xtk:workflow#WakeupTask, xtk:workflow#RestartTask, xtk:workflow#DeleteResult, xtk:workflow#Execute, xtk:workflow#ExecuteInstance, xtk:workflow#GetValidationParameters, xtk:workflow#Reply, xtk:workflow#StartWithParameters, xtk:workflow#SimulateWithParameters, xtk:workflow#SpawnWithParameters, xtk:workflow#SpawnWithParametersEx, xtk:workflow#Spawn, xtk:workflow#PostEvent, xtk:workflow#GetLogin, xtk:workflow#SetLogin]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/workflow.xml
  - datakit/xtk/eng/srcSchema/workflow.xml
  - datakit/nms/eng/package/campaign.xml:2115
  - datakit/nms/eng/js/powerBooster.js:110
  - datakit/nms/eng/js/campaign.js:150
  - datakit/nms/eng/js/messageCenter.js:1993
---

# xtk:workflow methods

Start, pause, stop and signal workflows, run templates, answer approval tasks, and helpers used by the workflow editor.

The `xtk:workflow` schema stores workflows and workflow templates: their activities, transitions and status. You call most methods on the schema with the ID or the internal name of a workflow:

```js
xtk.workflow.Start("cusImport");
```

## What happens when you send a command

Start, pause, stop and restart are requests. The workflow server processes them later, so the workflow has often not changed yet when the call returns. The `@state` attribute of the workflow shows where it is:

| `@state` | Meaning |
|---|---|
| 0 | being edited |
| 9 | start in simulation mode requested |
| 10, 11 | start requested, started |
| 12, 13, 14 | pause requested, paused, resume requested |
| 15, 16 | stop requested, stop in progress |
| 17, 18 | restart requested, restarting |
| 20 | finished |

## Control a workflow

| Method | Effect on a running workflow |
|---|---|
| `Pause` | suspends it; `Start` resumes it |
| `Stop` | asks the workflow server to stop it |
| `Kill` | stops it without conditions |
| `Restart` | a stop followed by a start |
| `Wakeup`, `WakeupTask` | runs waiting tasks now; the workflow keeps running |
| `PostEvent` | sends an event into it |

### Start
Starts a workflow, or resumes a suspended one.

```js
xtk.workflow.Start(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Pause
Suspends a running workflow. Events sent with `PostEvent` wait in a queue until it is resumed.

```js
xtk.workflow.Pause(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Stop
Stops a running workflow in the normal way.

```js
xtk.workflow.Stop(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Kill
Stops a workflow unconditionally. Use it when `Stop` does not work. This can happen when the workflow or one of its tasks is tied to a server (affinity) and no workflow server handles that affinity any more. The workflow then stays in "Stop requested". Adobe's code also calls `Kill` before it changes or disables a workflow.

```js
xtk.workflow.Kill(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Restart
Stops and then starts the workflow. Adobe's upgrade scripts use it so that technical workflows pick up changes.

```js
xtk.workflow.Restart(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Run and schedule tasks

### Wakeup
Processes all pending tasks now. For example, a scheduled workflow runs at once and does not wait for its time.

```js
xtk.workflow.Wakeup(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### WakeupTask
Like `Wakeup`, for some pending tasks only. Give a task identifier or an activity name and leave the other one as `""`. If both are empty, all pending tasks are processed.

```js
xtk.workflow.WakeupTask(workflowId, taskIdentifier, activityName)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | ID or internal name of the workflow. |
| `taskIdentifier` | string | `@taskIdentifier` of the task, or `""`. |
| `activityName` | string | Name of the activity, or `""`. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

> **Trap:** `@taskIdentifier` can still be 0 right after a task is created. Adobe's code checks for 0, waits and reads it again.

### RestartTask
Runs finished tasks of an activity again.

```js
xtk.workflow.RestartTask(workflowId, activityName)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |
| `activityName` | string | Name of activity(ies) to restart |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### DeleteResult
Deletes the result data of one or more activities.

```js
xtk.workflow.DeleteResult(workflowId, activityName)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |
| `activityName` | string | Name of activity(ies) whose results you want to erase |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Cleanup
Purges the history: processed events, finished and failed tasks, and log messages. It also removes the progress display of a finished workflow. It does not change how the workflow behaves.

```js
xtk.workflow.Cleanup(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Send an event

### PostEvent
Sends an event out of one activity, usually an "External signal" activity. The activities after it can read the variables as `vars.name`.

- The workflow must be started. If it is not, the server writes an error to the log of the target workflow. Your script gets no result.
- If the workflow is suspended, the event waits until you resume it.
- The call returns before the event is processed.
- The activity does not need to have a task in progress.

```js
xtk.workflow.PostEvent(workflowId, activity, transition, parameters, complete)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | ID or internal name of the workflow. |
| `activity` | string | Name of the activity that sends the event. |
| `transition` | string | Name of the transition to activate. `""` uses the first valid one (expiry transitions are ignored). |
| `parameters` | XML element | A `<variables/>` element whose attributes become variables, or `""`. |
| `complete` | boolean | `true` also finishes all pending tasks of the activity. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Start with parameters and from templates

The `parameters` argument is one element named `variables`, with attributes only. Scripts in the workflow read them as `instance.vars.name`.

`Spawn` methods create a **new workflow** from a template on each call and start it. They return its ID. Keep the ID if you want to control that workflow later.

### StartWithParameters
Starts an existing workflow and sets its instance variables. The call returns before the workflow has started. Pass `<variables/>` if you have nothing to send.

```js
xtk.workflow.StartWithParameters(workflowId, parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |
| `parameters` | XML element | Not described by Adobe. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### SimulateWithParameters
Same, in simulation mode.

```js
xtk.workflow.SimulateWithParameters(workflowId, parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |
| `parameters` | XML element | Not described by Adobe. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Simulate
Starts a workflow in simulation mode, without parameters.

```js
xtk.workflow.Simulate(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### SpawnWithParameters
Creates a workflow from a template and calls `StartWithParameters` on it. It runs with your operator account, unless the template has its own execution login.

```js
xtk.workflow.SpawnWithParameters(workflowId, parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow template. |
| `parameters` | XML element | Not described by Adobe. |

**Returns:** `instanceId` (number): Identifier of the instance created from the template.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### SpawnWithParametersEx
Same, with a flag to start the new workflow in simulation mode.

```js
xtk.workflow.SpawnWithParametersEx(workflowId, simulation, parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow template. |
| `simulation` | boolean | If true, the newly created wotkflow is started in simulation mode. |
| `parameters` | XML element | Not described by Adobe. |

**Returns:** `instanceId` (number): Identifier of the instance created from the template.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Spawn
Creates a workflow from a template, merges an XML patch into it, then starts it with your operator account. Use the patch to change activity settings. Pass `<workflow/>` or `""` for no change.

```js
xtk.workflow.Spawn(workflowId, patch)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow template. |
| `patch` | XML element | Not described by Adobe. |

**Returns:** `instanceId` (number): Identifier of the instance created from the template.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Run immediately

`Execute` and `ExecuteInstance` run the workflow at once and wait until it ends. No use of them was found in Adobe's shipped code, so test before you rely on them.

### Execute
```js
xtk.workflow.Execute(workflowId, simulationMode, keepResult, logSQL)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |
| `simulationMode` | boolean | Execution simulation. |
| `keepResult` | boolean | Keep interim results. |
| `logSQL` | boolean | Is it necessary to save a trace of SQL orders? |

**Returns:** `workflow` (XML element): The execution result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### ExecuteInstance
Called on a workflow object, not on the schema.

```js
workflow.ExecuteInstance(simulationMode, keepResult, logSQL)
```

| Parameter | Type | Description |
|---|---|---|
| `simulationMode` | boolean | Execution simulation. |
| `keepResult` | boolean | Keep interim results. |
| `logSQL` | boolean | Is it necessary to save a trace of SQL orders? |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

## Approval tasks and execution account

### GetValidationParameters
Returns the details of a pending approval task: title, dates, status, who answered, and whether the current operator can answer (`canReply`).

```js
xtk.workflow.GetValidationParameters(workflowId, taskIdentifier)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |
| `taskIdentifier` | string | Not described by Adobe. |

**Returns:** `content` (XML document).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Reply
Answers an approval task. The current operator must be in the group assigned to the task.

```js
xtk.workflow.Reply(workflowId, taskIdentifier, response, choice)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | ID or internal name of the workflow. |
| `taskIdentifier` | string | `@taskIdentifier` of the approval task. |
| `response` | string | Comment of the answer. |
| `choice` | string | Name of the transition to activate. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetLogin
Returns the account that the workflow runs with. The ID is 0 and the strings are empty if none is set.

```js
xtk.workflow.GetLogin(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |

**Returns:** an array with `id` (number), `login` (string), `cs` (string).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### SetLogin
Sets the account that the workflow runs with, instead of the operator who starts it. Pass `""` to remove it. A duplicated workflow does not keep this account.

```js
xtk.workflow.SetLogin(workflowId, login)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Identifier or internal name of the workflow. |
| `login` | string | Not described by Adobe. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Workflow editor helpers

The console calls these methods while you set up an activity. They are JavaScript library functions that receive the activity XML. Adobe's official reference does not describe them, and their arguments can change. Test before you rely on them.

### CRM, Webex and survey activities

`Crm...TestImportActivity_V1` raises an error if the import settings are invalid. The `Set...Extension` methods return an updated copy of the activity, with error or information messages.

### CrmMscrmTestImportActivity_V1
```js
xtk.workflow.CrmMscrmTestImportActivity_V1(inActivity)
```

| Parameter | Type | Description |
|---|---|---|
| `inActivity` | XML element | Input parameter containing the current activity |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/mscrmConnector.js`  
**Evidence:** **undocumented**, schema

### CrmSfdcTestImportActivity_V1
```js
xtk.workflow.CrmSfdcTestImportActivity_V1(inActivity)
```

| Parameter | Type | Description |
|---|---|---|
| `inActivity` | XML element | Input parameter containing the current activity |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/sfdcConnector.js`  
**Evidence:** **undocumented**, schema

### SetCrmDataMgtImportExtension
```js
xtk.workflow.SetCrmDataMgtImportExtension(inActivity)
```

| Parameter | Type | Description |
|---|---|---|
| `inActivity` | XML element | Input parameter containing the current activity |

**Returns:** an array with `outActivity` (XML element): Output parameter containing the activity to use to replace the current activity, `infoMsg` (string): Information message, `errorMsg` (string): Error message.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/connectorDataMgt.js`  
**Evidence:** **undocumented**, schema

### SetCrmDataMgtExportExtension
```js
xtk.workflow.SetCrmDataMgtExportExtension(inActivity, targetSchema)
```

| Parameter | Type | Description |
|---|---|---|
| `inActivity` | XML element | Input parameter containing the current activity |
| `targetSchema` | XML element | Input transition DOM schema |

**Returns:** an array with `outActivity` (XML element): Output parameter containing the activity to use to replace the current activity, `infoMsg` (string): Information message, `errorMsg` (string): Error message.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/connectorDataMgt.js`  
**Evidence:** **undocumented**, schema

### SetCrmDataMgtRemotelyDeletedExtension
```js
xtk.workflow.SetCrmDataMgtRemotelyDeletedExtension(inActivity)
```

| Parameter | Type | Description |
|---|---|---|
| `inActivity` | XML element | Input parameter containing the current activity |

**Returns:** an array with `outActivity` (XML element): Output parameter containing the activity to use to replace the current activity, `errorMsg` (string): Error message.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/connectorDataMgt.js`  
**Evidence:** **undocumented**, schema

### SetCrmDataMgtDeleteRemoteExtension
```js
xtk.workflow.SetCrmDataMgtDeleteRemoteExtension(inActivity, targetSchema)
```

| Parameter | Type | Description |
|---|---|---|
| `inActivity` | XML element | Input parameter containing the current activity |
| `targetSchema` | XML element | Input transition DOM schema |

**Returns:** an array with `outActivity` (XML element): Output parameter containing the activity to use to replace the current activity, `errorMsg` (string): Error message.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/connectorDataMgt.js`  
**Evidence:** **undocumented**, schema

### SetWebexImportExtension
```js
xtk.workflow.SetWebexImportExtension(inActivity)
```

| Parameter | Type | Description |
|---|---|---|
| `inActivity` | XML element | Input parameter containing the current activity |

**Returns:** an array with `outActivity` (XML element): Output parameter containing the activity to use to replace the current activity, `errorMsg` (string): Error message.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/webex.js`  
**Evidence:** **undocumented**, schema

### readSurveySchema
Returns the activity enriched with the survey schema.

```js
xtk.workflow.readSurveySchema(activity)
```

| Parameter | Type | Description |
|---|---|---|
| `activity` | XML element | Current activity |

**Returns:** `enrichedActivity` (XML element): Enriched activity.  
**Call on:** the schema (static)  
**Implemented in:** `nms:wkfSurvey.js`  
**Evidence:** **undocumented**, schema

### SOAP web service helpers

`describeWSDL` reads a WSDL from a URL and describes its calls. `generateSOAPCode` turns one of those descriptions into script code.

### describeWSDL
```js
xtk.workflow.describeWSDL(wdslURL)
```

| Parameter | Type | Description |
|---|---|---|
| `wdslURL` | string | URL of the WSDL |

**Returns:** `simplifiedDescription` (XML element): Description of available calls.  
**Call on:** the schema (static)  
**Implemented in:** `nms:federatedDataAccess.js`  
**Evidence:** **undocumented**, schema

### generateSOAPCode
```js
xtk.workflow.generateSOAPCode(apiCallDescription)
```

| Parameter | Type | Description |
|---|---|---|
| `apiCallDescription` | XML element | Selected API |

**Returns:** `apiCalls` (XML element): Call prototype.  
**Call on:** the schema (static)  
**Implemented in:** `nms:federatedDataAccess.js`  
**Evidence:** **undocumented**, schema

## Examples

Send a signal with data. The workflow `cusOrders` must be started and have an external signal activity named `signal`.

```js
var data = <variables orderId="1234" email="ann@example.com"/>;
xtk.workflow.PostEvent("cusOrders", "signal", "", data, false);
```

Start a new workflow from a template and keep its ID:

```js
var id = xtk.workflow.SpawnWithParameters("cusExportTemplate",
  <variables fileName="orders.csv"/>);
logInfo("Created workflow " + id);
```

Stop a workflow only if it has not finished:

```js
var wkf = xtk.queryDef.create(
  <queryDef schema="xtk:workflow" operation="get">
    <select><node expr="@state"/></select>
    <where><condition expr="@internalName = 'cusImport'"/></where>
  </queryDef>).ExecuteQuery();

if (wkf.@state != 20)
  xtk.workflow.Stop("cusImport");
```

Run a waiting scheduler now:

```js
xtk.workflow.WakeupTask("cusImport", "", "scheduler");
```

## See also

[xtk:queryDef methods](xtk-queryDef.md), [xtk:job methods](xtk-job.md)

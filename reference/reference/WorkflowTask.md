---
id: WorkflowTask
title: "WorkflowTask (the task object in workflow scripts)"
kind: class
build: "7 (9421)"
summary: "The current workflow task, used to activate transitions, finish the task and schedule the next run."
apis: [WorkflowTask.setCompleted, WorkflowTask.doneTransition, WorkflowTask.errorTransition, WorkflowTask.incomingTransitionByType, WorkflowTask.incomingTransitionByName, WorkflowTask.incomingTransitions, WorkflowTask.transitionByType, WorkflowTask.transitionByName, WorkflowTask.transitions, WorkflowTask.postEvent, WorkflowTask.wait, WorkflowTask.setNextProcessingDate, WorkflowIncomingTransition.tableName]
documented: partly
available_in: [Workflow]
not_available_in: [JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/olapCube.js:80
  - datakit/nms/eng/package/lineV2.xml:667
  - datakit/nms/eng/package/core.xml:7893
  - datakit/crm/eng/js/connector.js:1593
  - nlserver JSWorkflowContext::DefineTask
  - nlserver TaskMethods
---

# WorkflowTask (the task object in workflow scripts)

The current workflow task, used to activate transitions, finish the task and schedule the next run.

In a workflow script, the global `task` is the running task. The signatures below write it as `workflowTask`.

## Where it works

| Context | Available | Note |
|---|---|---|
| Workflow | yes |  |
| JSSP | no |  |
| Web app | no |  |
| SOAP method | no |  |
| Content management | no |  |
| Typology rule | no |  |
| Delivery properties | no |  |
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## task, vars and instance

| Object | What it holds |
|---|---|
| `vars` | Variables that came with the incoming event. Scripts set `vars.tableName`, `vars.recCount` and similar here for the next activities. |
| `instance.vars` | Variables of the whole workflow instance. All activities see them. Start parameters arrive here. |
| `task` | The task itself: the methods below and the fields of the task record, such as `task.taskIdentifier`. |
| `activity` | Settings of the activity that the task runs. |

According to the server binary, `task.vars` also exists and is filled separately from `vars`. No use of it was found in Adobe's scripts, so use `vars`. The binary also defines an `events` array, with one entry per event of the task, each with its own `vars`.

The official docs list `getEventFromTransition`. It does not exist in this build.

## Activating transitions

A transition is only an object to pass to `postEvent`. The methods that look for one return `null` when there is none. Check for that before you post.

### postEvent

```js
task.postEvent(transition)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `transition` | object | yes |  | A transition from one of the methods below. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The official docs say the next activity receives the variables of the task. Set your `vars` values before you post. Posting does not finish the task.

### transitionByName

```js
task.transitionByName(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Internal name of the transition, not its label. |

**Returns:** WorkflowTransition or null. The outgoing transition with this name.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### transitionByType

```js
task.transitionByType(type)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `type` | string | yes |  | Type of the transition, such as `"result"`. |

**Returns:** WorkflowTransition or null. The first outgoing transition of this type.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### doneTransition

```js
task.doneTransition()
```

**Returns:** WorkflowTransition or null. The first transition of type `done`.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### errorTransition

```js
task.errorTransition()
```

**Returns:** WorkflowTransition or null. The first transition of type `error`.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The official "Return value" text says "done" here. The binary looks for `error`.

Optional transitions can be turned off. Adobe's code tests `activity.transitions.done.enabled` or `activity.transitions.error.enabled` before it posts.

### transitions

```js
task.transitions()
```

**Returns:** WorkflowTransitionList. The outgoing transitions, in the order they are defined.  
**Evidence:** official documentation, server binary

## Incoming transitions

These three methods are undocumented. No use was found in Adobe's code, so test before you rely on them.

### incomingTransitionByName

```js
task.incomingTransitionByName(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Internal name of the transition. |

**Returns:** WorkflowIncomingTransition or null. The incoming transition with this name.  
**Evidence:** **undocumented**, server binary

### incomingTransitionByType

```js
task.incomingTransitionByType(type)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `type` | string | yes |  | Type of the transition. |

**Returns:** WorkflowIncomingTransition or null. The first incoming transition of this type.  
**Evidence:** **undocumented**, server binary

### incomingTransitions

```js
task.incomingTransitions()
```

**Returns:** WorkflowTransitionList. A transition list.  
**Evidence:** **undocumented**, server binary

> **Trap:** In the server binary this method builds the same list object as `transitions()`. It may not list the incoming transitions.

### tableName (on an incoming transition)

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `tableName` | string | read-only | **undocumented** | `tableName` setting of the activity where the transition starts. |

It is read from the definition of that activity. It is not the work table of the current run. For that, use `vars.tableName`.

## Ending and scheduling

### setCompleted

```js
task.setCompleted()
```

**Returns:** null.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Marks the task as finished. Adobe's scripts often `return 0` right after it.

### setNextProcessingDate

```js
task.setNextProcessingDate(date)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `date` | date | yes |  | When to process the task again. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

It replaces the date from a scheduler. The official docs say the next run always calls the `recall` script.

### wait

```js
task.wait(timeout)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `timeout` | number | yes |  | Time to wait, in milliseconds. |

**Returns:** boolean. `true` if a signal arrived before the time ran out.  
**Evidence:** official documentation, server binary

The signal comes from the `Wakeup` and `WakeupTask` methods. It can be lost, so use it only to react faster. The official docs say it never arrives in a sub-workflow.

## Examples

Post one of two named transitions:

```js
var name = vars.recCount > 0 ? "found" : "empty";
var transition = task.transitionByName(name);
if (transition)
  task.postEvent(transition);
task.setCompleted();
return 0;
```

Run again in one hour:

```js
var next = getCurrentDate();
next.setTime(next.getTime() + 60 * 60 * 1000);
task.setNextProcessingDate(next);
return 0;
```

## See also

[logError](logInfo.md)

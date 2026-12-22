---
id: nms-task
title: "nms:task methods"
kind: soap
build: "7 (9421)"
summary: "Completes, cancels, approves and checks marketing campaign tasks."
apis: [nms:task#Finish, nms:task#Cancel, nms:task#CheckPlanningTask, nms:task#CheckAccess, nms:task#CheckValidationAccess, nms:task#Reset, nms:task#Validation]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/task.xml
  - datakit/nms/eng/js/task.js
  - datakit/nms/eng/package/mrm.xml:2289
  - datakit/nms/eng/form/task.xml:127
---

# nms:task methods

Completes, cancels, approves and checks marketing campaign tasks.

Tasks are the to-do items of campaigns and programs. These methods need the marketing resource management or campaign packages.

## Change the status

### Finish

```js
nms.task.Finish(taskId, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `taskId` | string | Task identifier. |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:task.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Completes a task that is started or refused. For another status it does nothing and raises no error. If the task needs approval, it becomes pending instead of finished. For a milestone linked to a delivery, it approves the delivery. It throws an error when the operator has no access to the task.

### Cancel

```js
nms.task.Cancel(taskId, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `taskId` | string | Task identifier. |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:task.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Cancels a task that is planned, started, refused or finished. When the task owner cancels, the tasks that depend on it are canceled too.

### Validation

```js
nms.task.Validation(taskId, refused, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `taskId` | number | Task identifier |
| `refused` | boolean | Reject |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:task.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Approves (`refused` false) or refuses a task. It does nothing unless the task is pending approval. It throws an error when the current operator may not approve it.

### Reset

```js
nms.task.Reset(taskEntity)
```

| Parameter | Type | Description |
|---|---|---|
| `taskEntity` | XML element | Not described by Adobe. |

**Returns:** `result` (XML element): Outbound task.  
**Call on:** the schema (static)  
**Implemented in:** `nms:task.js`  
**Evidence:** official documentation, schema

Returns the task element with status, progress, approval dates and reviewer states cleared. It does not save it.

## Checks

### CheckAccess

```js
nms.task.CheckAccess(taskEntity)
```

| Parameter | Type | Description |
|---|---|---|
| `taskEntity` | XML element | Task entity |

**Returns:** `result` (boolean): Method return value (yes/no).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns `true` if the current operator may act on the task.

### CheckValidationAccess

```js
nms.task.CheckValidationAccess(validation, ownerId)
```

| Parameter | Type | Description |
|---|---|---|
| `validation` | XML element | Approval parameters |
| `ownerId` | number | Identifier of the assignee (owner) |

**Returns:** `result` (boolean): Method return value (yes/no).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns `true` if the current operator may approve the task. Adobe's code passes the `validation/operatorAssignee` element of the task and the owner of the campaign.

### CheckPlanningTask

```js
nms.task.CheckPlanningTask(taskId)
```

| Parameter | Type | Description |
|---|---|---|
| `taskId` | number | Task identifier. |

**Returns:** `workloadAlert` (boolean): Resource overload warning.  
**Call on:** the schema (static)  
**Implemented in:** `nms:task.js`  
**Evidence:** official documentation, schema

Moves planned tasks that depend on this task so that they start when it ends, and writes the new dates. The shipped code never sets the overload warning to `true`, although the description says it reports overloads.

## Examples

Approve a pending task, or finish a started one:

```js
nms.task.Validation(8801, false, "Looks good");
nms.task.Finish("8802", "Done");
```

## See also

[nms:simulation methods](nms-simulation.md)

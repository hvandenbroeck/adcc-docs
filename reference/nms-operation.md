---
id: nms-operation
title: "nms:operation methods"
kind: soap
build: "7 (9421)"
summary: "Methods to create, approve, start and cancel marketing campaigns (nms:operation)."
apis: [nms:operation#CreateOperationFromModelId, nms:operation#CreateOperationFromModel, nms:operation#CreateWorkflowFromModelId, nms:operation#CompleteOperationPlanning, nms:operation#Cancel, nms:operation#PostUserOperationProcess, nms:operation#DeliveryValidation, nms:operation#CheckValidationAccess, nms:operation#NotifyValidation, nms:operation#NotifyReminder, nms:operation#CalculateExpectedValidationDate, nms:operation#CalculateNextReminderDate, nms:operation#StartDelivery, nms:operation#StartWorkflow, nms:operation#PreviewDelivery, nms:operation#CompleteDeliveryOperation, nms:operation#CompleteTaskOperation, nms:operation#GetDeliveryCustomizationAsModel]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/srcSchema/operation.xml
  - datakit/nms/eng/js/operation.js:13
  - datakit/nms/eng/package/campaign.xml:3208
  - datakit/nms/eng/js/campaign.js:313
---

# nms:operation methods

Methods to create, approve, start and cancel marketing campaigns (nms:operation).

In the API, a marketing campaign is an operation. `nms:operation` stores campaigns and campaign templates.

## Create campaigns

### CreateOperationFromModelId

```js
nms.operation.CreateOperationFromModelId(modelId, operationPlanning)
```

| Parameter | Type | Description |
|---|---|---|
| `modelId` | number | Identifier of campaign template |
| `operationPlanning` | XML element | A `<planning start="..." end="..."/>` element. |

**Returns:** `operationId` (number): Identifier of the instance created.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Creates a campaign from a template and returns its ID.

### CreateOperationFromModel

```js
nms.operation.CreateOperationFromModel(operation)
```

| Parameter | Type | Description |
|---|---|---|
| `operation` | XML element | Campaign settings |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Creates a campaign from the settings element of the creation wizard. It returns nothing.

### CreateWorkflowFromModelId

```js
nms.operation.CreateWorkflowFromModelId(modelId, operationPlanning)
```

| Parameter | Type | Description |
|---|---|---|
| `modelId` | number | Workflow template identifier |
| `operationPlanning` | XML element | Campaign schedule |

**Returns:** `workflowId` (number): Identifier of the instance created.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Creates a workflow in a campaign from a workflow template and returns its ID.

### CompleteOperationPlanning

```js
nms.operation.CompleteOperationPlanning(periodCovered, frequency, intput)
```

| Parameter | Type | Description |
|---|---|---|
| `periodCovered` | timespan | Period |
| `frequency` | string | frequency |
| `intput` | XML element | The element to complete. The name is spelled this way in the schema. |

**Returns:** `output` (XML element): Returns the modified element.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Adds the execution schedule lines of a periodic campaign, for a period and a frequency.

## Cancel and post-process

### Cancel

```js
nms.operation.Cancel(operationId, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `operationId` | string | Identifier of the campaign |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Requests the cancellation. It logs your comment and wakes the cancel workflow, which does the work later. It does nothing when `operationId` is `0` or a cancellation is already running or done.

### PostUserOperationProcess

```js
nms.operation.PostUserOperationProcess(type, id)
```

| Parameter | Type | Description |
|---|---|---|
| `type` | number | Job type (create a campaign from a template...) |
| `id` | number | Object ID (campaign, workflow) |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

A hook for your own processing after a campaign action. Adobe's code calls it, for example, after a cancellation.

## Approvals

The approval types are `0` targeting, `1` content, `2` budget and `3` extraction.

### DeliveryValidation

```js
nms.operation.DeliveryValidation(deliveryId, type, refused, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `type` | number | Approval type (targeting=0, content=1, budget=2, extraction=3) |
| `refused` | boolean | Reject |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Approves or rejects one step of a campaign delivery.

> **Trap:** if the delivery is not waiting for that approval, the call returns without an error. It throws if you have no approval access.

It checks the access rules of the delivery first, then those of the campaign.

### CheckValidationAccess

```js
nms.operation.CheckValidationAccess(validation, ownerId, type)
```

| Parameter | Type | Description |
|---|---|---|
| `validation` | XML element | Approval settings element of the delivery or campaign. |
| `ownerId` | number | Owner ID |
| `type` | number | Approval type. Adobe's forms also pass `-1` before cancel or reset actions. |

**Returns:** `result` (boolean): Method return value (yes/no).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Tells whether the current operator can review this step.

### NotifyValidation

```js
nms.operation.NotifyValidation(deliveryId, target, content, budget, extraction, FCP, sandbox, edition, external)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `target` | boolean | Targeting validation |
| `content` | boolean | Content approval |
| `budget` | boolean | Budget approval |
| `extraction` | boolean | Approval of extraction file |
| `FCP` | boolean | Proof approval |
| `sandbox` | boolean | Target estimation approval |
| `edition` | boolean | Content editing |
| `external` | boolean | External content approval |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Sends the approval notifications of a delivery. Each flag set to `true` selects one kind of approval.

### NotifyReminder

```js
nms.operation.NotifyReminder(deliveryId, validationType)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `validationType` | number | Approval type |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Sends the reminder of one approval type for a delivery.

### CalculateExpectedValidationDate

```js
nms.operation.CalculateExpectedValidationDate(parameter)
```

| Parameter | Type | Description |
|---|---|---|
| `parameter` | XML element | Configuration |

**Returns:** `parentOut` (Date): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Computes when the approval is expected, from the approval settings element.

### CalculateNextReminderDate

```js
nms.operation.CalculateNextReminderDate(lastReminderDate, expectedDate, parameter)
```

| Parameter | Type | Description |
|---|---|---|
| `lastReminderDate` | Date | Pass an empty string if no reminder was sent. |
| `expectedDate` | Date | Approval date |
| `parameter` | XML element | Configuration |

**Returns:** `parentOut` (Date): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Computes the next reminder date. The result is `null` when there is none.

## Start and preview

### StartDelivery

```js
nms.operation.StartDelivery(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Starts a campaign delivery and its ready linked deliveries. It also wakes the related workflow tasks. A descriptive delivery only gets the state "Started".

It returns silently if the delivery does not exist. It throws if you have no right to start it.

### StartWorkflow

```js
nms.operation.StartWorkflow(workflowId)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowId` | string | Numeric ID of the workflow. Adobe's label also allows the internal name, but the shipped code only searches by ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** official documentation, schema

Asks for the start of a campaign workflow. It does nothing for a workflow outside a campaign.

In Adobe's code, the workflow runs under your login. Some local campaigns keep the login already set.

### PreviewDelivery

```js
nms.operation.PreviewDelivery(deliveryId, nbLines)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery ID |
| `nbLines` | number | Number of lines |

**Returns:** `result` (string): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns the first lines of the extraction output of a delivery, as text.

## Form helpers

These complete an element that a form is editing. They return it. They do not save it.

### CompleteDeliveryOperation

```js
nms.operation.CompleteDeliveryOperation(deliveryIn, parameter)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryIn` | XML element | Inbound delivery |
| `parameter` | XML element | Configuration of the campaign context |

**Returns:** `deliveryOut` (XML element): Delivery updated.  
**Call on:** the schema (static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** official documentation, schema

Applies the campaign settings, such as approvals and control group, to a new delivery.

### CompleteTaskOperation

```js
nms.operation.CompleteTaskOperation(taskIn, parameter)
```

| Parameter | Type | Description |
|---|---|---|
| `taskIn` | XML element | Inbound task |
| `parameter` | XML element | Configuration of the campaign context |

**Returns:** `taskOut` (XML element): Update task.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Applies the campaign settings to a new task.

### GetDeliveryCustomizationAsModel

```js
nms.operation.GetDeliveryCustomizationAsModel(selection, parentIn)
```

| Parameter | Type | Description |
|---|---|---|
| `selection` | XML element | Element containing the selected template identifiers |
| `parentIn` | XML element | Element containing the existing personalizations |

**Returns:** `parentOut` (XML element): Returns the element with the new templates added.  
**Call on:** the schema (static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** official documentation, schema

Copies the selected personalization field templates into `parentIn`.

## Examples

Create a campaign from a template:

```js
var operationId = nms.operation.CreateOperationFromModelId(1234,
  <planning start="2030-03-01" end="2030-03-31"/>);
logInfo("Campaign created: " + operationId);
```

Approve the content of a delivery, then start it:

```js
try {
  nms.operation.DeliveryValidation(5678, 1, false, "Content checked");
  nms.operation.StartDelivery(5678);
} catch (e) {
  logWarning("Not started: " + e);
}
```

Cancel a campaign:

```js
nms.operation.Cancel("1234", "Cancelled by the cleanup workflow");
```

## See also

[nms:delivery](nms-delivery.md), [xtk:workflow](xtk-workflow.md)

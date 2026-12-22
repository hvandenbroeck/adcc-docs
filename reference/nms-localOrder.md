---
id: nms-localOrder
title: "nms:localOrder methods"
kind: soap
build: "7 (9421)"
summary: "Methods for campaign orders in Distributed Marketing (nms:localOrder)."
apis: [nms:localOrder#CreateFromCatalog, nms:localOrder#Reserve, nms:localOrder#Validation, nms:localOrder#Cancel, nms:localOrder#ProcessOrderOperation, nms:localOrder#ExecuteTarget, nms:localOrder#EvaluateTarget, nms:localOrder#EvaluateTargetFromId, nms:localOrder#EvaluateContent, nms:localOrder#EvaluateContentFromId, nms:localOrder#EvaluateDeliveryBudget]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/srcSchema/localOrder.xml
  - datakit/nms/eng/js/centralLocal.js:321
  - datakit/nms/eng/package/centralLocal.xml:1657
  - datakit/nms/eng/package/sample/centralLocal.xml:277
---

# nms:localOrder methods

Methods for campaign orders in Distributed Marketing (nms:localOrder).

In Distributed Marketing, a local entity orders a campaign from a campaign package. `nms:localOrder` stores these orders.

## Life of an order

### CreateFromCatalog

```js
nms.localOrder.CreateFromCatalog(catalogId, orgUnitId)
```

| Parameter | Type | Description |
|---|---|---|
| `catalogId` | number | Package ID. |
| `orgUnitId` | number | Local entity ID. `0` means the entity of the current operator. |

**Returns:** `localOrder` (XML document): Return the created order.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Builds a new order from a package and returns it. It does not write the order itself.

> **Trap:** refusals do not throw. Test the `_error` attribute of the result. Examples are no local entity, package ended, or the operator cannot approve.

In Adobe's code, the checks on the end date, subscription limit and duplicate order run only when `orgUnitId` is `0`.

### Reserve

```js
nms.localOrder.Reserve(orderId)
```

| Parameter | Type | Description |
|---|---|---|
| `orderId` | string | Order ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Submits a reserved order, or an available proof order, and starts the approval. It throws if the operator has no approval access, and does nothing when `orderId` is `0`.

In Adobe's code, a proof order ends with the status "available" even when no campaign exists yet. Check the status after the call.

### Validation

```js
nms.localOrder.Validation(orderId, refused, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `orderId` | number | Order ID. |
| `refused` | boolean | `false` approves the order, `true` rejects it. |
| `comment` | string | Comment. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Records the approval or rejection with your comment. It works on reserved, refused or approved orders. For another status it does nothing, without an error. It throws if you have no approval access.

### Cancel

```js
nms.localOrder.Cancel(orderId, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `orderId` | string | Order ID. |
| `comment` | string | Comment. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Cancels the order and, if it has one, its campaign. It needs approval access too.

`Validation` and `Cancel` only find orders whose package end date has not passed. For other orders, expect the query inside to throw. The same applies to `Reserve` for an order that is not reserved or an available proof.

### ProcessOrderOperation

```js
nms.localOrder.ProcessOrderOperation(order)
```

| Parameter | Type | Description |
|---|---|---|
| `order` | XML element | The order element, with its package type and shared mode, its local entity and its owner. |

**Returns:** `operationId` (number): Returns the ID of the campaign processed.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Creates the local campaign or workflow of an order, under the owner's login. For shared packages of the centralized or distributed kind, it creates nothing and returns the ID of the package's campaign. A campaign workflow calls it.

### ExecuteTarget

```js
nms.localOrder.ExecuteTarget(orderId)
```

| Parameter | Type | Description |
|---|---|---|
| `orderId` | number | Order ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Starts the targeting workflows of the order's campaign. It starts only those whose internal name begins with the local entity name and an underscore, and only for local or localized packages. A workflow with a login runs under that operator.

## Preview before ordering

These calls work before the local campaign exists. Pass the element from `CreateFromCatalog`, or the ID of a saved order.

### EvaluateTarget

```js
nms.localOrder.EvaluateTarget(order)
```

| Parameter | Type | Description |
|---|---|---|
| `order` | XML element | Element containing order information. |

**Returns:** `result` (XML element): Result of counts for each of the campaign deliveries.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Counts the target of each delivery. The result has `workflow` and `delivery` elements with `toDeliver`.

### EvaluateTargetFromId

```js
nms.localOrder.EvaluateTargetFromId(orderId)
```

| Parameter | Type | Description |
|---|---|---|
| `orderId` | number | Order ID. |

**Returns:** `result` (XML element): Result of counts for each of the campaign deliveries.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

The same count for a saved order.

### EvaluateContent

```js
nms.localOrder.EvaluateContent(order, deliveryId, contentType, seedMemberId)
```

| Parameter | Type | Description |
|---|---|---|
| `order` | XML element | Element containing order information. |
| `deliveryId` | number | ID of delivery to evaluate. |
| `contentType` | string | Type of content to return (html or text for an email; empty string for other channels). |
| `seedMemberId` | number | Seed address ID used for content personalization. |

**Returns:** `result` (XML element): Evaluated content.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Renders one delivery, personalized with a seed address. Read the text in the `content` child of the result.

### EvaluateContentFromId

```js
nms.localOrder.EvaluateContentFromId(orderId, deliveryId, contentType, seedMemberId)
```

| Parameter | Type | Description |
|---|---|---|
| `orderId` | number | Order ID. |
| `deliveryId` | number | ID of delivery to evaluate. |
| `contentType` | string | Type of content to return (html or text for an email; empty string for other channels). |
| `seedMemberId` | number | Seed address ID used for content personalization. |

**Returns:** `result` (XML element): Evaluated content.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

The same rendering for a saved order.

### EvaluateDeliveryBudget

```js
nms.localOrder.EvaluateDeliveryBudget(deliveryId, nbMessage)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery ID. |
| `nbMessage` | number | Number of messages to send. |

**Returns:** `result` (number): Evaluated budget.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Estimates the cost of a delivery for a number of messages.

## Examples

Create an order for your own entity, count the target and estimate the cost:

```js
var order = nms.localOrder.CreateFromCatalog(1234, 0);
if (order.@_error.toString() != "") {
  logWarning(order.@_error);
} else {
  var result = nms.localOrder.EvaluateTarget(order);
  for each (var delivery in result.workflow.delivery) {
    var cost = nms.localOrder.EvaluateDeliveryBudget(delivery.@id, Number(delivery.@toDeliver));
    logInfo(delivery.@label + ": " + delivery.@toDeliver + " messages, cost " + cost);
  }
}
```

Approve an order:

```js
try {
  nms.localOrder.Validation(5678, false, "Approved by script");
} catch (e) {
  logWarning("Approval failed: " + e);
}
```

## See also

[nms:centralCatalog](nms-centralCatalog.md), [nms:operation](nms-operation.md)

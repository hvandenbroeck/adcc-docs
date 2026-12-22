---
id: nms-centralCatalog
title: "nms:centralCatalog"
kind: soap
build: "7 (9421)"
summary: "Approval methods for campaign packages in distributed marketing."
apis: [nms:centralCatalog#StartValidation, nms:centralCatalog#Cancel, nms:centralCatalog#Validation, nms:centralCatalog#CheckValidationAccess]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/centralCatalog.xml
  - datakit/nms/eng/js/centralLocal.js
  - datakit/nms/eng/package/centralLocal.xml:2999
---

# nms:centralCatalog

Approval methods for campaign packages in distributed marketing.

`nms:centralCatalog` stores campaign packages that the central entity offers to local entities. These methods are part of distributed marketing.

### CheckValidationAccess

```js
nms.centralCatalog.CheckValidationAccess(validation, ownerId)
```

| Parameter | Type | Description |
|---|---|---|
| `validation` | XML element | The approval settings element, or `<empty/>` to check against the owner only. |
| `ownerId` | number | Id of the owner. Adobe's code also passes the group of an organizational unit. |

**Returns:** `result` (boolean): Method return value (yes/no).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns whether the current operator can approve. The three methods below check it and call `logError` if it fails.

### StartValidation

```js
nms.centralCatalog.StartValidation(catalogId)
```

| Parameter | Type | Description |
|---|---|---|
| `catalogId` | string | Package ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, schema

Submits a package for approval and wakes the workflow `centralLocalMgt`. The package must be in edition or refused, have a main reviewer, and its end date must not be past. Otherwise the method throws through `logError`.

### Validation

```js
nms.centralCatalog.Validation(catalogId, refused, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `catalogId` | number | Package identifier |
| `refused` | boolean | `true` refuses, `false` approves. |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Works for a package that is pending approval, in process or refused, or in edition with no main reviewer. In other statuses it throws through `logError`.

### Cancel

```js
nms.centralCatalog.Cancel(catalogId, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `catalogId` | string | Package ID. |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Cancels a published package. For a mutualized package, it also cancels the linked campaign and all local orders, and notifies the local groups. In other statuses it throws through `logError`.

> **Trap:** canceling a package can cancel other people's orders.

## Examples

```js
var catalogId = 1234;
nms.centralCatalog.Validation(catalogId, false, "Approved by script");
```

## See also

[nms:localOrder](nms-localOrder.md)

---
id: nms-localValidationLog
title: "nms:localValidationLog methods"
kind: soap
build: "7 (9421)"
summary: "Approves or rejects the local target of a local approval task (nms:localValidationLog)."
apis: [nms:localValidationLog#Validation]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/centralLocal.js:1397
  - datakit/nms/eng/package/centralLocal.xml:2776
  - datakit/nms/eng/form/localValidationLog.xml:35
---

# nms:localValidationLog methods

Approves or rejects the local target of a local approval task (nms:localValidationLog).

`nms:localValidationLog` records the answer of each local entity to a local approval task.

### Validation

```js
nms.localValidationLog.Validation(localValidationTaskId, localDistributionValId, refused, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `localValidationTaskId` | number | Approval task identifier |
| `localDistributionValId` | number | Distribution value identifier |
| `refused` | boolean | `false` approves the target, `true` rejects it. |
| `comment` | string | Saved only if not empty. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Updates the log with the status, date, operator and comment, and counts the approved records again. A rejection also sends a signal to the `centralLocalMgt` workflow. The library function has no access check of its own.

## Example

```js
nms.localValidationLog.Validation(1234, 5678, true, "Wrong audience");
```

## See also

[nms:localValidationTask](nms-localValidationTask.md)

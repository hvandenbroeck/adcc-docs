---
id: nms-localValidationTask
title: "nms:localValidationTask methods"
kind: soap
build: "7 (9421)"
summary: "Hook that runs after a local approval task is created (nms:localValidationTask)."
apis: [nms:localValidationTask#ProcessCreationTask]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/centralLocal.js:1052
---

# nms:localValidationTask methods

Hook that runs after a local approval task is created (nms:localValidationTask).

`nms:localValidationTask` stores the approval tasks that local entities answer.

### ProcessCreationTask

```js
nms.localValidationTask.ProcessCreationTask(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | number | Approval task identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:centralLocal.js`  
**Evidence:** official documentation, schema

This is a hook for your own processing. The function in Adobe's library is empty, so by default the call does nothing. It is meant to be replaced by custom code.

## See also

[nms:localValidationLog](nms-localValidationLog.md)

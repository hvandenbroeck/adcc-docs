---
id: nms-cusResource
title: "nms:cusResource"
kind: soap
build: "7 (9421)"
summary: "Methods that create and push the custom resources shared with Adobe Campaign Standard."
apis: [nms:cusResource#GenerateCusResources, nms:cusResource#CreateCusResource, nms:cusResource#CreateFDASchema]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/cusResource.xml
---

# nms:cusResource

Methods that create and push the custom resources shared with Adobe Campaign Standard.

These methods serve the link with Adobe Campaign Standard (ACS). No use was found in Adobe's code, so behavior beyond the schema is not confirmed. They change data model objects: test on a non-production instance.

### GenerateCusResources

```js
nms.cusResource.GenerateCusResources()
```

**Returns:** `logs` (string).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Pushes all custom resources into the ACS custom resource set and returns a log.

### CreateCusResource

```js
nms.cusResource.CreateCusResource(replicationType, autoDiscovery, selection)
```

| Parameter | Type | Description |
|---|---|---|
| `replicationType` | string | Not described by Adobe. Accepted values are not confirmed. |
| `autoDiscovery` | boolean | Whether to find fields, indexes, links and keys automatically. |
| `selection` | XML element | Selection of items. Its format is not confirmed. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Creates custom resources automatically.

### CreateFDASchema

```js
nms.cusResource.CreateFDASchema()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Creates schemas for Federated Data Access (FDA) from the ACS custom resources.

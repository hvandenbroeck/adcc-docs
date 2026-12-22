---
id: nms-newsgroup
title: "nms:newsgroup methods"
kind: soap
build: "7 (9421)"
summary: "Subscribes or unsubscribes an operator to the discussion forum of a record (nms:newsgroup)."
apis: [nms:newsgroup#Subscribe, nms:newsgroup#Unsubscribe]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/newsgroup.js
  - datakit/nms/eng/srcSchema/newsgroupFollower.xml
---

# nms:newsgroup methods

Subscribes or unsubscribes an operator to the discussion forum of a record (nms:newsgroup).

`nms:newsgroup` stores discussion forum messages. A forum belongs to a record, such as a campaign or a program. Followers are stored in `nms:newsgroupFollower`.

In both methods, Adobe's code builds the link name from the local part of `schema`: `nms:operation` gives `@operation-id`. So `schema` must be one that `nms:newsgroupFollower` links to, such as `nms:plan`, `nms:program`, `nms:operation` or `xtk:operator`.

### Subscribe

```js
nms.newsgroup.Subscribe(operatorId, schema, entityId)
```

| Parameter | Type | Description |
|---|---|---|
| `operatorId` | number | Operator ID |
| `schema` | string | Schema of the entity linked to the forum |
| `entityId` | number | ID of the entity linked to the forum |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:newsgroup.js`  
**Evidence:** official documentation, schema

Creates or updates the follower record.

### Unsubscribe

```js
nms.newsgroup.Unsubscribe(operatorId, schema, entityId)
```

| Parameter | Type | Description |
|---|---|---|
| `operatorId` | number | Operator ID |
| `schema` | string | Schema of the entity linked to the forum |
| `entityId` | number | ID of the entity linked to the forum |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:newsgroup.js`  
**Evidence:** official documentation, schema

Deletes the follower record.

## Example

Follow a campaign as the current operator, then stop:

```js
var operationId = 1234;
nms.newsgroup.Subscribe(application.operator.id, "nms:operation", operationId);
nms.newsgroup.Unsubscribe(application.operator.id, "nms:operation", operationId);
```

## See also

[nms:operation](nms-operation.md)

---
id: xtk-conflict
title: "xtk:conflict methods"
kind: soap
build: "7 (9421)"
summary: "Settle a stored conflict by taking the new version, keeping the current one, or declaring it resolved."
apis: [xtk:conflict#SetResolved, xtk:conflict#AcceptNew, xtk:conflict#AcceptCus]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/conflict.xml
  - datakit/xtk/eng/srcSchema/conflict.xml
  - datakit/xtk/eng/navtree/core.xml:450
---

# xtk:conflict methods

Settle a stored conflict by taking the new version, keeping the current one, or declaring it resolved.

The `xtk:conflict` schema is a temporary store for entities in conflict. Each record holds the current content (`xml`) and the last version (`new`), with the schema, namespace and name of the entity.

The console offers these three methods in "Edit conflicts". All need write rights there. No script call was found in Adobe's shipped code. The exact format of `conflictId` is not confirmed.

### AcceptNew
Makes the new version the current one and deletes the conflict.

```js
xtk.conflict.AcceptNew(conflictId)
```

| Parameter | Type | Description |
|---|---|---|
| `conflictId` | string | Conflict identifier. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### AcceptCus
Keeps the current version and deletes the conflict.

```js
xtk.conflict.AcceptCus(conflictId)
```

| Parameter | Type | Description |
|---|---|---|
| `conflictId` | string | Conflict identifier. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### SetResolved
Declares that the entity has no more conflicts, for example after you merged it by hand. Resolve every conflicting attribute and element first. The entity is then put back in its normal place.

```js
xtk.conflict.SetResolved(conflictId)
```

| Parameter | Type | Description |
|---|---|---|
| `conflictId` | string | Conflict identifier. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## See also

[xtk:queryDef methods](xtk-queryDef.md)

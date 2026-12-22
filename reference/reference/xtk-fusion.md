---
id: xtk-fusion
title: "xtk:fusion methods"
kind: soap
build: "7 (9421)"
summary: "Merge two records into one, in two steps, first preparing the merge and then running it."
apis: [xtk:fusion#PrepareFusion, xtk:fusion#ProcessFusion]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/fusion.xml
  - datakit/xtk/eng/form/fusion.xml
  - datakit/nl/eng/navtree/core.xml
---

# xtk:fusion methods

Merge two records into one, in two steps, first preparing the merge and then running it.

These methods are behind the console action "Merge selected lines". The action needs two selected records.

1. `PrepareFusion` compares the two records and returns a `fusion` element. It lists the fields in conflict (`conflict`) and the other fields (`other`), with `@source1`, `@source2` and `@destination`.
2. You can change `@destination`, the value to keep.
3. `ProcessFusion` takes that element and merges source 1 into source 2.

> **Trap:** the merge changes data. The `fusion` element has a part named `source/delete`, so expect the source record to be removed. Test on copied data first.

No script call was found in Adobe's shipped code, only the console form. Test before you rely on these methods from a script.

### PrepareFusion
`priority` chooses which record wins a conflict: in the console form, `false` is source 1 and `true` is source 2 (the default).

```js
xtk.fusion.PrepareFusion(schema, priority, selection)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Schema of the two records. |
| `priority` | boolean | `false` for source 1, `true` for source 2. |
| `selection` | XML element | The selection element with the two records. |

**Returns:** `result` (XML element): Preparation results.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### ProcessFusion
Runs the merge.

```js
xtk.fusion.ProcessFusion(schema, context)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Schema of the two records. |
| `context` | XML element | The `fusion` element from `PrepareFusion`. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## See also

[xtk:queryDef methods](xtk-queryDef.md)

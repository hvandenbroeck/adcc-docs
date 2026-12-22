---
id: xtk-olapMeasure
title: "xtk:olapMeasure (cube measures)"
kind: soap
build: "7 (9421)"
summary: "One server method that is called after a cube measure changes."
apis: [xtk:olapMeasure#InvalidAggregates]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/olapMeasure.xml
  - datakit/xtk/eng/form/olapMeasure.xml:121
---

# xtk:olapMeasure (cube measures)

One server method that is called after a cube measure changes.

The `xtk:olapMeasure` schema stores the measures of cubes.

### InvalidAggregates
Adobe's measure form calls it after a measure is saved. Its name suggests that it marks aggregates as out of date (not confirmed). Adobe spells the parameter `masure`.

```js
xtk.olapMeasure.InvalidAggregates(masure)
```

| Parameter | Type | Description |
|---|---|---|
| `masure` | XML element | The measure |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## See also

[xtk:olapCube](xtk-olapCube.md), [xtk:olapDimension](xtk-olapDimension.md)

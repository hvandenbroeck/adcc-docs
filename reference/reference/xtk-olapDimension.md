---
id: xtk-olapDimension
title: "xtk:olapDimension (cube dimensions)"
kind: soap
build: "7 (9421)"
summary: "Server methods that build and update the dimensions of a cube."
apis: [xtk:olapDimension#GenerateTimeDimension, xtk:olapDimension#GenerateLinkDimension, xtk:olapDimension#GenerateSingleLevelDimension, xtk:olapDimension#UpdateLevelName, xtk:olapDimension#InvalidAggregates]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/olapDimension.xml
  - datakit/nms/eng/js/simulation.js:104
  - datakit/xtk/eng/form/olapDimension.xml:276
---

# xtk:olapDimension (cube dimensions)

Server methods that build and update the dimensions of a cube.

The `xtk:olapDimension` schema stores the dimensions of cubes. The methods take the dimension as XML. The three generators and `UpdateLevelName` return the changed XML. Save it yourself.

### GenerateTimeDimension
Adds time levels to a dimension for a date or datetime expression. The third argument, `dates`, is a `config` element with flags such as `hasYears` and `hasDays`.

```js
xtk.olapDimension.GenerateTimeDimension(dimension, field, dates)
```

| Parameter | Type | Description |
|---|---|---|
| `dimension` | XML element | Dimension to enter |
| `field` | XML element | Field or expression used |
| `dates` | XML element | Date description |

**Returns:** `result` (XML element): Entered dimension.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GenerateLinkDimension
Builds a dimension from the levels of a link. See `GetLinkLevels` in [xtk:olapCube](xtk-olapCube.md).

```js
xtk.olapDimension.GenerateLinkDimension(dimension, linklevels)
```

| Parameter | Type | Description |
|---|---|---|
| `dimension` | XML element | Dimension to enter |
| `linklevels` | XML element | Available levels |

**Returns:** `result` (XML element): Entered dimension.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GenerateSingleLevelDimension
Builds a dimension with one level from a field or expression.

```js
xtk.olapDimension.GenerateSingleLevelDimension(dimension, field)
```

| Parameter | Type | Description |
|---|---|---|
| `dimension` | XML element | Dimension to enter |
| `field` | XML element | Field or expression used |

**Returns:** `result` (XML element): Entered dimension.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### UpdateLevelName
Sets the internal name of a level from its expression.

```js
xtk.olapDimension.UpdateLevelName(level, dimension)
```

| Parameter | Type | Description |
|---|---|---|
| `level` | XML element | Level to modify |
| `dimension` | XML element | Parent dimension of the level |

**Returns:** `result` (XML element): Modified level.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### InvalidAggregates
Adobe's dimension form calls it after a dimension is saved. Its name suggests that it marks aggregates as out of date (not confirmed).

```js
xtk.olapDimension.InvalidAggregates(dimension)
```

| Parameter | Type | Description |
|---|---|---|
| `dimension` | XML element | The dimension |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Examples

Add year, month and day levels for a date field:

```js
var dimension = xtk.olapDimension.GenerateTimeDimension(
  <dimension/>,
  <field expr="@created"/>,
  <config hasYears="true" hasQuarters="false" hasMonths="true"
          hasWeeks="false" hasDays="true" hasHours="false"/>);
```

## See also

[xtk:olapCube](xtk-olapCube.md), [xtk:olapMeasure](xtk-olapMeasure.md)

---
id: xtk-olapCube
title: "xtk:olapCube (cubes)"
kind: soap
build: "7 (9421)"
summary: "Server methods that load cubes, query their data, compute aggregates, export lists from cube cells and help edit binnings."
apis: [xtk:olapCube#GetCubeSchema, xtk:olapCube#LoadCube, xtk:olapCube#GetPivotData, xtk:olapCube#GetReportData, xtk:olapCube#GetAggregateSchema, xtk:olapCube#InvalidAggregates, xtk:olapCube#ComputeAggregate, xtk:olapCube#GetExportPossibilities, xtk:olapCube#CreateExportList, xtk:olapCube#PrepareListExport, xtk:olapCube#CountListExport, xtk:olapCube#GetLinkLevels, xtk:olapCube#UpdateBinningClass, xtk:olapCube#GetTopN, xtk:olapCube#GetQuantiles]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/olapCube.xml
  - datakit/nms/eng/js/offer.js:152
  - datakit/xtk/eng/js/olapCube.js:27
  - datakit/xtk/eng/xsl/form/core.xsl:1747
  - datakit/xtk/eng/form/olapCube.xml:134
---

# xtk:olapCube (cubes)

Server methods that load cubes, query their data, compute aggregates, export lists from cube cells and help edit binnings.

The `xtk:olapCube` schema stores cubes. A cube has a fact schema, dimensions and measures. You often use `GetReportData` and `ComputeAggregate`. The other methods mostly serve the cube editor and the analysis screens.

Several methods take a `cubeId`. Where Adobe says so, pass `0` and give the cube as XML instead.

## Read cubes and data

### LoadCube
Returns a cube with its dimensions and measures.

```js
xtk.olapCube.LoadCube(cubeId)
```

| Parameter | Type | Description |
|---|---|---|
| `cubeId` | number | Cube identifier |

**Returns:** `cube` (XML element): Cube.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetCubeSchema
Returns the schema of a cube.

```js
xtk.olapCube.GetCubeSchema(cubeId, withDimensions)
```

| Parameter | Type | Description |
|---|---|---|
| `cubeId` | number | Cube identifier |
| `withDimensions` | boolean | Include dimensions |

**Returns:** `schema` (XML element): Schema.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetReportData
Runs a query on a cube and returns the result rows. Pass the query as a **string** (`toXMLString()`), not as XML. In Adobe's code, a stored cube is used with its ID and an empty `<cube/>`, and an inline cube with ID `0`.

```js
xtk.olapCube.GetReportData(cubeId, queryDef, selectAll, useAggregates, cube)
```

| Parameter | Type | Description |
|---|---|---|
| `cubeId` | number | Cube identifier. Can be set to 0 if the cube is passed as a parameter. |
| `queryDef` | string | QueryDef defined in the report |
| `selectAll` | boolean | Select all |
| `useAggregates` | boolean | Enable aggregate use |
| `cube` | XML element | XML describing the cube. |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetPivotData
Returns data for a list of queries.

```js
xtk.olapCube.GetPivotData(cubeId, cube, queries)
```

| Parameter | Type | Description |
|---|---|---|
| `cubeId` | number | Cube identifier. Can be set to 0 if the cube is passed as a parameter. |
| `cube` | XML element | XML describing the cube. |
| `queries` | XML element | List of queries |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Aggregates

### ComputeAggregate
> **Trap:** it builds the aggregate, so it writes to the database and can take a long time.

In Adobe's code, `aggregate` is the whole `xtk:olapAggregate` record, loaded with `SelectAll(true)`, and `filter` is a `where` element.

```js
xtk.olapCube.ComputeAggregate(cubeId, aggregate, filter, showSQL)
```

| Parameter | Type | Description |
|---|---|---|
| `cubeId` | number | The ID of the cube that contains the aggregate |
| `aggregate` | XML element | Aggregate |
| `filter` | XML element | Filter |
| `showSQL` | boolean | Show SQL |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetAggregateSchema
Builds the schema of an aggregate (without measures) from a `buildAggregate` workflow activity.

```js
xtk.olapCube.GetAggregateSchema(buildAggregate)
```

| Parameter | Type | Description |
|---|---|---|
| `buildAggregate` | XML element | buildAggregate box of a workflow |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### InvalidAggregates
Adobe's cube form calls it after a cube is saved. Its name suggests that it marks aggregates as out of date (not confirmed).

```js
xtk.olapCube.InvalidAggregates(cube)
```

| Parameter | Type | Description |
|---|---|---|
| `cube` | XML element | The cube |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Export a list from a cube

### GetExportPossibilities
Returns what can be exported from a cube.

```js
xtk.olapCube.GetExportPossibilities(cubeId, cube)
```

| Parameter | Type | Description |
|---|---|---|
| `cubeId` | number | Cube identifier |
| `cube` | XML element | Serialized XML describing the cube. |

**Returns:** `result` (XML element): List of possibilities.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### PrepareListExport
Translates the selected cells into conditions on the fact schema.

```js
xtk.olapCube.PrepareListExport(cubeId, cube, conditions)
```

| Parameter | Type | Description |
|---|---|---|
| `cubeId` | number | Cube identifier |
| `cube` | XML element | Serialized XML describing the cube. |
| `conditions` | XML element | List of selections |

**Returns:** `translatedConditions` (XML element): Conditions on the fact schema.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### CountListExport
Counts the elements that an export would contain.

```js
xtk.olapCube.CountListExport(cubeId, cube, conditions, path)
```

| Parameter | Type | Description |
|---|---|---|
| `cubeId` | number | Cube identifier |
| `cube` | XML element | Serialized XML describing the cube. |
| `conditions` | XML element | List of selections |
| `path` | string | Path to the elements to be exported |

**Returns:** `result` (number): Number of elements to be exported.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### CreateExportList
Creates an empty list for the export and returns its ID. Pass `0` as `folderId` to use the default folder.

```js
xtk.olapCube.CreateExportList(label, folderId)
```

| Parameter | Type | Description |
|---|---|---|
| `label` | string | Label of the list |
| `folderId` | number | ID of the folder which the list will be created in (0 to use the default folder). |

**Returns:** `listId` (number): ID of the newly created list.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Binnings and levels

### GetLinkLevels
Returns the levels that can be built from a link.

```js
xtk.olapCube.GetLinkLevels(field, cubeId)
```

| Parameter | Type | Description |
|---|---|---|
| `field` | XML element | Field used |
| `cubeId` | number | Cube identifier |

**Returns:** `result` (XML element): Levels.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### UpdateBinningClass
Generates the label and condition of one bin.

```js
xtk.olapCube.UpdateBinningClass(binning, exprType)
```

| Parameter | Type | Description |
|---|---|---|
| `binning` | XML element | Current binning |
| `exprType` | string | Level expression type |

**Returns:** `result` (XML element): Binning updated.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetTopN
Builds a binning from the most frequent values.

```js
xtk.olapCube.GetTopN(binning, fact, expr, exprType, count, cubeId)
```

| Parameter | Type | Description |
|---|---|---|
| `binning` | XML element | Existing binning |
| `fact` | XML element | Fact description |
| `expr` | string | Level expression |
| `exprType` | string | Expression type |
| `count` | number | Number of values to generate |
| `cubeId` | number | Cube identifier |

**Returns:** `result` (XML element): New binning.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetQuantiles
Builds a binning with quantiles.

```js
xtk.olapCube.GetQuantiles(binning, fact, expr, exprType, count, cubeId)
```

| Parameter | Type | Description |
|---|---|---|
| `binning` | XML element | Existing binning |
| `fact` | XML element | Fact description |
| `expr` | string | Level expression |
| `exprType` | string | Expression type |
| `count` | number | Number of values to generate |
| `cubeId` | number | Cube identifier |

**Returns:** `result` (XML element): New binning.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Examples

Compute one stored aggregate with an empty filter (workflow):

```js
var query = xtk.queryDef.create(
  <queryDef schema="xtk:olapAggregate" operation="get">
    <where><condition expr="@id = 1234"/></where>
  </queryDef>);
query.SelectAll(true);
var aggregate = query.ExecuteQuery();

xtk.olapCube.ComputeAggregate(aggregate.attribute("cube-id"), aggregate, <where/>, false);
```

Read rows from a stored cube. `cubeQuery` is a cube queryDef that you already have:

```js
function readCube(cubeId, cubeQuery) {
  return xtk.olapCube.GetReportData(
    cubeId, cubeQuery.toXMLString(), false, false, <cube/>);
}
```

## See also

[xtk:olapDimension](xtk-olapDimension.md), [xtk:olapMeasure](xtk-olapMeasure.md), [xtk:olapAggregate](xtk-olapAggregate.md), [xtk:report](xtk-report.md)

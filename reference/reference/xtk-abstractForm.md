---
id: xtk-abstractForm
title: "xtk:abstractForm methods"
kind: soap
build: "7 (9421)"
summary: "Editor helpers shared by web applications and reports."
apis: [xtk:abstractForm#GetSourceAsHtml, xtk:abstractForm#GetSource, xtk:abstractForm#GetInputValues, xtk:abstractForm#FillSteps, xtk:abstractForm#FillStepsWithFilter, xtk:abstractForm#SelectTopValues]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/abstractForm.xml
---

# xtk:abstractForm methods

Editor helpers shared by web applications and reports.

`xtk:abstractForm` is the common base of web applications and reports. The console editors use these methods. No direct call to `xtk:abstractForm` was found in Adobe's shipped code. The editors call the same names on [`nms:webApp`](nms-webApp.md).

## Source code

### GetSource

```js
xtk.abstractForm.GetSource(formId, target, compiled, version)
```

| Parameter | Type | Description |
|---|---|---|
| `formId` | string | Form identifier. |
| `target` | string | Document type to generate. |
| `compiled` | boolean | Recover the complete version |
| `version` | string | Document version to generate. |

**Returns:** an array with `source` (string): Source code, `logs` (XML element): Generation logs.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the generated source code of a form and the generation logs.

### GetSourceAsHtml

```js
xtk.abstractForm.GetSourceAsHtml(form, renderer)
```

| Parameter | Type | Description |
|---|---|---|
| `form` | XML element | Report definition. |
| `renderer` | string | Document type to generate. |

**Returns:** an array with `source` (string): Source code, `logs` (XML element): Generation logs.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

The same from a definition element, as HTML.

## Values

### GetInputValues

```js
xtk.abstractForm.GetInputValues(schema, input)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Survey edit schema. |
| `input` | XML element | Input zone. |

**Returns:** `options` (XML element): Possible values for this input zone.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the possible values of an input field.

### FillSteps

```js
xtk.abstractForm.FillSteps(schema, expr, classCount)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Root schema of analysis |
| `expr` | string | Source expression |
| `classCount` | number | Number of bins to generate |

**Returns:** `samplingSteps` (XML element): List of steps.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Creates cut points that split the values of an expression into equal groups.

### FillStepsWithFilter

```js
xtk.abstractForm.FillStepsWithFilter(schema, expr, classCount, filter)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Root schema of analysis |
| `expr` | string | Source expression |
| `classCount` | number | Number of bins to generate |
| `filter` | XML element | Filter on the schema |

**Returns:** `samplingSteps` (XML element): List of steps.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

`FillSteps` with a filter.

### SelectTopValues

```js
xtk.abstractForm.SelectTopValues(schema, expr, classCount)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Root schema of analysis |
| `expr` | string | Source expression |
| `classCount` | number | Number of bins to generate |

**Returns:** `selectedValues` (XML element): List of values.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the most frequent values of an expression.

## See also

[nms:webApp methods](nms-webApp.md)

---
id: report-functions
title: "Report and form runtime functions"
kind: function
build: "7 (9421)"
summary: "Internal helpers that generated report and web app pages use to build charts, tables and schema contexts."
apis: [getChartData, digestChartData, expandAbstractFormQuery, getTableData, generateTable, releaseContext, setContext]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - datakit/xtk/eng/xsl/form/core.xsl:2040
  - datakit/xtk/eng/xsl/form/web-core.xsl:3240
  - datakit/nms/eng/js/group.js:24
  - nlserver JS_JSTDocument_getChartData
---

# Report and form runtime functions

Internal helpers that generated report and web app pages use to build charts, tables and schema contexts.

The chart and table functions are used by the page code that the server generates for reports. XML arguments are passed as XML text or XML objects. All functions here are undocumented, so test before you rely on them.

## Where it works

| Context | Available | Note |
|---|---|---|
| Workflow | yes |  |
| JSSP | yes |  |
| Web app | yes |  |
| SOAP method | yes |  |
| Content management | yes |  |
| Typology rule | yes |  |
| Delivery properties | yes |  |
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Charts

### getChartData

```js
getChartData(chartXml, ctx)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `chartXml` | string | yes |  | Chart definition (a `chart` element). |
| `ctx` | string | yes |  | Page context. |

**Returns:** array. An array `[data, config]` of two strings.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Runs the chart and returns its data and its configuration.

### digestChartData

```js
digestChartData(chartConfig, dataXml)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `chartConfig` | string | yes |  | Chart or `graphConfig` definition. |
| `dataXml` | string | yes |  | Data set that is already loaded. It may be empty. |

**Returns:** array. An array `[data, config]` of two strings.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Builds a chart from data you already have. According to the server binary, single quotes in the returned strings are escaped with a backslash, so that they can be placed in a JavaScript literal.

## Tables

### getTableData

```js
getTableData(tableXml, tableType, ctx)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tableXml` | string | yes |  | Report table definition. |
| `tableType` | string | yes |  | Table type from the definition. Only two types (pivot and distribution tables, by the class names in the binary) produce data. |
| `ctx` | string | yes |  | Page context. |

**Returns:** string. XML text.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Runs the query behind the table.

### generateTable

```js
generateTable(tableXml, tableType, dataXml)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tableXml` | string | yes |  | Report table definition. |
| `tableType` | string | yes |  | Table type from the definition. |
| `dataXml` | string | yes |  | Data set. An empty string gives an empty result. |

**Returns:** string. The rendered table as text.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Form queries

### expandAbstractFormQuery

```js
expandAbstractFormQuery(queryDef, context)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `queryDef` | string | yes |  | `queryDef` whose conditions depend on the form context, as XML text. |
| `context` | string | yes |  | Form context, as XML text. |

**Returns:** string. The expanded `queryDef` as XML text.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Schema contexts

Temporary schemas that you register are kept in the current context. Use a named context to keep them apart. See [schema registration functions](schema-registration-functions.md).

### setContext

```js
setContext(contextId)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `contextId` | string | yes |  | Any string. Make it unique, for example by adding a record id. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### releaseContext

```js
releaseContext(contextId)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `contextId` | string | yes |  | The id passed to `setContext`. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Release contexts in reverse order. If the current context does not start with this id, the call fails with an error.

## Examples

Register a temporary schema in its own context:

```js
var contextId = "cusReport/123";
setContext(contextId);
try {
  registerSchema("temp:cusLine", '<schema name="cusLine" namespace="temp">' +
    '<element name="cusLine"><attribute name="total" type="long"/></element></schema>');
  logInfo(getSchema("temp:cusLine").toXMLString());
}
finally {
  releaseContext(contextId);
}
```

## See also

[schema registration functions](schema-registration-functions.md)

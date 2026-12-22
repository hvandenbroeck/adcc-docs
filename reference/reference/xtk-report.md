---
id: xtk-report
title: "xtk:report (reports)"
kind: soap
build: "7 (9421)"
summary: "Server methods that list, build, save, publish and export Campaign reports and their data."
apis: [xtk:report#GetSourceAsHtml, xtk:report#GetSource, xtk:report#GetInputValues, xtk:report#FillSteps, xtk:report#FillStepsWithFilter, xtk:report#SelectTopValues, xtk:report#GetDescriptiveAnalysisData, xtk:report#DisplayDescriptiveAnalysis, xtk:report#DisplayDescriptiveAnalysisEx, xtk:report#GenerateAnalysisWidget, xtk:report#RegisterTransientSchema, xtk:report#ExecuteTransientQuery, xtk:report#GetReportList, xtk:report#GetAvailableReports, xtk:report#GetAvailableReportsEx, xtk:report#Save, xtk:report#Publish, xtk:report#DictionaryCheck, xtk:report#GenerateAndSaveReport, xtk:report#GenerateFlatReport, xtk:report#ExportDescriptiveAnalysis, xtk:report#Export, xtk:report#export, xtk:report#exportSaved, xtk:report#GetUsedLanguagesEnum]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/report.xml
  - datakit/xtk/eng/js/exportReport.js:5375
  - datakit/xtk/eng/xsl/form/report.xsl:14
  - datakit/xtk/eng/xsl/form/core.xsl:1692
  - datakit/xxl/eng/js/fullfda.js:298
---

# xtk:report (reports)

Server methods that list, build, save, publish and export Campaign reports and their data.

The `xtk:report` schema stores report definitions. Many of these methods are used by the report engine and the report editor, and you rarely call them yourself. The ones you are likely to script are `Publish`, `Export` and `GenerateAndSaveReport`.

## List reports

### GetReportList
Returns the reports available for a context, with their history.

```js
xtk.report.GetReportList(activeContext, schema, selection, locationName)
```

| Parameter | Type | Description |
|---|---|---|
| `activeContext` | string | Active context (selection, global) |
| `schema` | string | Schema involved |
| `selection` | string | Not described by Adobe. |
| `locationName` | string | Not described by Adobe. |

**Returns:** `reports` (XML document): List of eligible reports.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetAvailableReports
Returns the reports without history.

```js
xtk.report.GetAvailableReports(activeContext, schema, selection, locationName, filter)
```

| Parameter | Type | Description |
|---|---|---|
| `activeContext` | string | Active context (selection, global) |
| `schema` | string | Schema involved |
| `selection` | string | Not described by Adobe. |
| `locationName` | string | Not described by Adobe. |
| `filter` | string | Not described by Adobe. |

**Returns:** `reports` (XML document): List of eligible reports.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetAvailableReportsEx
The same, with a filter, a sort order and paging (`lineCount`, `startLine`).

```js
xtk.report.GetAvailableReportsEx(activeContext, schema, selection, where, orderBy, editionMode, lineCount, startLine, locationName)
```

| Parameter | Type | Description |
|---|---|---|
| `activeContext` | string | Active context (selection, global) |
| `schema` | string | Schema involved |
| `selection` | string | IDs of the selected entities, separated by ',' |
| `where` | XML document | Filtering 'where' node |
| `orderBy` | XML document | Sorting 'orderBy' node |
| `editionMode` | number | During editing, non-published reports are also visible |
| `lineCount` | number | Number of reports to collect |
| `startLine` | number | Offset to apply for page numbering |
| `locationName` | string | Not described by Adobe. |

**Returns:** `reports` (XML document): List of eligible reports.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Generate, save and export

### GenerateAndSaveReport
Generates a report on the server and saves it in the history. Returns its identifier and date.

```js
xtk.report.GenerateAndSaveReport(reportName, context)
```

| Parameter | Type | Description |
|---|---|---|
| `reportName` | string | Internal name of the report |
| `context` | XML document | Report configuration |

**Returns:** `result` (XML document): Unique identifier and record date.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Save
Saves a report that is already generated.

```js
xtk.report.Save(data, reportName)
```

| Parameter | Type | Description |
|---|---|---|
| `data` | XML element | Data used by the reports |
| `reportName` | string | Internal name of the report |

**Returns:** `result` (XML document): Unique identifier and record date.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GenerateFlatReport
Builds the intermediate XML that an export uses. In Adobe's code, only a deprecated export library calls it.

```js
xtk.report.GenerateFlatReport(reportName, context)
```

| Parameter | Type | Description |
|---|---|---|
| `reportName` | string | Internal name of the report |
| `context` | XML document | Not described by Adobe. |

**Returns:** `flatReport` (XML document).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Export
Generates a report and writes it to a file. A comment in Adobe's code lists the formats `OOXML_SS`, `ODF_SS` and `PDF`. To export a saved report, pass an empty name and a context with `_historyId`, or use `exportSaved`.

```js
xtk.report.Export(reportName, context, exportFormat, fileName, isAdHoc)
```

| Parameter | Type | Description |
|---|---|---|
| `reportName` | string | Internal name of the report |
| `context` | XML document | Execution context. |
| `exportFormat` | string | Export format |
| `fileName` | string | Output file name |
| `isAdHoc` | boolean | Specifies whether the export concerns an ad hoc report |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### export
A hidden, deprecated wrapper that calls `Export`. Use `Export`.

```js
xtk.report.export(reportName, context, exportFormat, fileName, isAdHoc)
```

| Parameter | Type | Description |
|---|---|---|
| `reportName` | string | Internal name of the report |
| `context` | XML document | Not described by Adobe. |
| `exportFormat` | string | Export format |
| `fileName` | string | Output file name |
| `isAdHoc` | boolean | Specifies whether the export concerns an ad hoc report |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `xtk:exportReport.js`  
**Evidence:** **undocumented**, schema

### exportSaved
Exports a report from the history to a file.

```js
xtk.report.exportSaved(reportHistoryId, exportFormat, fileName)
```

| Parameter | Type | Description |
|---|---|---|
| `reportHistoryId` | string | Report history ID |
| `exportFormat` | string | Export format |
| `fileName` | string | Output file name |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `xtk:exportReport.js`  
**Evidence:** official documentation, schema

## Publish and translate

### Publish
> **Trap:** it publishes **every** report that matches the condition. Check the condition first.

Adobe's code calls it after a package installation, an upgrade or a Full FDA deployment.

```js
xtk.report.Publish(where)
```

| Parameter | Type | Description |
|---|---|---|
| `where` | XML element | Selection |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### DictionaryCheck
Searches the selected definitions for strings to translate and returns statistics.

```js
xtk.report.DictionaryCheck(where)
```

| Parameter | Type | Description |
|---|---|---|
| `where` | XML element | Selection. |

**Returns:** `stats` (XML element): Translation statistics.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetUsedLanguagesEnum
Returns an enumeration of the languages that a report uses.

```js
xtk.report.GetUsedLanguagesEnum(designLanguage, defaultLanguage, additionalLanguages)
```

| Parameter | Type | Description |
|---|---|---|
| `designLanguage` | string | Design language |
| `defaultLanguage` | string | Default language |
| `additionalLanguages` | XML element | Other languages |

**Returns:** `enum` (XML element): Enumeration with the languages used.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Descriptive analysis

### GetDescriptiveAnalysisData
Runs the query for the data of an analysis chart.

```js
xtk.report.GetDescriptiveAnalysisData(entity, context)
```

| Parameter | Type | Description |
|---|---|---|
| `entity` | XML element | XML document describing the chart |
| `context` | XML document | XML context used to filter the data |

**Returns:** `data` (XML document): Data in XML format.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GenerateAnalysisWidget
Builds the widget from the analysis definition and the data.

```js
xtk.report.GenerateAnalysisWidget(entity, javascriptId, queryResult)
```

| Parameter | Type | Description |
|---|---|---|
| `entity` | XML document | XML document describing the widget |
| `javascriptId` | string | Unique ID of the widget |
| `queryResult` | XML document | XML document containing the data |

**Returns:** `javascript` (XML document): Widget creation JavaScript.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### DisplayDescriptiveAnalysis
Returns the HTML page of an analysis.

```js
xtk.report.DisplayDescriptiveAnalysis(entity, serverUrl)
```

| Parameter | Type | Description |
|---|---|---|
| `entity` | XML document | Definition of the analysis. |
| `serverUrl` | string | Not described by Adobe. |

**Returns:** `html` (string): HTML source of the page to display the result of the analysis.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### DisplayDescriptiveAnalysisEx
The same, with an execution context.

```js
xtk.report.DisplayDescriptiveAnalysisEx(entity, execContext, serverUrl)
```

| Parameter | Type | Description |
|---|---|---|
| `entity` | XML element | Definition of the analysis. |
| `execContext` | XML element | Execution context. |
| `serverUrl` | string | Not described by Adobe. |

**Returns:** `html` (string): HTML source of the page to display the result of the analysis.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### ExportDescriptiveAnalysis
Exports an analysis and returns a file name.

```js
xtk.report.ExportDescriptiveAnalysis(entity, execContext, exportFormat)
```

| Parameter | Type | Description |
|---|---|---|
| `entity` | XML document | Definition of the descriptive analysis |
| `execContext` | XML document | Execution context. |
| `exportFormat` | string | Export format |

**Returns:** `fileName` (string): Export format.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Work tables of a report

The code that Campaign generates for a report calls these two methods.

### RegisterTransientSchema
Registers the temporary schema for the result of a query.

```js
xtk.report.RegisterTransientSchema(name, label, sqltable, query)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Schema name |
| `label` | string | Schema label |
| `sqltable` | string | SQL name of the table |
| `query` | XML element | Query definition |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### ExecuteTransientQuery
> **Trap:** it writes to the database. The result goes into a work table.

Runs a query and stores the result.

```js
xtk.report.ExecuteTransientQuery(name, label, sqltable, query)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Schema name |
| `label` | string | Schema label |
| `sqltable` | string | SQL name of the table |
| `query` | XML element | Query definition |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Report editor helpers

### GetSourceAsHtml
Returns the source code of a form in HTML.

```js
xtk.report.GetSourceAsHtml(form, renderer)
```

| Parameter | Type | Description |
|---|---|---|
| `form` | XML element | Report definition. |
| `renderer` | string | Document type to generate. |

**Returns:** an array with `source` (string): Source code, `logs` (XML element): Generation logs.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### GetSource
Returns the source code of a form by its identifier.

```js
xtk.report.GetSource(formId, target, compiled, version)
```

| Parameter | Type | Description |
|---|---|---|
| `formId` | string | Form identifier. |
| `target` | string | Document type to generate. |
| `compiled` | boolean | Recover the complete version |
| `version` | string | Document version to generate. |

**Returns:** an array with `source` (string): Source code, `logs` (XML element): Generation logs.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### GetInputValues
Returns the possible values of an input zone in a form.

```js
xtk.report.GetInputValues(schema, input)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Survey edit schema. |
| `input` | XML element | Input zone. |

**Returns:** `options` (XML element): Possible values for this input zone.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### FillSteps
Creates cutoffs for bins with equal numbers of records.

```js
xtk.report.FillSteps(schema, expr, classCount)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Root schema of analysis |
| `expr` | string | Source expression |
| `classCount` | number | Number of bins to generate |

**Returns:** `samplingSteps` (XML element): List of steps.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### FillStepsWithFilter
The same, with a filter on the schema.

```js
xtk.report.FillStepsWithFilter(schema, expr, classCount, filter)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Root schema of analysis |
| `expr` | string | Source expression |
| `classCount` | number | Number of bins to generate |
| `filter` | XML element | Filter on the schema |

**Returns:** `samplingSteps` (XML element): List of steps.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### SelectTopValues
Returns the most frequent values of an expression.

```js
xtk.report.SelectTopValues(schema, expr, classCount)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Root schema of analysis |
| `expr` | string | Source expression |
| `classCount` | number | Number of bins to generate |

**Returns:** `selectedValues` (XML element): List of values.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

## Examples

Publish one of your reports:

```js
var where = new XML("<where><condition expr=\"@internalName = 'cusSales'\"/></where>");
xtk.report.Publish(where);
```

Export a saved report to a PDF file (the history ID and path are examples):

```js
var historyId = "12345";
xtk.report.exportSaved(historyId, "PDF", "/tmp/sales.pdf");
```

## See also

[xtk:olapCube](xtk-olapCube.md), [File](File.md), [xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md)

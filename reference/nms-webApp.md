---
id: nms-webApp
title: "nms:webApp methods"
kind: soap
build: "7 (9421)"
summary: "Publishes, translates and maintains web applications and surveys."
apis: [nms:webApp#GetSourceAsHtml, nms:webApp#GetSource, nms:webApp#GetInputValues, nms:webApp#FillSteps, nms:webApp#FillStepsWithFilter, nms:webApp#SelectTopValues, nms:webApp#Publish, nms:webApp#DictionaryCheck, nms:webApp#DictionaryImport, nms:webApp#DictionaryExport, nms:webApp#ScanResources, nms:webApp#GenerateSchema, nms:webApp#TranslateToInstanceLanguage, nms:webApp#RemoveLog, nms:webApp#NormalizeField, nms:webApp#RemoveUnusedField, nms:webApp#InvalidateWebAppCache, nms:webApp#GetUsedLanguagesEnum, nms:webApp#DeleteWebApp]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/webApp.xml
  - datakit/nms/eng/js/wkfSurvey.js:182
  - datakit/nms/eng/js/wkfSurvey.js:518
  - datakit/xtk/eng/js/webApp.js:1186
  - datakit/nms/eng/package/core.xml:8754
---

# nms:webApp methods

Publishes, translates and maintains web applications and surveys.

`nms:webApp` stores web applications and surveys. Most methods serve the console editor. The methods inherited from [`xtk:abstractForm`](xtk-abstractForm.md) are listed there too.

## Publish

### Publish

```js
nms.webApp.Publish(where, appState)
```

| Parameter | Type | Description |
|---|---|---|
| `where` | XML element | Selection. |
| `appState` | number | New status: 0 being edited, 5 pending publication, 10 online, 20 closed. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Publishes the web applications matched by the `where` element.

### InvalidateWebAppCache

```js
nms.webApp.InvalidateWebAppCache(where)
```

| Parameter | Type | Description |
|---|---|---|
| `where` | XML element | Selection. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Clears the cache of the selected web applications.

### GenerateSchema

```js
nms.webApp.GenerateSchema(webAppId)
```

| Parameter | Type | Description |
|---|---|---|
| `webAppId` | string | Web application ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Generates the schema that stores the answers of a survey. Call it after you change survey fields, before you publish.

### DeleteWebApp

```js
nms.webApp.DeleteWebApp(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Web application identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `xtk:webApp.js`  
**Evidence:** official documentation, schema

Deletes a web application and releases its translation strings. An empty ID does nothing.

## Translate

### DictionaryCheck

```js
nms.webApp.DictionaryCheck(where)
```

| Parameter | Type | Description |
|---|---|---|
| `where` | XML element | Selection. |

**Returns:** `stats` (XML element): Translation statistics.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Searches the selected applications for strings to translate and returns statistics.

### DictionaryExport

```js
nms.webApp.DictionaryExport(where, exportOption, exportFormat)
```

| Parameter | Type | Description |
|---|---|---|
| `where` | XML element | Selection. |
| `exportOption` | number | 0 one file per language, 1 one file per web application, 2 one file per language and application, 3 one file for all. Options 1 and 3 are CSV only. |
| `exportFormat` | string | Export format |

**Returns:** `files` (XML element): Description of the output files.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Exports the strings and returns a description of the files.

### DictionaryImport

```js
nms.webApp.DictionaryImport(fileName)
```

| Parameter | Type | Description |
|---|---|---|
| `fileName` | string | Name of the file or archive to import. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Imports translated strings from a CSV or XLIFF file or archive.

### ScanResources

```js
nms.webApp.ScanResources(webApp)
```

| Parameter | Type | Description |
|---|---|---|
| `webApp` | XML element | Web application definition. |

**Returns:** `resources` (XML element): Resources to translate.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the resources of a definition that need translation.

### TranslateToInstanceLanguage

```js
nms.webApp.TranslateToInstanceLanguage(where, parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `where` | XML element | WebApp filters to be translated |
| `parameters` | XML element | XML element with the following attributes: destLang(string, default:instance language, can be any of en, fr, de, ..., see xtk:dictionaryString/@lang) |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Replaces package strings with the instance language, for applications made with the digital content editor. A package installation script of Adobe runs it for built-in applications. Hidden: treat it as internal.

### GetUsedLanguagesEnum

```js
nms.webApp.GetUsedLanguagesEnum(designLanguage, defaultLanguage, additionalLanguages)
```

| Parameter | Type | Description |
|---|---|---|
| `designLanguage` | string | Design language |
| `defaultLanguage` | string | Default language |
| `additionalLanguages` | XML element | Other languages |

**Returns:** `enum` (XML element): Enumeration with the languages used.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Builds an enumeration of the languages used in the application.

## Form editor helpers

### GetSource

```js
nms.webApp.GetSource(formId, target, compiled, version)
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

Returns the generated source code of a form, with generation logs.

### GetSourceAsHtml

```js
nms.webApp.GetSourceAsHtml(form, renderer)
```

| Parameter | Type | Description |
|---|---|---|
| `form` | XML element | Report definition. |
| `renderer` | string | Document type to generate. |

**Returns:** an array with `source` (string): Source code, `logs` (XML element): Generation logs.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

The same from a definition element, as HTML.

### GetInputValues

```js
nms.webApp.GetInputValues(schema, input)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Survey edit schema. |
| `input` | XML element | Input zone. |

**Returns:** `options` (XML element): Possible values for this input zone.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Returns the possible values of an input field.

### FillSteps

```js
nms.webApp.FillSteps(schema, expr, classCount)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Root schema of analysis |
| `expr` | string | Source expression |
| `classCount` | number | Number of bins to generate |

**Returns:** `samplingSteps` (XML element): List of steps.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Creates cut points that split the values of an expression into equal groups, for charts.

### FillStepsWithFilter

```js
nms.webApp.FillStepsWithFilter(schema, expr, classCount, filter)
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

`FillSteps` with a filter.

### SelectTopValues

```js
nms.webApp.SelectTopValues(schema, expr, classCount)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Root schema of analysis |
| `expr` | string | Source expression |
| `classCount` | number | Number of bins to generate |

**Returns:** `selectedValues` (XML element): List of values.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Returns the most frequent values of an expression.

## Survey data

### RemoveLog

```js
webApp.RemoveLog(webAppLogList)
```

| Parameter | Type | Description |
|---|---|---|
| `webAppLogList` | XML element | Element with one `<key value="..."/>` per response. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Implemented in:** `nms:wkfSurvey.js`  
**Evidence:** official documentation, schema

> **Trap:** this permanently deletes survey responses from the database.

### NormalizeField

```js
nms.webApp.NormalizeField(selectedWebApp, archivedField, newSQLName, tableName, schemaId, rename)
```

| Parameter | Type | Description |
|---|---|---|
| `selectedWebApp` | XML element | List of surveys which can contain the field to be normalized. |
| `archivedField` | XML element | Information on the field to be normalized. |
| `newSQLName` | string | New SQL name of this field. |
| `tableName` | string | Name of the table which will contain the new SQL field. |
| `schemaId` | string | Schema identifier (view) where to add a reference belonging to the new field (optional). |
| `rename` | boolean | Also rename previously standardized fields. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:wkfSurvey.js`  
**Evidence:** official documentation, schema

Moves an archived survey field to a real SQL column, copies the answers and republishes the surveys. It changes the database structure. Run it from the console wizard, and take a backup first.

### RemoveUnusedField

```js
webApp.RemoveUnusedField()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

The console calls it when you leave the web application form, to clean the definition of unused fields. It passes the whole definition and reads back the result, although the schema declares no parameters.

## Examples

Publish one application and keep it online:

```js
var where = new XML(
  "<where><condition expr=\"@internalName = 'cusSignup'\"/></where>");
nms.webApp.Publish(where, 10);
```

## See also

[xtk:abstractForm methods](xtk-abstractForm.md), [nms:purl methods](nms-purl.md)

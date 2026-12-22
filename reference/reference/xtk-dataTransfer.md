---
id: xtk-dataTransfer
title: "xtk:dataTransfer methods"
kind: soap
build: "7 (9421)"
summary: "Runs, previews and cleans up import and export jobs."
apis: [xtk:dataTransfer#Start, xtk:dataTransfer#RejectExport, xtk:dataTransfer#TestCalcField, xtk:dataTransfer#ExportPreview, xtk:dataTransfer#GetFilesToDownload, xtk:dataTransfer#AutoDetect, xtk:dataTransfer#Cleanup]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/dataTransfer.xml
  - datakit/xtk/eng/form/downloadDataTransferFiles.xml:8
  - datakit/xtk/eng/navtree/core.xml:673
---

# xtk:dataTransfer methods

Runs, previews and cleans up import and export jobs.

A data transfer (`xtk:dataTransfer`) is an import or export job made with the console wizard. Apart from the console's own calls, no use in scripts was found. Test before you rely on these methods.

## Run

### Start

```js
dataTransfer.Start()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

Starts the transfer of a job record.

### RejectExport

```js
dataTransfer.RejectExport()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

Exports the rejected rows of a job.

### Cleanup

```js
xtk.dataTransfer.Cleanup(jobId)
```

| Parameter | Type | Description |
|---|---|---|
| `jobId` | string | Transfer identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Purges the execution history of a job.

## Wizard helpers

### AutoDetect

```js
xtk.dataTransfer.AutoDetect(fileName, codepage)
```

| Parameter | Type | Description |
|---|---|---|
| `fileName` | string | File name |
| `codepage` | number | Character encoding |

**Returns:** `result` (XML document): Returns the first lines of the file.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Detects the format of a file and returns its first lines.

### TestCalcField

```js
xtk.dataTransfer.TestCalcField(dataTransferStep, calcFieldName)
```

| Parameter | Type | Description |
|---|---|---|
| `dataTransferStep` | XML document | Data transfer step where the calculated field is defined |
| `calcFieldName` | string | Calculated field to test |

**Returns:** `calcFieldValues` (XML document): Returns the list of values for each sample line (calcFieldValues/line) and the field name (calcFieldValues/@name).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Tests a calculated field with the sample lines of the step.

### ExportPreview

```js
xtk.dataTransfer.ExportPreview(dataTransferStep, lineCount, countMode, calcFieldName)
```

| Parameter | Type | Description |
|---|---|---|
| `dataTransferStep` | XML document | Transfer step where the calculated field is defined. |
| `lineCount` | number | Number of lines to return |
| `countMode` | boolean | Line counting mode |
| `calcFieldName` | string | Name of the observed calculated field. If empty, it is a global preview of the output file. |

**Returns:** an array with `resultColumns` (XML document): Returns the values of the export file columns (line/col/val, line/col/errors), `resultXML` (XML document): Returns the output XML document of the query, `resultSQLRequest` (string): Returns the SQL query executed.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Previews the output columns for the first lines. The result also includes the SQL query that ran.

### GetFilesToDownload

```js
xtk.dataTransfer.GetFilesToDownload(jobId)
```

| Parameter | Type | Description |
|---|---|---|
| `jobId` | number | Transfer identifier |

**Returns:** an array with `filesToDownload` (XML element): Returns the list of files which can be downloaded as an element [dataTransfer/properties/filesToDownload], `filesNotToDownload` (XML element): Returns the list of files which cannot be downloaded as an element [dataTransfer/properties/filesNotToDownload].  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns two lists: files of the job that can be downloaded, and files that cannot.

## Examples

Purge the history of one job:

```js
xtk.dataTransfer.Cleanup("5120");
```

## See also

[xtk:fileRes methods](xtk-fileRes.md)

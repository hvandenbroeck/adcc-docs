---
id: nl-monitoring
title: "nl:monitoring"
kind: soap
build: "7 (9421)"
summary: "Reports the state of server processes and reads server log files."
apis: [nl:monitoring#DumpInstanceState, nl:monitoring#DumpInstanceStateEx, nl:monitoring#DumpCurrentInstanceState, nl:monitoring#DumpArchivingStatus, nl:monitoring#GetMissingProcesses, nl:monitoring#GetLogFileContent, nl:monitoring#GetLogFileList]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nl/eng/schema/monitoring.xml
  - datakit/xtk/eng/js/readLogFile.js
  - datakit/xtk/eng/js/coreListConf.js:290
  - datakit/xtk/eng/jssp/production.jssp:31
---

# nl:monitoring

Reports the state of server processes and reads server log files.

Use these methods to watch an instance.

## Process state

### DumpInstanceState

```js
nl.monitoring.DumpInstanceState(mask, includeDead)
```

| Parameter | Type | Description |
|---|---|---|
| `mask` | string | Mask for instances to consider |
| `includeDead` | boolean | Add list of dead processes |

**Returns:** `monitoring` (XML element).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the status of server processes for the instances that match the mask.

### DumpInstanceStateEx

```js
nl.monitoring.DumpInstanceStateEx(mask, includeDead, noDatabaseCheck, criticalLevel)
```

| Parameter | Type | Description |
|---|---|---|
| `mask` | string | Mask for instances to consider |
| `includeDead` | boolean | Add list of dead processes |
| `noDatabaseCheck` | boolean | Does not check alerts from database objects |
| `criticalLevel` | number | Filters severity of returned alerts |

**Returns:** `monitoring` (XML element).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Like `DumpInstanceState`, with two more filters.

### DumpCurrentInstanceState

```js
nl.monitoring.DumpCurrentInstanceState()
```

**Returns:** `monitoring` (XML element).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the status of the current instance. Adobe's production dashboard uses it.

### DumpArchivingStatus

```js
nl.monitoring.DumpArchivingStatus()
```

**Returns:** `monitoring` (XML element).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the status of the archiving server.

### GetMissingProcesses

```js
nl.monitoring.GetMissingProcesses()
```

**Returns:** `processList` (XML element).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the processes that are missing.

## Log files

Log lines can contain personal data and server details. Do not show them to users who do not need them.

### GetLogFileList

```js
nl.monitoring.GetLogFileList()
```

**Returns:** `result` (string).  
**Call on:** the schema (static)  
**Access:** `admin`  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `xtk:readLogFile.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

The result is a JSON string such as `{"files":["mta@default","web@demo"]}`. Parse it before use. The list holds the `.log` files of the current instance and of `default`.

### GetLogFileContent

```js
nl.monitoring.GetLogFileContent(process, filterType, filterValue, sortValue, startDateTime, endDateTime, startLine, maxLineCount)
```

| Parameter | Type | Description |
|---|---|---|
| `process` | string | Value from the list, `name@instance`. Default `web@default`. |
| `filterType` | string | Line type, `all` (default) or for example `error`. It must equal the type written in the log. |
| `filterValue` | string | Keep only messages that contain this text. Case does not matter. |
| `sortValue` | string | `ASC` (default) or `DESC`. |
| `startDateTime` | string | Oldest date to keep, for example `2026-01-20T00:00:00Z`. |
| `endDateTime` | string | Newest date to keep. |
| `startLine` | number | Where to continue reading. Use the `startLine` of the previous result. |
| `maxLineCount` | number | Maximum number of entries. Default 50. |

**Returns:** `result` (string).  
**Call on:** the schema (static)  
**Access:** `admin`  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `xtk:readLogFile.js`  
**Evidence:** **undocumented**, schema

The result is a JSON string with `content`, `startLine` and `filePath`. Each entry has `date`, `type`, `message` and `lineOffset`. A returned `startLine` of `-1` means there is nothing more to read.

It throws if the instance is neither the current one nor `default`, if the process name has characters other than letters, digits, `-` and `_`, or if the file is missing or unreadable.

## Examples

```js
var files = JSON.parse(nl.monitoring.GetLogFileList()).files;
logInfo(files.join(", "));
```

```js
var data = JSON.parse(nl.monitoring.GetLogFileContent(
  "web@default", "error", "", "DESC", "", "", 0, 20));
for each (var line in data.content)
  logInfo(line.date + " " + line.message);
```

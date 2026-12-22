---
id: nms-group
title: "nms:group methods"
kind: soap
build: "7 (9421)"
summary: "Methods on lists (nms:group) to add or remove records, import files and map Adobe audiences."
apis: [nms:group#Register, nms:group#Unregister, nms:group#BuildFromCube, nms:group#ImportFile, nms:group#CheckImportFile, nms:group#Cleanup, nms:group#ApplyModel, nms:group#SimulateImport, nms:group#SimulationReport, nms:group#DataImport, nms:group#createAudienceMapping, nms:group#deleteAudienceMapping]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/srcSchema/group.xml
  - datakit/crm/eng/srcSchema/group.xml
  - datakit/nms/eng/js/group.js
  - datakit/crm/eng/js/structureAndCleansing.js:1341
  - datakit/nms/eng/js/macIntegration.js:326
---

# nms:group methods

Methods on lists (nms:group) to add or remove records, import files and map Adobe audiences.

`nms:group` stores lists: sets of records, such as recipients, that you can target.

## Members of a list

### Register

```js
group.Register(recipientList)
```

| Parameter | Type | Description |
|---|---|---|
| `recipientList` | XML element | XML with a `data` element that has one child per record to add. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Implemented in:** `nms:group.js`  
**Evidence:** official documentation, schema

Adds records to a list. The method is declared to receive only the primary key of the list.

In Adobe's code it writes only for lists of type 1 or 2. For other types it does nothing and reports no error.

### Unregister

```js
group.Unregister(recipientList)
```

| Parameter | Type | Description |
|---|---|---|
| `recipientList` | XML element | XML with a `where` element that selects the records to remove. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Implemented in:** `nms:group.js`  
**Evidence:** official documentation, schema

Removes the matching records from a list of type 1 or 2.

> **Trap:** in Adobe's code, when the condition produces no SQL `WHERE` clause, nothing is deleted and no error is raised.

### BuildFromCube

```js
nms.group.BuildFromCube(listId, conditions)
```

| Parameter | Type | Description |
|---|---|---|
| `listId` | number | List identifier |
| `conditions` | XML element | Conditions to define list building |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Fills a list from cells selected in a cube. Adobe's web code runs it as a job.

## Import a file into a list

These methods serve the list import wizards.

### ImportFile

```js
group.ImportFile()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

Starts the import of the list. The list object holds the settings.

### CheckImportFile

```js
group.CheckImportFile()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Imports the list with a data check. In Adobe's code the caller first sets `rejectFilename` and `fileMd5` on the object, then reads the rejected lines from that file.

### Cleanup

```js
nms.group.Cleanup(jobId)
```

| Parameter | Type | Description |
|---|---|---|
| `jobId` | string | List identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Purges the import log.

## CRM import wizard

These four come with the CRM package. They take the whole wizard document, so they are hard to call outside the wizard. Call them in this order.

### ApplyModel

```js
nms.group.ApplyModel(list)
```

| Parameter | Type | Description |
|---|---|---|
| `list` | XML element | Current list. |

**Returns:** `mappedList` (XML element): Enriched element.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/structureAndCleansing.js`  
**Evidence:** **undocumented**, schema

Applies the structure of a template to the columns of the list, to prepare the import. The function also takes an organizational unit that the schema does not declare.

### SimulateImport

```js
nms.group.SimulateImport(list)
```

| Parameter | Type | Description |
|---|---|---|
| `list` | XML element | Current list. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/structureAndCleansing.js`  
**Evidence:** **undocumented**, schema

Creates the list, checks the file, then runs a copy of the import workflow in simulation mode. It waits for the workflow to end.

### SimulationReport

```js
nms.group.SimulationReport(list, uploadStatus, sessionToken, serverUrl, orgUnit)
```

| Parameter | Type | Description |
|---|---|---|
| `list` | XML element | Current list. |
| `uploadStatus` | number | Upload state of the file. The value 3 (uploaded, same content) makes it look for an earlier import of the same file. |
| `sessionToken` | string | Session identifier |
| `serverUrl` | string | Server URL |
| `orgUnit` | number | ID of the organizational unit. |

**Returns:** `simulatedList` (XML element): List including the simulation report.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/structureAndCleansing.js`  
**Evidence:** **undocumented**, schema

Builds the simulation report and saves it on the list.

### DataImport

```js
nms.group.DataImport(list)
```

| Parameter | Type | Description |
|---|---|---|
| `list` | XML element | Current list. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/structureAndCleansing.js`  
**Evidence:** **undocumented**, schema

Runs the real import workflow and waits for it to end. In Adobe's code the workflow is started under the `crmOperator` login.

## Adobe audiences

Used to synchronize a list segment with Adobe Audience Manager.

### createAudienceMapping

```js
nms.group.createAudienceMapping(segmentId, destinationId)
```

| Parameter | Type | Description |
|---|---|---|
| `segmentId` | string | Segment ID |
| `destinationId` | number | Destination ID |

**Returns:** `mappingId` (string): Mapping ID.  
**Call on:** the schema (static)  
**Implemented in:** `nms:macIntegration.js`  
**Evidence:** official documentation, schema

Creates a mapping ID for a segment. It throws if the mapping cannot be created.

### deleteAudienceMapping

```js
nms.group.deleteAudienceMapping(segmentId, destinationId, oldMappingId)
```

| Parameter | Type | Description |
|---|---|---|
| `segmentId` | string | Segment ID |
| `destinationId` | number | Destination ID |
| `oldMappingId` | string | Mapping ID |

**Returns:** `successStatus` (boolean): Status.  
**Call on:** the schema (static)  
**Implemented in:** `nms:macIntegration.js`  
**Evidence:** official documentation, schema

Removes the mapping. In Adobe's code an empty `oldMappingId` returns `false`, and a failed removal throws.

## Examples

Purge the import log of one list:

```js
nms.group.Cleanup("1234");
```

Map a segment to a destination (values are placeholders):

```js
try {
  var mappingId = nms.group.createAudienceMapping("cusSegment1", 1234);
  logInfo("Mapping: " + mappingId);
} catch (e) {
  logWarning("Mapping failed: " + e);
}
```

## See also

[Schema entities](schema-entities.md)

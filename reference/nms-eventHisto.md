---
id: nms-eventHisto
title: "nms:eventHisto"
kind: soap
build: "7 (9421)"
summary: "Methods on the archive of Message Center events."
apis: [nms:eventHisto#PushEvent, nms:eventHisto#PushEvents, nms:eventHisto#SetEventProcessingConcurrency, nms:eventHisto#GetMirrorUrl]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/eventHisto.xml
  - datakit/nms/eng/form/eventHistoPreview.xml:4
  - datakit/nms/eng/js/messageCenter.js
---

# nms:eventHisto

Methods on the archive of Message Center events.

`nms:eventHisto` stores archived events. To send new events, use [nms:rtEvent](nms-rtEvent.md).

The schema says that `nms:messageCenter.js` implements `PushEvent`, `PushEvents` and `SetEventProcessingConcurrency`. No function for `nms:eventHisto` was found in that library. These three methods may fail: test before you rely on them.

### PushEvent

```js
nms.eventHisto.PushEvent(event)
```

| Parameter | Type | Description |
|---|---|---|
| `event` | XML document | Event. |

**Returns:** `id` (number): Technical identifier of the inserted event.  
**Call on:** the schema (static)  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** official documentation, schema

Inserts one event, according to the schema.

### PushEvents

```js
nms.eventHisto.PushEvents(eventCollection)
```

| Parameter | Type | Description |
|---|---|---|
| `eventCollection` | XML document | Collection of events. |

**Returns:** `ids` (XML document): Collection containing the combination of the external and internal identifiers used during insertion.  
**Call on:** the schema (static)  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** official documentation, schema

Inserts several events, according to the schema.

### SetEventProcessingConcurrency

```js
nms.eventHisto.SetEventProcessingConcurrency(workflowName, concurrency)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowName` | string | Name of the workflow to be replicated |
| `concurrency` | number | Number of rtEventsProcessing/batchEventsProcessing workflows to be present |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** **undocumented**, schema

Sets how many processing workflows run in parallel.

### GetMirrorUrl

```js
nms.eventHisto.GetMirrorUrl(eventHistoId)
```

| Parameter | Type | Description |
|---|---|---|
| `eventHistoId` | number | Id of the archived event. |

**Returns:** `mirrorUrl` (string).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the address of the mirror page of the event. Adobe's event preview form uses it. The page can show personal data, so share the address with care.

## Examples

```js
var url = nms.eventHisto.GetMirrorUrl(1234);
logInfo("Mirror page ready: " + (url != ""));
```

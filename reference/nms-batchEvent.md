---
id: nms-batchEvent
title: "nms:batchEvent"
kind: soap
build: "7 (9421)"
summary: "Inserts Message Center events into the batch queue."
apis: [nms:batchEvent#PushEvent, nms:batchEvent#PushEvents, nms:batchEvent#SetEventProcessingConcurrency]
tested_live: false
sources:
  - datakit/nms/eng/schema/batchEvent.xml
  - datakit/nms/eng/js/messageCenter.js:881
---

# nms:batchEvent

Inserts Message Center events into the batch queue.

`nms:batchEvent` stores batch events of Message Center. No call to these methods was found in Adobe's code. The calls that exist use [nms:rtEvent](nms-rtEvent.md).

### PushEvent

```js
nms.batchEvent.PushEvent(event)
```

| Parameter | Type | Description |
|---|---|---|
| `event` | XML document | Event. |

**Returns:** `id` (number): Technical identifier of the inserted event.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Inserts one event and returns its internal id.

### PushEvents

```js
nms.batchEvent.PushEvents(eventCollection)
```

| Parameter | Type | Description |
|---|---|---|
| `eventCollection` | XML document | Collection of events. |

**Returns:** `ids` (XML document): Collection containing the combination of the external and internal identifiers used during insertion.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Inserts several events. The result pairs your external identifiers with the internal ones.

### SetEventProcessingConcurrency

```js
nms.batchEvent.SetEventProcessingConcurrency(workflowName, concurrency)
```

| Parameter | Type | Description |
|---|---|---|
| `workflowName` | string | `batchEventsProcessing` for batch events. |
| `concurrency` | number | Number of copies of the workflow. It cannot be zero. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** **undocumented**, schema

The schema names `nms:messageCenter.js`, but that library only defines this function for `nms:rtEvent`. Whether the call works on `nms:batchEvent` is not confirmed. The `rtEvent` code works only with PostgreSQL, creates and starts copies of the workflow, and stores the number in an option.

## See also

[nms:rtEvent](nms-rtEvent.md), [nms:eventHisto](nms-eventHisto.md)

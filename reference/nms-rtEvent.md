---
id: nms-rtEvent
title: "nms:rtEvent methods"
kind: soap
build: "7 (9421)"
summary: "Sends transactional message events to Message Center, one at a time or as a collection."
apis: [nms:rtEvent#PushEvent, nms:rtEvent#PushEvents, nms:rtEvent#SetEventProcessingConcurrency]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/rtEvent.xml
  - datakit/nms/eng/js/lineConnector-v2.js:750
  - datakit/nms/eng/js/lineConnector-v2.js:830
  - datakit/nms/eng/js/messageCenter.js:2408
---

# nms:rtEvent methods

Sends transactional message events to Message Center, one at a time or as a collection.

A real-time event (`nms:rtEvent`) asks Message Center (transactional messaging) to send one message, for example an order confirmation. You push the event. Workflows on the execution instance then match its `type` to a published message template and send it. So a successful push does not mean that the message was sent.

`nms:batchEvent` declares the same two push methods for batch events. This page does not cover it.

## Push events

### PushEvent

```js
nms.rtEvent.PushEvent(event)
```

| Parameter | Type | Description |
|---|---|---|
| `event` | XML document | The `<rtEvent>` element. |

**Returns:** `id` (number): Technical identifier of the inserted event.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Inserts one event and returns its ID. Keep the ID to check the status later.

From another system, call the SOAP service `nms:rtEvent#PushEvent` with a session token and the event element. Adobe's LINE connector does this when a remote Message Center is configured. When none is configured, it calls the method locally and switches to the `mc` context for the call.

Common parts of the event, from the schema:

| Part | Meaning |
|---|---|
| `@type` | event type, which selects the message template |
| `@email` | email address of the target |
| `@mobilePhone` | mobile number of the target |
| `@wishedChannel` | channel number: 0 email, 1 SMS |
| `@externalId` | your own identifier, up to 64 characters |
| `@origin` | name of the system that sends the event |
| `@scheduled` | requested processing date |
| `@expiration` | date after which the event expires |
| `ctx` | your data, as XML. The template reads it from `rtEvent.ctx` |

### PushEvents

```js
nms.rtEvent.PushEvents(eventCollection)
```

| Parameter | Type | Description |
|---|---|---|
| `eventCollection` | XML document | Document that contains the events. |

**Returns:** `ids` (XML document): Collection containing the combination of the external and internal identifiers used during insertion.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Inserts several events in one call. The result links your external identifiers to the internal IDs, so set `externalId` on each event. The exact element names of the input and result documents are not confirmed. Check them on your instance before you rely on this method.

## Processing workflows

### SetEventProcessingConcurrency

```js
nms.rtEvent.SetEventProcessingConcurrency(workflowName, concurrency)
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

Sets how many copies of the `rtEventsProcessing` or `batchEventsProcessing` workflow run in parallel. It creates and starts copies of the workflow. It throws an error when `concurrency` is zero or when the database is not PostgreSQL. It is a setup task for an administrator, not for application code.

## Event status

| Value | Name | Meaning |
|---|---|---|
| 0 | `pending` | waiting |
| 1 | `processing` | delivery pending |
| 2 | `processed` | sent |
| 11 | `ignored` | ignored by the delivery |
| 12 | `deliveryFailed` | delivery error |
| 13 | `routingFailed` | no template covers the event |
| 14 | `tooOld` | expired |

## Examples

Send an order confirmation from a script on the execution instance. The event type `orderConfirmation` must match your template:

```js
var event = DOMDocument.fromJXON({
  rtEvent: {
    type: "orderConfirmation",
    email: "anna@example.com",
    externalId: "order-10457",
    origin: "webshop",
    wishedChannel: 0,
    ctx: { order: { number: "10457", total: "59.90" } }
  }
});
var eventId = nms.rtEvent.PushEvent(event);
logInfo("Event queued with id " + eventId);
```

Check what happened to it later:

```js
var event = xtk.queryDef.create(
  <queryDef schema="nms:rtEvent" operation="getIfExists">
    <select>
      <node expr="@status"/>
      <node expr="@processed"/>
    </select>
    <where><condition expr="@externalId = 'order-10457'"/></where>
  </queryDef>).ExecuteQuery();
logInfo("Status: " + event.@status);
```

## See also

[xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md), [nms:subscription methods](nms-subscription.md)

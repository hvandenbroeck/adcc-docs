---
id: nms-address
title: "nms:address"
kind: soap
build: "7 (9421)"
summary: "Returns the latest changes to quarantined addresses."
apis: [nms:address#GetQuarantines]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/address.xml
  - datakit/nms/eng/package/messageCenterControl.xml:1836
---

# nms:address

Returns the latest changes to quarantined addresses.

`nms:address` stores the status of email, SMS and messaging addresses (quarantine management). Message Center uses this method to copy quarantines from execution instances to the control instance.

### GetQuarantines

```js
nms.address.GetQuarantines(startDate, pointerName, quarantineCount, callerDate)
```

| Parameter | Type | Description |
|---|---|---|
| `startDate` | Date | Retrieve the quarantines modified since this date. When empty, the pointer value is used. |
| `pointerName` | string | Retrieve the quarantines modified since this pointer (optional). |
| `quarantineCount` | number | Maximum number of quarantines to retrieve, provided they were not updated during the same second. |
| `callerDate` | Date | Caller reference date. Lets you modify the quarantine date referential (optional). |

**Returns:** an array with `result` (XML document): Output document, list of quarantines, `nextDate` (Date): Date of the first non-retrieved quarantine (strictly higher than startDate), `hasMore` (boolean): If so, there are still quarantines to retrieve.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

It returns quarantines and removals from quarantine that changed since a date. Read the next batch while `hasMore` is true: pass `nextDate` as the new `startDate`.

> **Trap:** `quarantineCount` is not a strict limit. Records changed in the same second stay together.

## Examples

```js
var since = new Date(2026, 0, 1);
var result = nms.address.GetQuarantines(since, "", 1000, getCurrentDate());
var list = result[0];
var nextDate = result[1];
var hasMore = result[2];
logInfo("Next date: " + nextDate + ", more: " + hasMore);
```

To call another instance, log on first and add the tokens to the connection. See [SoapService](SoapService.md) and [nms:extAccount](nms-extAccount.md).

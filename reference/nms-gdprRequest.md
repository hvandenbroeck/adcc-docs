---
id: nms-gdprRequest
title: "nms:gdprRequest"
kind: soap
build: "7 (9421)"
summary: "Creates and confirms privacy requests to access or delete a person's data."
apis: [nms:gdprRequest#ConfirmDeletePending, nms:gdprRequest#DeleteRemoteData, nms:gdprRequest#CreateRequestByName, nms:gdprRequest#CreateRequestByID]
tested_live: false
sources:
  - datakit/nms/eng/schema/gdprRequest.xml
  - datakit/nms/eng/js/gdpr.js:1477
---

# nms:gdprRequest

Creates and confirms privacy requests to access or delete a person's data.

`nms:gdprRequest` stores privacy requests (GDPR, CCPA, PDPA, LGPD). The request type is `1` for access and `2` for delete.

> **Trap:** delete requests remove personal data. You cannot assume that you can get it back. Test on a non-production instance and check the reconciliation value.

## Create a request

### CreateRequestByName

```js
nms.gdprRequest.CreateRequestByName(namespaceName, reconciliationValue, type, confirmDeletePending)
```

| Parameter | Type | Description |
|---|---|---|
| `namespaceName` | string | Internal name of a privacy namespace (`nms:namespace`). |
| `reconciliationValue` | string | Value that identifies the person, for example an email address. |
| `type` | number | `1` access, `2` delete. |
| `confirmDeletePending` | boolean | Whether a confirmation is needed before data is deleted. |

**Returns:** `id` (number): ID of newly created request.  
**Call on:** the schema (static)  
**Implemented in:** `nms:gdpr.js`  
**Evidence:** **undocumented**, schema

Returns the id of the new request. It returns `0` and only writes an info log when the namespace does not exist, so check the result. The library function has a fifth `regulation` argument (default `1`, GDPR) that the schema does not declare. Whether you can pass it in a call is not confirmed.

### CreateRequestByID

```js
nms.gdprRequest.CreateRequestByID(namespaceID, reconciliationValue, type, confirmDeletePending)
```

| Parameter | Type | Description |
|---|---|---|
| `namespaceID` | number | Adobe Experience Cloud namespace id. |
| `reconciliationValue` | string | Reconciliation value |
| `type` | number | `1` access, `2` delete. |
| `confirmDeletePending` | boolean | Request confirm before deleting data |

**Returns:** `id` (number): ID of newly created request.  
**Call on:** the schema (static)  
**Implemented in:** `nms:gdpr.js`  
**Evidence:** **undocumented**, schema

The schema declares it, but no function for it was found in `nms:gdpr.js`. Test before you rely on it.

## Delete

### ConfirmDeletePending

```js
nms.gdprRequest.ConfirmDeletePending(gdprRequestId)
```

| Parameter | Type | Description |
|---|---|---|
| `gdprRequestId` | number | Privacy Request identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:gdpr.js`  
**Evidence:** **undocumented**, schema

Confirms a delete request. It sets the status to delete pending, and the deletion workflow takes it from there. The code does not check the current status, so confirm only requests that are waiting for confirmation.

### DeleteRemoteData

```js
nms.gdprRequest.DeleteRemoteData(address, midInstance)
```

| Parameter | Type | Description |
|---|---|---|
| `address` | string | Email address or phone number. It cannot be empty. |
| `midInstance` | boolean | `true` for a mid-sourcing instance, `false` for an execution instance. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:gdpr.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

> **Internal, do not use.** It deletes data at once on a remote instance. The operator needs the `privacyRight` right, and the code then raises its own rights to `admin`. Use privacy requests instead: the platform calls this method for you.

## Examples

```js
var id = nms.gdprRequest.CreateRequestByName(
  "cusEmail", "jane@example.com", 1, true);
if (id == 0)
  logWarning("Unknown privacy namespace");
```

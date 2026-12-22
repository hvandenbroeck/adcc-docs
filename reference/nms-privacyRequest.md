---
id: nms-privacyRequest
title: "nms:privacyRequest methods"
kind: soap
build: "7 (9421)"
summary: "Creates and confirms privacy requests to access or delete personal data (nms:privacyRequest)."
apis: [nms:privacyRequest#CreateRequestByName, nms:privacyRequest#CreateRequestByID, nms:privacyRequest#ConfirmDeletePending, nms:privacyRequest#DeleteRemoteData]
tested_live: false
sources:
  - datakit/nms/eng/srcSchema/privacyRequest.xml
  - datakit/nms/eng/js/gdpr.js:1923
---

# nms:privacyRequest methods

Creates and confirms privacy requests to access or delete personal data (nms:privacyRequest).

Privacy requests ask to access or delete the data of a person (GDPR, CCPA and similar). In Adobe's library, these methods work on the `nms:gdprRequest` records. See [nms:gdprRequest](nms-gdprRequest.md).

## Create and confirm

### CreateRequestByName

```js
nms.privacyRequest.CreateRequestByName(namespaceName, reconciliationValue, type, confirmDeletePending, regulation)
```

| Parameter | Type | Description |
|---|---|---|
| `namespaceName` | string | Namespace internal name |
| `reconciliationValue` | string | Reconciliation value |
| `type` | number | `1` for access, `2` for delete. |
| `confirmDeletePending` | boolean | `true` asks for a confirmation before data is deleted. |
| `regulation` | number | Regulation code. The default is `1`. |

**Returns:** `id` (number): ID of newly created request.  
**Call on:** the schema (static)  
**Implemented in:** `nms:gdpr.js`  
**Evidence:** **undocumented**, schema

Creates a request for the value in a namespace, and returns its ID.

> **Trap:** for an unknown namespace, the code means to return `0`, but its log line uses an undefined object. Expect an error instead, and handle both.

### CreateRequestByID

```js
nms.privacyRequest.CreateRequestByID(namespaceID, reconciliationValue, type, confirmDeletePending)
```

| Parameter | Type | Description |
|---|---|---|
| `namespaceID` | number | Adobe Experience Cloud namespace ID |
| `reconciliationValue` | string | Reconciliation value |
| `type` | number | Reconciliation value |
| `confirmDeletePending` | boolean | Request confirm before deleting data |

**Returns:** `id` (number): ID of newly created request.  
**Call on:** the schema (static)  
**Implemented in:** `nms:gdpr.js`  
**Evidence:** **undocumented**, schema

Do not use. A comment in the schema says it is not available yet, and no function for it was found in the library.

### ConfirmDeletePending

```js
nms.privacyRequest.ConfirmDeletePending(gdprRequestId)
```

| Parameter | Type | Description |
|---|---|---|
| `gdprRequestId` | number | Privacy Request identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:gdpr.js`  
**Evidence:** **undocumented**, schema

Confirms a delete request that is waiting. It sets the status to "delete pending", and the delete workflow then removes the data.

> **Trap:** the library function does not check the current status. Pass only the ID of a request that is waiting for confirmation.

## Remote deletion

### DeleteRemoteData

> **Internal, do not use.** The main instance calls this kind of method on mid-sourcing and execution instances. It deletes data at once, with no request record and no confirmation. To delete a person's data, create a privacy request.

```js
nms.privacyRequest.DeleteRemoteData(address, midInstance)
```

| Parameter | Type | Description |
|---|---|---|
| `address` | string | Email address or phone number. |
| `midInstance` | boolean | `true` for a mid-sourcing instance, `false` for an execution instance. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:gdpr.js`  
**Evidence:** **undocumented**, schema

It requires the `privacyRight` right, then runs under the `admin` login.

## Example

Create a delete request that needs a confirmation:

```js
try {
  var id = nms.privacyRequest.CreateRequestByName(
    "cusEmail", "john.doe@example.com", 2, true, 1);
  logInfo("Privacy request: " + id);
} catch (e) {
  logWarning("Request not created: " + e);
}
```

## See also

[nms:gdprRequest](nms-gdprRequest.md)

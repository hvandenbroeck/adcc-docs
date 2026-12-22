---
id: nms-subscription
title: "nms:subscription methods"
kind: soap
build: "7 (9421)"
summary: "Subscribes and unsubscribes recipients to information services, one by one or in bulk, and manages services."
apis: [nms:subscription#RecipientSubscribe, nms:subscription#SendConfirmation, nms:subscription#Subscribe, nms:subscription#Unsubscribe, nms:subscription#DeleteService, nms:subscription#GetAccessToken, nms:subscription#ExtractProjectDetailsFromJson]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/subscription.xml
  - datakit/nms/eng/package/core.xml:2049
  - datakit/nms/eng/package/core.xml:2501
  - datakit/xtk/eng/js/webApp.js:165
  - datakit/nms/eng/js/amcIntegration.js:1430
  - datakit/nms/eng/form/recipient.xml:295
---

# nms:subscription methods

Subscribes and unsubscribes recipients to information services, one by one or in bulk, and manages services.

An information service (`nms:service`) is a newsletter or another list that people join. `nms:subscription` stores who is subscribed to which service.

Use `Subscribe` and `Unsubscribe` for one recipient, for example in a web app, a JSSP or a workflow. The client console uses `RecipientSubscribe` for selections.

## One recipient

### Subscribe

```js
nms.subscription.Subscribe(serviceName, recipient, create)
```

| Parameter | Type | Description |
|---|---|---|
| `serviceName` | string | Internal names of the services, separated by commas. |
| `recipient` | XML element | Element that identifies the recipient. It can also carry field values to write. |
| `create` | boolean | `true` creates the recipient if it does not exist. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Subscribes one recipient to one or more services. The `_key` attribute of the element names the field or fields used to find the recipient, for example `_key="@email"` or `_key="@id"`. The official example passes a JavaScript object: `{recipient: {_key: "email", email: "..."}}`.

It does not take a confirmation message argument. Adobe's subscription web app sends its own confirmation afterwards. What happens when `create` is `false` and no recipient matches is not confirmed.

> **Trap:** the element is used like a write to the database. Never pass data from a web form or a request as it is. A visitor can add `_key` or `_operation` attributes. Adobe's unsubscribe web app deletes both from all child elements, to prevent SQL injection. It is safer to build a new element and copy only the fields you expect.

### Unsubscribe

```js
nms.subscription.Unsubscribe(serviceName, recipient)
```

| Parameter | Type | Description |
|---|---|---|
| `serviceName` | string | Internal names of the services, separated by commas. |
| `recipient` | XML element | Element that identifies the recipient, with `_key`. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Removes one recipient from one or more services. The same warning about outside data applies.

## Selections and confirmations

### RecipientSubscribe

```js
nms.subscription.RecipientSubscribe(recipientList, serviceList, subscribe, sendConfirmation)
```

| Parameter | Type | Description |
|---|---|---|
| `recipientList` | XML element | Selection of recipients. |
| `serviceList` | XML element | Selection of services. |
| `subscribe` | boolean | `true` subscribes, `false` unsubscribes. |
| `sendConfirmation` | XML element | Whether to send a confirmation message. |

**Returns:** `confirmationIds` (XML element): List of confirmation IDs.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Subscribes or unsubscribes many recipients at once. Adobe's forms pass the selections that the console builds, and often run it as a job with a progress log. The exact XML of a selection built by hand is not confirmed. In a script, a loop over a query with `Subscribe` is the clearer choice.

> **Trap:** recipients come first, then services. [`nms:recipient#RegisterGroup`](nms-recipient.md) uses the opposite order (lists first).

### SendConfirmation

```js
nms.subscription.SendConfirmation(internalName, confirmationId)
```

| Parameter | Type | Description |
|---|---|---|
| `internalName` | string | Internal name of associated delivery template |
| `confirmationId` | string | Confirmation message Id |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Sends the confirmation message for a confirmation ID, using a delivery template. No call was found in Adobe's shipped code, so test before you rely on it.

## Services and mobile setup

### DeleteService

```js
nms.subscription.DeleteService(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Service identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Deletes an information service. The console command "Delete selected information service(s)" calls it.

### GetAccessToken

> **Internal, do not use.**

```js
nms.subscription.GetAccessToken(clientEmailId, clientPrivateKey, projectId)
```

| Parameter | Type | Description |
|---|---|---|
| `clientEmailId` | string | FCM client email |
| `clientPrivateKey` | string | FCM client private key |
| `projectId` | string | FCM project id |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

The mobile application wizard calls it to test the connection to Firebase Cloud Messaging with the client credentials you give it. It returns nothing. Set up a mobile application in the console instead.

### ExtractProjectDetailsFromJson

> **Internal, do not use.**

```js
nms.subscription.ExtractProjectDetailsFromJson(projectFileName)
```

| Parameter | Type | Description |
|---|---|---|
| `projectFileName` | string | FCM project file name |

**Returns:** an array with `projectId` (string): FCM project id, `clientEmailId` (string): FCM client email, `clientPrivateKey` (string): FCM client private key.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Reads a Firebase project file for the mobile application wizard. Its output includes a private key. Do not call it from scripts, and do not log or store its result. Upload the file in the wizard instead.

## Examples

Subscribe by email address and create the recipient if needed. `NEWSLETTER` is the internal name of a service:

```js
var recipient = <recipient _key="@email"
                           email="anna@example.com"
                           firstName="Anna"/>;
nms.subscription.Subscribe("NEWSLETTER", recipient, true);
```

Unsubscribe a known recipient from two services:

```js
var recipient = <recipient _key="@id" id="12345"/>;
nms.subscription.Unsubscribe("NEWSLETTER,OFFERS", recipient);
```

In a JSSP, copy only the values you expect from the request:

```js
var email = String(request.getParameter("email") || "");
if (email.indexOf("@") > 0) {
  var recipient = <recipient _key="@email"/>;
  recipient.@email = email;
  nms.subscription.Subscribe("NEWSLETTER", recipient, true);
}
```

This last example lets anyone subscribe any address. On a public page, ask the person to confirm by email first (double opt-in).

## See also

[nms:recipient methods](nms-recipient.md), [nms:webForm methods](nms-webForm.md), [xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md)

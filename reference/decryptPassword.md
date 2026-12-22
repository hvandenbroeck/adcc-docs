---
id: decryptPassword
title: "decryptPassword"
kind: function
build: "7 (9421)"
summary: "Returns the clear text of an encrypted password. Internal function; do not use it in custom code."
documented: false
available_in: [Workflow (built-in or trusted activity), JSSP, SOAP Method]
not_available_in: [WebApp, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - datakit/nms/eng/jssp/imslogin.jssp:41
  - datakit/nms/eng/package/optional/maileva.xml:381
  - datakit/xtk/eng/schema/workflow.xml:10201
  - nlserver JSTContext::DefineDecryptPassword
  - nlserver JSServlet::VIsTrusted
---

# decryptPassword

Returns the clear text of an encrypted password. Internal function; do not use it in custom code.

> **Internal, do not use.** This page exists so that you can recognise the function in Adobe's code and understand the error when it is missing. It exposes secrets in clear text. Adobe does not document it.

```js
decryptPassword(encryptedPassword)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `encryptedPassword` | string | yes |  | The encrypted value, usually from an external account. |

**Returns:** string. The password in clear text.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Where it works

| Context | Available | Note |
|---|---|---|
| Workflow | yes | Only built-in workflows, or an activity marked as trusted |
| JSSP | yes |  |
| Web app | no |  |
| SOAP method | yes |  |
| Content management | no |  |
| Typology rule | no |  |
| Delivery properties | no |  |
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

- The server only defines this function in contexts it trusts. Elsewhere the script fails because `decryptPassword` is not defined.
- In a workflow you built yourself, it exists only while an activity marked as trusted is running. In the shipped schemas that setting belongs to the CRM workflow activities.
- Web apps and Interaction pages do not have it, even though they run in a servlet like a JSSP.

## What to do instead

- Let the platform use the external account: file transfer, database, CRM and delivery activities decrypt the password themselves.
- If your own script calls an external service, ask your administrator or Adobe which way of storing the credentials is supported on your instance.
- Never write the result to a log, a workflow variable or a page.

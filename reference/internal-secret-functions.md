---
id: internal-secret-functions
title: "Internal secret functions"
kind: function
build: "7 (9421)"
summary: "Functions that return keys and credentials of Adobe's integrations. Do not use them in custom code."
apis: [getAesOption, getGenesisUsername, getGenesisPassword, getGenesisEndpoint, getGenesisDecryptKey]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Import]
not_available_in: [Delivery message]
tested_live: false
sources:
  - datakit/nms/eng/package/lineV2.xml:1262
  - datakit/nms/eng/js/adobeGenesisConnection.js:61
  - datakit/nms/eng/js/aamigration.js:45
  - nlserver JS_getAesOption
---

# Internal secret functions

Functions that return keys and credentials of Adobe's integrations. Do not use them in custom code.

> **Internal, do not use.** These functions return encryption keys, account names, passwords and endpoints that belong to Adobe's own integrations. Custom code must not call them. This page exists so that you can recognize them in Adobe's code.

All are undocumented. Never write their results to a log, a workflow variable or a page.

For your own integrations, store the credentials of your own service in an external account and let the platform activities use it.

## Where it works

| Context | Available | Note |
|---|---|---|
| Workflow | yes |  |
| JSSP | yes |  |
| Web app | yes |  |
| SOAP method | yes |  |
| Content management | yes |  |
| Typology rule | yes |  |
| Delivery properties | yes |  |
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Functions

### getAesOption

```js
getAesOption(name[, useCache])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Name of the option that holds an AES key. |
| `useCache` | boolean | no | `false` | `true` reads from the option cache. |

**Returns:** any or null. The value of the option or vault secret, or `null`.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's LINE channel uses it to check that its key is set.

### getGenesisUsername

```js
getGenesisUsername()
```

**Returns:** string.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Default user name for Adobe's Analytics connector.

### getGenesisPassword

```js
getGenesisPassword()
```

**Returns:** string.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Default password for the same connector, in encrypted form.

### getGenesisEndpoint

```js
getGenesisEndpoint()
```

**Returns:** string.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Default service address for the same connector.

### getGenesisDecryptKey

```js
getGenesisDecryptKey()
```

**Returns:** string.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Key that decrypts the default password.

## See also

[encryption functions](encryption-functions.md), [decryptPassword](decryptPassword.md)

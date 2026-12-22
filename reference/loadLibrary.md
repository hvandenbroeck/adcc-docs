---
id: loadLibrary
title: "loadLibrary"
kind: function
build: "7 (9421)"
summary: "Loads and runs a JavaScript library stored in Campaign (xtk:javascript)."
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/crm/eng/package/lead.xml:691
  - datakit/nms/eng/js/centralLocal.js:500
  - datakit/crm/eng/js/connector.js:10
  - nlserver CJSExtendedContext::LoadLibrary
---

# loadLibrary

Loads and runs a JavaScript library stored in Campaign (xtk:javascript).

```js
loadLibrary(name[, useCache])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Library name, such as `cus:tools.js`. Adobe's code also uses a path form for its own libraries, such as `/nl/core/shared/nl.js`. |
| `useCache` | boolean | no | `true` | See below. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Behaviour

| `useCache` | Source | Second call for the same library |
|---|---|---|
| `true` (default) | entity cache | skipped: each library runs once per context |
| `false` | read directly from the database | runs again |

- Everything the library declares at top level becomes available to the calling script.
- A missing library, or an error inside it, throws an exception.
- Use `false` only when you need the latest version immediately. It adds a database query to every call and resets the library's global variables.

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
| Delivery message (MTA, mirror page) | no | **Conflict:** the official docs list this context |
| Import/export script | no | **Conflict:** the official docs list this context |

Availability is inferred from the server binary. See [contexts](../contexts.md).

> **Trap:** the official docs list delivery messages, but the binary does not provide `loadLibrary` when the MTA personalises messages or when the mirror page is built. For code shared between deliveries, use a personalisation block.

## Examples

Load a library and call a function from it. The library `cus:tools.js` contains:

```js
function cleanPhone(phone) {
  return String(phone).replace(/[^0-9+]/g, "");
}
```

The script, for example in a workflow:

```js
loadLibrary("cus:tools.js");
logInfo(cleanPhone("+32 (0)2 555 12 34"));
```

## See also

[logInfo](logInfo.md)

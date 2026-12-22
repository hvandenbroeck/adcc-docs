---
id: getOption
title: "getOption"
kind: function
build: "7 (9421)"
summary: "Reads the value of a platform option (xtk:option)."
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Import]
not_available_in: [Delivery message]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/jssp/deliveryContentEditor.jssp:41
  - datakit/xtk/eng/js/webApp.js:457
  - datakit/nms/eng/js/aautil.js:153
  - nlserver JS_getOption
---

# getOption

Reads the value of a platform option (xtk:option).

```js
getOption(name[, useCache])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Internal name of the option. |
| `useCache` | boolean | no | `false` | `true` reads from the option cache, `false` reads the current value. |

**Returns:** any or null. The type follows the option's data type: string, number or date.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Behaviour

- A missing option returns `null`. The official docs say `undefined`. Test with `== null`, which covers both.
- An empty option may return an empty string, so test for that separately if it matters.
- The instance's secret key option always returns `null`.
- With `useCache` set to `true` you can get an outdated value just after a change.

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
| Import/export script | yes | Not listed in the official docs |

Availability is inferred from the server binary. See [contexts](../contexts.md).

> **Trap:** `getOption` works in delivery preview but does not exist when the MTA personalises messages or when the mirror page is built. Read the option earlier, for example in the workflow, and pass the value to the delivery.

## Examples

Read an option with a fallback value (workflow, JSSP, web app):

```js
var folderName = getOption("cusExportFolder");
if (folderName == null || folderName == "")
  folderName = "default";
logInfo("Export folder: " + folderName);
```

Use the cache in a page that is called often:

```js
var isEnabled = getOption("cusFeatureEnabled", true);
if (isEnabled == "1")
  logInfo("Feature is on");
```

## See also

`setOption`, [sqlExec](sqlExec.md)

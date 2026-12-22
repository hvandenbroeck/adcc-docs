---
id: xtk-serverOptions
title: "xtk:serverOptions"
kind: soap
build: "7 (9421)"
summary: "Loads and saves server settings of the deployment wizard, and declares a new instance."
apis: [xtk:serverOptions#LoadOptions, xtk:serverOptions#SaveOptions, xtk:serverOptions#AddInstance]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/serverOptions.xml
  - datakit/xtk/eng/form/addInstance.xml:21
  - datakit/nl/eng/form/serverOptions.xml:2
---

# xtk:serverOptions

Loads and saves server settings of the deployment wizard, and declares a new instance.

The `xtk:serverOptions` schema backs the console's instance configuration wizard. These methods are for administration. For a single option value, use [getOption](getOption.md) and [setOption](setOption.md).

> **Security:** server settings can hold account names and encrypted passwords. Do not log the documents. The schema declares no access restriction for these methods; any other rights check is not confirmed.

### LoadOptions

Returns the values of the settings you select.

```js
xtk.serverOptions.LoadOptions(select)
```

| Parameter | Type | Description |
|---|---|---|
| `select` | XML element | Element that lists the XPaths of the settings to load. The exact format is not confirmed. |

**Returns:** `result` (XML element): Update options document.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### SaveOptions

Saves changed settings.

```js
xtk.serverOptions.SaveOptions(diff)
```

| Parameter | Type | Description |
|---|---|---|
| `diff` | XML element | Element with the values to update. The exact format is not confirmed. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### AddInstance

Declares a new instance on the application server. The console's "Declare a new instance" form calls it. After that, the console must reconnect.

```js
xtk.serverOptions.AddInstance(instanceName, hosts, lang)
```

| Parameter | Type | Description |
|---|---|---|
| `instanceName` | string | Name of the instance to create |
| `hosts` | string | DNS masks, separated by commas, for example `test.example.com*`. |
| `lang` | string | Language code of the instance. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## See also

[getOption](getOption.md), [setOption](setOption.md), [xtk:session](xtk-session.md)

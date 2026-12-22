---
id: setOption
title: "setOption"
kind: function
build: "7 (9421)"
summary: "Writes a platform option (xtk:option), and creates it if it does not exist."
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Import]
not_available_in: [Delivery message]
tested_live: false
sources:
  - official 2017 reference
  - datakit/crm/eng/package/lead.xml:1131
  - datakit/xtk/eng/jssp/workflowHeatmap.jssp:39
  - nlserver JS_setOption, CXtkInstance::SetOptionValue
---

# setOption

Writes a platform option (xtk:option), and creates it if it does not exist.

```js
setOption(name, value[, description])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Internal name of the option. |
| `value` | any | yes |  | The new value. |
| `description` | string | no |  | Optional description of the option. The official docs do not list this argument; test before you rely on it. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Behaviour

According to the server binary:

- If the option does not exist, it is created. Its data type comes from the value you pass.
- If it exists, it keeps its data type. The value is converted to that type.
- Without `description`, the description of an existing option is not changed.
- The write has its own database transaction. Do not expect a rollback of your script's transaction to undo it.
- A failed write throws an exception.

> **Trap:** A value that cannot be converted to the option's type does not raise a conversion error. For example, writing text to a number option does not keep the text. Check the type before you write.

Some server options can only be changed by an administrator, for example the security options (`XtkSecurity_...`) and the cleanup delays (`NmsCleanup_...`). For other operators the call throws an exception.

Read the value back with [getOption](getOption.md). If you read with its cache, you can get the old value for a short time.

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

## Examples

Remember when the last run finished (workflow):

```js
setOption("cusLastExportDate", getCurrentDate(), "End of the last export");
```

Keep a counter:

```js
var count = getOption("cusExportCount", false);
if (count == null)
  count = 0;
setOption("cusExportCount", Number(count) + 1);
```

The counter is not safe if two scripts run at the same time.

## See also

[getOption](getOption.md)

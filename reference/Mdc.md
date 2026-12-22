---
id: Mdc
title: "Mdc class"
kind: class
build: "7 (9421)"
summary: "Sets and reads named values of the server's logging context."
apis: [Mdc.dispose, Mdc.put, Mdc.get]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - nlserver MdcMethods
  - nlserver JS_CScopedMDC_put
---

# Mdc class

Sets and reads named values of the server's logging context.

```js
new Mdc()
```

MDC means "mapped diagnostic context": named values that the logger keeps with the current work. The class is undocumented and no use was found in Adobe's scripts. The constructor is inferred from the class registration in the binary. Test before you rely on it.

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
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Methods

### put

```js
mdc.put(key, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `key` | string | yes |  | Name of the value. |
| `value` | string | yes |  | Value, as a string. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

The value belongs to this object. The native class name (`CScopedMDC`) suggests that it is removed when the object is disposed.

### get

```js
mdc.get(key)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `key` | string | yes |  | Name of the value. |

**Returns:** string. The value for the key.  
**Evidence:** **undocumented**, server binary

It reads the current logging context, not only the values set by this object. The result for a missing key was not confirmed.

### dispose

```js
mdc.dispose()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Frees the object.

## Examples

```js
var mdc = new Mdc();
try {
  mdc.put("cusBatchId", "42");
  logInfo("Batch " + mdc.get("cusBatchId"));
}
finally {
  mdc.dispose();
}
```

## See also

[logInfo](logInfo.md)

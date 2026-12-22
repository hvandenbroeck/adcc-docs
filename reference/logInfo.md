---
id: logInfo
title: "logInfo"
kind: function
build: "7 (9421)"
summary: "Writes an information message to the log. logWarning, logError and logVerbose take the same arguments."
apis: [logInfo, logWarning, logError, logVerbose, alert]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/acsProvisioning.xml:269
  - datakit/nms/eng/jssp/gdpr.jssp:32
  - nlserver LogMessage
---

# logInfo

Writes an information message to the log. logWarning, logError and logVerbose take the same arguments.

```js
logInfo(message[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | The text to log. It may contain `%1`, `%2` and so on. |
| `value` | any, repeatable | no |  | Values that replace `%1`, `%2` and so on. Not in the official docs. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Behaviour

- In a workflow the message appears in the workflow log. Elsewhere it goes to the log of the process that runs the script.
- If you pass extra values and the message has no `%`, the values are added at the end.
- Very long messages are cut off.
- Calling it without arguments throws an exception.
- Do not log passwords, tokens or personal data.

## The other levels

### logWarning

```js
logWarning(message[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | The text to log. It may contain `%1`, `%2` and so on. |
| `value` | any, repeatable | no |  | Values that replace `%1`, `%2` and so on. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### logError

```js
logError(message[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | The text to log. It may contain `%1`, `%2` and so on. |
| `value` | any, repeatable | no |  | Values that replace `%1`, `%2` and so on. |

**Returns:** nothing. It never returns: it throws after logging.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### logVerbose

```js
logVerbose(message[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | The text to log. It may contain `%1`, `%2` and so on. |
| `value` | any, repeatable | no |  | Values that replace `%1`, `%2` and so on. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### alert

```js
alert(message[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | The text to log. It may contain `%1`, `%2` and so on. |
| `value` | any, repeatable | no |  | Values that replace `%1`, `%2` and so on. |

**Returns:** nothing. According to the server binary it logs like `logError`, and also throws. Undocumented; use `logError` instead.  
**Evidence:** **undocumented**, server binary

### Which one to use

| Function | Use |
|---|---|
| `logVerbose` | detail that is only useful when debugging |
| `logInfo` | normal progress |
| `logWarning` | a problem the script can handle |
| `logError` | a failure: writes the message **and throws an exception** |

> **Trap:** `logError` stops the script, unless you catch the exception. Code after it does not run. To report a problem and continue, use `logWarning`. This comes from the server binary; the official docs do not mention it.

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
| Delivery message (MTA, mirror page) | yes |  |
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Examples

```js
logInfo("Import started");
```

With values:

```js
logInfo("Imported %1 of %2 records", 480, 500);
```

This writes `Imported 480 of 500 records`.

Stop with a clear message when something is missing:

```js
var folder = getOption("cusImportFolder");
if (!folder)
  logError("Option cusImportFolder is not set");

// only runs when the option is set
logInfo("Import folder: " + folder);
```

---
id: progress-functions
title: "Job progress functions"
kind: function
build: "7 (9421)"
summary: "Report the progress of the current job and record named result values."
apis: [setMaxProgress, setProgress, startProgressTransaction, endProgressTransaction, clearProgressTransactions, logProperty]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - datakit/crm/eng/js/common.js:656
  - datakit/nms/eng/js/interaction.js:7370
  - datakit/crm/eng/js/structureAndCleansing.js:1672
  - nlserver JS_JSTDocument_setProgress
---

# Job progress functions

Report the progress of the current job and record named result values.

These functions are undocumented. Adobe's code uses most of them in imports, package installation and similar long jobs. Test before you rely on them.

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

## Progress bar

### setMaxProgress

```js
setMaxProgress(max)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `max` | number | yes |  | Total number of steps of the progress bar. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Call it once before the loop, then call `setProgress`.

### setProgress

```js
setProgress(step)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `step` | number | yes |  | Step reached, on the scale set by `setMaxProgress`. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's code also passes percentages and fractions.

## Nested progress

### startProgressTransaction

```js
startProgressTransaction(weight)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `weight` | number | yes |  | Number of steps of the current progress bar that the next operation counts for. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Use it before a call that reports its own progress, such as a package install. Adobe's code passes `0` to stop the called operation from moving the bar. Always pair it with `endProgressTransaction`.

### endProgressTransaction

```js
endProgressTransaction()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Closes the scope opened by the last `startProgressTransaction`.

### clearProgressTransactions

```js
clearProgressTransactions()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

According to its name, removes all open progress scopes. No use was found in Adobe's code.

## Result values

### logProperty

```js
logProperty(xpath, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xpath` | string | yes |  | Name of the value, written as an attribute path such as `"@rejectCount"`. |
| `value` | string | yes |  | The value, converted to a string. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Records a named value for the running job. Adobe's import wizard reads such values back after the job. Outside a job whose caller reads them, it is probably of little use.

## Examples

```js
var names = ["a", "b", "c"];
setMaxProgress(names.length);
for (var i = 0; i < names.length; i++) {
  logInfo("Processing " + names[i]);
  setProgress(i + 1);
}
logProperty("@lineCount", String(names.length));
```

## See also

[logInfo](logInfo.md)

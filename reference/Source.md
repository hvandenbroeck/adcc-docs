---
id: Source
title: "source object (import and export calculated fields)"
kind: class
build: "7 (9421)"
summary: "Rejects the current line or writes a warning from the script of a calculated field in an import or export."
apis: [Source.rejectLine, Source.logWarning]
documented: false
available_in: [Import]
not_available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message]
tested_live: false
sources:
  - nlserver JS_SourceRejectLine
  - nlserver JS_SourceWarning
  - nlserver SourceMethods
---

# source object (import and export calculated fields)

Rejects the current line or writes a warning from the script of a calculated field in an import or export.

The `source` object exists only in the scripts of import and export calculated fields. Both methods are undocumented, and no use was found in Adobe's code. Test before you rely on them.

## Where it works

| Context | Available | Note |
|---|---|---|
| Workflow | no |  |
| JSSP | no |  |
| Web app | no |  |
| SOAP method | no |  |
| Content management | no |  |
| Typology rule | no |  |
| Delivery properties | no |  |
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Methods

### rejectLine

```js
source.rejectLine([message])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | no |  | Reason. It is written to the log as an error. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Flags the current line with an error so that it is rejected. The rejection itself is inferred from the method name and the error flag in the server binary.

The call does not stop your script. Use `return` if the rest must not run.

### logWarning

```js
source.logWarning(message)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | Warning text. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Writes a warning to the log. It does not reject the line. Unlike `rejectLine`, the message is required: a call without it throws an exception.

## Example

```js
var email = "";   // the value your script has computed for this line
if (email == "") {
  source.rejectLine("Email address is missing");
} else if (email.indexOf("@example.com") != -1) {
  source.logWarning("Test address: " + email);
}
```

## See also

[logInfo](logInfo.md)

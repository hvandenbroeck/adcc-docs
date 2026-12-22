---
id: postupgrade-functions
title: "Post-upgrade check functions"
kind: function
build: "7 (9421)"
summary: "Functions available only in post-upgrade scripts to report problems found before or during an upgrade."
apis: [scanRecordData, addCheckError, addBlockingCheckError]
documented: false
available_in: [Post-upgrade script]
not_available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - datakit/nl/eng/postupgrade.xml:14
  - datakit/nl/eng/postupgrade.xml:6874
  - datakit/nl/eng/postupgrade.xml:10652
  - nlserver JS_JSTDocument_scanRecordData
---

# Post-upgrade check functions

Functions available only in post-upgrade scripts to report problems found before or during an upgrade.

These functions are undocumented and exist only in post-upgrade scripts. They are of no use in workflows or web pages. Test before you rely on them.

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
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Entries

### scanRecordData

```js
scanRecordData(parseEntities)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `parseEntities` | XML or DOMDocument | yes |  | A `parseEntities` XML document that describes what to search for. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Searches stored records (scripts, templates and other XML data) for text, and logs each match. In the document:

- `entityFilter` on the root limits the search to one schema, such as `nms:extAccount`.
- Each `expression` has a `value` to search for, a `type` (`warning` or `error`) and a message `code`. It may also have `fatalWithoutSQLInjection`.
- Each `filter` has a `schemaId` and a condition in `value` that limits the records. `1=0` skips the schema.

A match of type `warning` is logged as a warning, other types as errors.

### addCheckError

```js
addCheckError(message)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | Error text. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Logs the text as an error and adds one to the error count of the upgrade check.

### addBlockingCheckError

```js
addBlockingCheckError(message)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | Error text. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Like `addCheckError`, but counts it as blocking. Adobe's script uses it for problems that you must fix before the upgrade continues. It does not throw, so the script keeps running.

## Examples

```js
var timeZone = getOption("WdbcTimeZone");
if (timeZone == null || timeZone == "")
  addBlockingCheckError("The WdbcTimeZone option is missing.");
```

## See also

[getOption](getOption.md)

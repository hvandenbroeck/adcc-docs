---
id: uuid-functions
title: "UUID functions"
kind: function
build: "7 (9421)"
summary: "Generate a new universally unique identifier, or convert a numeric ID to the UUID form that a schema expects."
apis: [getUUID,  .convertToUuidIfNeeded]
available_in: see each entry
tested_live: false
sources:
  - official 2017 reference
  - datakit/crm/eng/js/structureAndCleansing.js:1629
  - datakit/xtk/eng/js/webApp.js:456
  - nlserver JS_JSTDocument_getUUID
  - nlserver JS_JSTDocument_convertToUuidIfNeeded
---

# UUID functions

Generate a new universally unique identifier, or convert a numeric ID to the UUID form that a schema expects.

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

## Functions

### getUUID
```js
getUUID()
```

**Returns:** string. A string such as `550E8400-E29B-41D4-A716-446655440000`.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Returns a new UUID on each call. Do not depend on the letter case: compare UUIDs without case.

### convertToUuidIfNeeded
```js
convertToUuidIfNeeded(entityId, schemaName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `entityId` | string | yes |  | The ID of a record, as text. |
| `schemaName` | string | yes |  | The schema of the record, for example `nms:recipient`. |

**Returns:** string. The ID, converted or unchanged.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

If the schema uses UUID keys and the ID is not yet a UUID, the numeric ID becomes `00000000-0000-0000-0000-0000` followed by the number as eight hexadecimal digits. Otherwise you get the ID back unchanged. An unknown schema raises an error.

Adobe's web apps use it so that old links with numeric IDs still work after a move to Full FDA (Federated Data Access). Undocumented: test before you rely on it.

`convertToUuidIfNeeded` also exists where `getUUID` does not, for example in messages.

## Examples

Make a unique file name:

```js
var fileName = "rejects_" + getUUID() + ".csv";
logInfo(fileName);
```

Accept an old or new ID in a web app or workflow:

```js
var id = convertToUuidIfNeeded("12345", "nms:recipient");
logInfo(id);
```

## See also

[ID and date functions](id-and-date-functions.md)

---
id: executeQuery
title: "executeQuery"
kind: function
build: "7 (9421)"
summary: "Runs a query and calls a function for every record. Undocumented by Adobe."
apis: [executeQuery, executeQueryEx]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - nlserver JS_JSTDocument_executeQuery
  - nlserver ExecuteQueryIterator::VExport
---

# executeQuery

Runs a query and calls a function for every record. Undocumented by Adobe.

```js
executeQuery(queryDef, callback[, context])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `queryDef` | XML or DOMDocument | yes |  | The query, in the same format as for [xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md). |
| `callback` | any | yes |  | Function called for each record. |
| `context` | any | no | `undefined` | Any value. If given, it is passed to the callback as second argument. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

> **Undocumented:** no call to this function was found in Adobe's shipped code. Everything here comes from the server binary. It can change between builds, so test it before you rely on it.

## Behaviour

- The callback gets the record as an E4X XML element, then `context` if you passed one.
- The return value of the callback is not used.
- If the callback throws, the query stops and `executeQuery` throws an exception.

It looks designed for large results, because records arrive one by one. For normal queries, prefer the documented `ExecuteQuery`.

### executeQueryEx

```js
executeQueryEx(queryDef, callback[, context])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `queryDef` | XML or DOMDocument | yes |  | As for `executeQuery`. |
| `callback` | any | yes |  | Function called for each record. The record is a DOMElement, so read it with `getAttribute`. |
| `context` | any | no | `undefined` | As for `executeQuery`. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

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

## Example

```js
var query =
  <queryDef schema="nms:recipient" operation="select" lineCount="1000">
    <select>
      <node expr="@id"/>
      <node expr="@email"/>
    </select>
  </queryDef>;

var totals = { withEmail: 0 };

executeQuery(query, function (record, ctx) {
  if (record.@email != "")
    ctx.withEmail++;
}, totals);

logInfo("Recipients with an email address: " + totals.withEmail);
```

## See also

[xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md)

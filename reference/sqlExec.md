---
id: sqlExec
title: "sqlExec"
kind: function
build: "7 (9421)"
summary: "Runs an SQL statement that changes data, with optional bound values."
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Import]
not_available_in: [Delivery message]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nl/eng/postupgrade.xml:566
  - datakit/nl/eng/postupgrade.xml:3154
  - datakit/nms/eng/package/campaign.xml:820
  - nlserver JS_sqlExec
---

# sqlExec

Runs an SQL statement that changes data, with optional bound values.

```js
sqlExec(query[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | The SQL statement, with typed placeholders for the values. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** number. The number of rows affected.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Placeholders

| Placeholder | Type | Placeholder | Type |
|---|---|---|---|
| `$(sz)` | string | `$(d)` | double |
| `$(m)` | memo (long text) | `$(f)` | float |
| `$(l)` | integer | `$(ts)` | date and time |
| `$(s)` | short integer | `$(dt)` | date |
| `$(b)` | byte | `$(tm)` | time |
| `$(dur)` | duration in milliseconds | | |

These are filled in by the server and take no value. The official docs limit them to updates:

| Placeholder | Meaning |
|---|---|
| `$(id)` | a new identifier |
| `$(id:SequenceName)` | a new identifier from the given sequence |
| `$(curdate)` | the current date and time |

## Behaviour

- The operator needs the SQL right or must be an administrator. Otherwise the call throws an exception.
- An SQL error also throws an exception.
- Bind values instead of joining them into the SQL text. That prevents SQL injection and quoting errors. Much of Adobe's own code, and the example in the official docs, joins strings; do not copy that.
- To use another database, call `sqlExecOnDataSource(query, dataSource, ...values)`. The data source is the **second** argument.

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

Update with bound values and check the row count (workflow):

```js
var count = sqlExec(
  "UPDATE NmsRecipient SET sCompany = $(sz) WHERE iRecipientId = $(l)",
  "Adobe", 12345);

if (count == 0)
  logWarning("Recipient not found");
```

Handle an error without stopping the workflow:

```js
try {
  sqlExec("DELETE FROM CusImportLog WHERE tsLog < $(ts)", new Date(2024, 0, 1));
} catch (e) {
  logWarning("Cleanup failed: " + e);
}
```

## See also

`sqlSelect`, `sqlGetString`, `sqlGetInt`, `sqlExecOnDataSource`. To read or write through schemas instead of SQL, use [xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md) and [schema entities](schema-entities.md).

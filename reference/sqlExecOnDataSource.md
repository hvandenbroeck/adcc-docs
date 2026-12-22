---
id: sqlExecOnDataSource
title: "sqlExecOnDataSource"
kind: function
build: "7 (9421)"
summary: "Runs an SQL statement that changes data on a chosen data source, with optional bound values."
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Import]
not_available_in: [Delivery message]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/core.xml:4944
  - datakit/nms/eng/js/interaction.js:8921
  - nlserver JS_sqlExecOnDataSource, InternalSqlExec
---

# sqlExecOnDataSource

Runs an SQL statement that changes data on a chosen data source, with optional bound values.

This is [sqlExec](sqlExec.md) with a data source. Placeholders, rights and errors are the same.

```js
sqlExecOnDataSource(query, dataSource[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | The SQL statement, with typed placeholders for the values. |
| `dataSource` | string | yes |  | The database to use. See the table below. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** number. The number of rows affected.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

> **Trap:** The data source is the **second** argument. If you put a value there, it is read as a data source name.

## Data source values

| Value | Database |
|---|---|
| `""` or `"default"` | the platform database |
| `"nms:extAccount:InternalName"` | the database of an external account (FDA). Adobe's code also passes the numeric ID of the account after the prefix |
| a name such as `"cusReporting"` | a `dataSource` declared in the instance configuration file (`config-<instance>.xml`) |

The same values work for the `OnDataSource` variants of the [sqlGet functions](sqlGet-functions.md), for [sqlSelect](sqlSelect.md) and for the [SQL table functions](sql-table-functions.md).

The SQL text runs on that database, so write it in its SQL dialect.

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

Delete old rows on an external account (workflow):

```js
var limit = new Date(2024, 0, 1);
var count = sqlExecOnDataSource(
  "DELETE FROM cusOrder WHERE tsCreated < $(ts)",
  "nms:extAccount:cusWarehouse", limit);
logInfo("Deleted rows: " + count);
```

## See also

[sqlExec](sqlExec.md), [sqlSelect](sqlSelect.md), [sqlGet functions](sqlGet-functions.md)

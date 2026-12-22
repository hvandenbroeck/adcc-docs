---
id: sqlGet-functions
title: "SQL functions that return one value"
kind: function
build: "7 (9421)"
summary: "The sqlGet functions run an SQL query and return one value as a string, number or date, from the platform database or another data source."
apis: [sqlGetString, sqlGetStringOnDataSource, sqlGetMemo, sqlGetMemoOnDataSource, sqlGetInt, sqlGetIntOnDataSource, sqlGetDouble, sqlGetDoubleOnDataSource, sqlGetDate, sqlGetDateOnDataSource]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Import]
not_available_in: [Delivery message]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/simulation.js:9
  - datakit/nl/eng/postupgrade.xml:65
  - datakit/xxl/eng/js/fullfda.js:243
  - datakit/nms/eng/js/cleanup.js:192
  - nlserver InternalSqlGetString, InternalSqlGetInt, InternalSqlGetDouble, InternalSqlGetMemo, InternalSqlGetDate, WdbcStmt::Get
---

# SQL functions that return one value

The sqlGet functions run an SQL query and return one value as a string, number or date, from the platform database or another data source.

Use these functions when you need exactly one value. For several rows or columns, use [sqlSelect](sqlSelect.md).

All of them work the same way:

- The result is the first column of the first row. Extra rows and columns are not returned.
- The operator needs the SQL right. Otherwise the call throws an exception. An SQL error also throws.
- Pass values with placeholders such as `$(sz)` (string), `$(l)` (integer) or `$(ts)` (date and time). The full list is on [sqlExec](sqlExec.md). Do not join values into the SQL text.

According to the server binary, **no row and SQL `NULL` do not raise an error**. You get a default value:

| Functions | No row or `NULL` |
|---|---|
| `sqlGetString`, `sqlGetMemo` | empty string `""` |
| `sqlGetInt`, `sqlGetDouble` | `0` |
| `sqlGetDate` | `null` |

The `OnDataSource` variants follow the same rules.

> **Trap:** `0` or `""` can mean "not found" or a real value. If the difference matters, run a `SELECT COUNT(*)` first.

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

The other functions of this page are available in the same places.

## Platform database

### sqlGetString

Returns a text value.

```js
sqlGetString(query[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** string. An empty string if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### sqlGetMemo

Returns a long text (memo) value, such as an XML data column.

```js
sqlGetMemo(query[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** string. An empty string if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### sqlGetInt

Returns a 32-bit integer.

```js
sqlGetInt(query[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** number. `0` if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### sqlGetDouble

Returns a decimal number. Adobe's code also uses it for counts, sums and identifiers.

```js
sqlGetDouble(query[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** number. `0` if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### sqlGetDate

Returns a date and time. In the query, `$(curdate)` stands for the current date and needs no value.

```js
sqlGetDate(query[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** Date. `null` if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Other data sources

The data source is always the **second** argument, before the bound values. To use an external account (FDA), write `"nms:extAccount:"` followed by its internal name.

### sqlGetStringOnDataSource

Like `sqlGetString`, on another data source.

```js
sqlGetStringOnDataSource(query, dataSource[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `dataSource` | string | yes |  | The database to query. See the data source values on [sqlExecOnDataSource](sqlExecOnDataSource.md). |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** string. An empty string if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### sqlGetMemoOnDataSource

Like `sqlGetMemo`, on another data source.

```js
sqlGetMemoOnDataSource(query, dataSource[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `dataSource` | string | yes |  | The database to query. See the data source values on [sqlExecOnDataSource](sqlExecOnDataSource.md). |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** string. An empty string if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, server binary

### sqlGetIntOnDataSource

Like `sqlGetInt`, on another data source.

```js
sqlGetIntOnDataSource(query, dataSource[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `dataSource` | string | yes |  | The database to query. See the data source values on [sqlExecOnDataSource](sqlExecOnDataSource.md). |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** number. `0` if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### sqlGetDoubleOnDataSource

Like `sqlGetDouble`, on another data source.

```js
sqlGetDoubleOnDataSource(query, dataSource[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `dataSource` | string | yes |  | The database to query. See the data source values on [sqlExecOnDataSource](sqlExecOnDataSource.md). |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** number. `0` if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### sqlGetDateOnDataSource

Like `sqlGetDate`, on another data source.

```js
sqlGetDateOnDataSource(query, dataSource[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `query` | string | yes |  | SQL query that returns one value, with typed placeholders. |
| `dataSource` | string | yes |  | The database to query. See the data source values on [sqlExecOnDataSource](sqlExecOnDataSource.md). |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** Date. `null` if there is no row or the value is `NULL`.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, server binary

## Examples

Count with a bound value (workflow):

```js
var count = sqlGetInt(
  "SELECT COUNT(*) FROM NmsRecipient WHERE sEmail = $(sz)",
  "jane@example.com");
logInfo("Matches: " + count);
```

Handle an empty result of a date query:

```js
var lastImport = sqlGetDate(
  "SELECT MAX(tsLog) FROM CusImportLog WHERE iStatus = $(l)", 1);

if (lastImport == null)
  logInfo("No import yet");
```

Query an external account:

```js
var rows = sqlGetIntOnDataSource(
  "SELECT COUNT(*) FROM cusOrder WHERE iStatus = $(l)",
  "nms:extAccount:cusWarehouse", 2);
logInfo("Orders: " + rows);
```

## See also

[sqlSelect](sqlSelect.md), [sqlExec](sqlExec.md), [sqlExecOnDataSource](sqlExecOnDataSource.md)

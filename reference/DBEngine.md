---
id: DBEngine
title: "DBEngine (database connection)"
kind: class
build: "7 (9421)"
summary: "A database connection that runs SQL statements, queries and transactions, and tells which database engine it uses."
apis: [DBEngine.dispose, DBEngine.begin, DBEngine.commit, DBEngine.rollback, DBEngine.batchDelete, DBEngine.execute, DBEngine.executeWithOneStringParam, DBEngine.query, DBEngine.queryWithTypes, DBEngine.analyzeTable, DBEngine.dropTable, DBEngine.dropTableIfExists, DBEngine.startBulkLoad, DBEngine.bulkLoadRowCrm, DBEngine.endBulkLoad, DBEngine.exec, DBEngine.isOracle, DBEngine.isMSSQL, DBEngine.isAzureSA, DBEngine.isPostgreSQL, DBEngine.isSybase, DBEngine.isSybaseIQ, DBEngine.isRedShift, DBEngine.isBroken, DBEngine.isTeradata, DBEngine.isAsterData, DBEngine.isNetezza, DBEngine.isDB2, DBEngine.isMySQL, DBEngine.isSAPHANA, DBEngine.isSnowflake, DBEngine.isFDA, DBEngine.isHive, DBEngine.isVertica, DBEngine.isBigQuery, DBEngine.useNChar, DBEngine.useUnicodeData, DBEngine.serverVersion]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/emailError.js:299
  - datakit/nms/eng/js/delivery.js:866
  - datakit/crm/eng/js/connectorDataMgt.js:2946
  - nlserver JS_WdbcEnginePeer_execute, ReadParameters, JSDBEngineGetProperty
---

# DBEngine (database connection)

A database connection that runs SQL statements, queries and transactions, and tells which database engine it uses.

You get a connection with `application.getConnection(dataSource)`, see [Application](Application.md). Workflow scripts in Adobe's code also use `instance.engine`. For one statement, [sqlExec](sqlExec.md) is simpler. Use a connection for transactions, row-by-row reading or engine checks.

Rules for all methods, according to the server binary:

- A failed statement throws an exception.
- After `dispose()`, any method or property throws.
- The methods do not check the SQL right again. `getConnection` needs it.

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

The official docs say that `query` and `queryWithTypes` are not available in web apps. The server binary does not show this limit.

## Statements

Bound values use the same placeholders as [sqlExec](sqlExec.md), such as `$(sz)`, `$(l)` and `$(ts)`. Always bind values. Do not join them into the SQL text.

### execute

Runs a statement that changes data or structure.

```js
connection.execute(command[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `command` | string | yes |  | SQL statement. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** number. The number of rows affected, or `0` if that does not apply.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

According to the server binary, a statement with no values is sent as written, without placeholder processing. Do not use `$(curdate)` or `$(id)` in such a call.

### exec

Old name of `execute`. It is the same function.

```js
connection.exec(command[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `command` | string | yes |  | SQL statement. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** number. The number of rows affected, or `0` if that does not apply.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### executeWithOneStringParam

Runs a statement with exactly one string value. Undocumented, and no use was found in Adobe's code. Test before you rely on it.

```js
connection.executeWithOneStringParam(command, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `command` | string | yes |  | SQL statement with one `$(sz)` placeholder. |
| `value` | string | yes |  | The string. |

**Returns:** number. The number of rows affected. It is capped at 4294967295.  
**Evidence:** **undocumented**, server binary

### query

Runs a `SELECT`. Loop over the result with `for each`. Each row is an array: read columns by position, `row[0]`, `row[1]`.

```js
connection.query(command[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `command` | string | yes |  | SQL query. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** null or DBStatement. An object to loop over.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

On some database engines `query` is not supported and throws. Use `queryWithTypes` there.

### queryWithTypes

Like `query`, but you state the type of each column. The official docs mention date columns on Oracle as a case where this is needed.

```js
connection.queryWithTypes(command, types[, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `command` | string | yes |  | SQL query. |
| `types` | array | yes |  | Array with one type name per column, such as `["long", "string", "datetime"]`. |
| `value` | any, repeatable | no |  | One value per placeholder, in the same order. |

**Returns:** null or DBStatement. An object to loop over.  
**Evidence:** official documentation, server binary

## Transactions

Call `begin`, run your statements on the same connection, then `commit` or `rollback`. Do not expect `sqlExec` or other global functions to join this transaction.

### begin

Starts a transaction.

```js
connection.begin()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### commit

Saves the changes of the transaction.

```js
connection.commit()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### rollback

Cancels the changes of the transaction.

```js
connection.rollback()
```

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### dispose

Frees the connection and its open results. Call it in a `finally` block. The official docs say that a connection from `getConnection` is also freed when the script ends.

```js
connection.dispose()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Tables

`analyzeTable`, `dropTable` and `dropTableIfExists` are undocumented. Test before you rely on them.

### batchDelete

Deletes rows in blocks, which is better than one large `DELETE` on a big table.

```js
connection.batchDelete(table, pk[, where])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `table` | string | yes |  | SQL table name. |
| `pk` | string | yes |  | Primary key column. |
| `where` | string | no |  | SQL condition. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

> **Trap:** Without `where`, all rows of the table are deleted. `table`, `pk` and `where` are SQL text: never build them from user input.

### analyzeTable

Updates the database statistics of a table. Adobe calls it after it fills a work table.

```js
connection.analyzeTable(table)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `table` | string | yes |  | SQL table name. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### dropTable

Drops a table. According to the server binary, it does the same as `dropTableIfExists`: a missing table is not an error.

```js
connection.dropTable(table)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `table` | string | yes |  | SQL table name. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### dropTableIfExists

Drops a table if it exists.

```js
connection.dropTableIfExists(table)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `table` | string | yes |  | SQL table name. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Bulk load

These three methods are undocumented. Adobe uses them in one place, the CRM connector, on Snowflake, to write export results to a temporary table. Test before you rely on them.

### startBulkLoad

Starts a bulk load into the table of a registered schema. Set the table name and build the table first, see [SQL table functions](sql-table-functions.md).

```js
connection.startBulkLoad(schemaName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaName` | string | yes |  | Schema name such as `temp:cusExport`, not a table name. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### bulkLoadRowCrm

Adds the result of one CRM export row to the bulk load. It is made for the CRM connector, not for general data.

```js
connection.bulkLoadRowCrm(item[, status][, remoteId])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `item` | XML or DOMDocument | yes |  | XML element of the exported record. |
| `status` | number | no |  | Status number. Adobe's code uses `1` for inserted and `2` for updated. |
| `remoteId` | string | no |  | Identifier in the CRM. Default: empty. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### endBulkLoad

Ends the bulk load and writes the rows.

```js
connection.endBulkLoad()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Database engine properties

All are read-only. The `is...` properties are `true` when the connection uses that engine.

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `isOracle` | boolean | read-only | official, used by Adobe | Oracle. |
| `isMSSQL` | boolean | read-only | official, used by Adobe | Microsoft SQL Server, also Azure Synapse. |
| `isAzureSA` | boolean | read-only | **undocumented** | Azure Synapse Analytics. `isMSSQL` is also `true`. |
| `isPostgreSQL` | boolean | read-only | official, used by Adobe | PostgreSQL. |
| `isSybase` | boolean | read-only | official | Sybase. |
| `isSybaseIQ` | boolean | read-only | official | Sybase IQ. |
| `isRedShift` | boolean | read-only | **undocumented** | Amazon Redshift. |
| `isTeradata` | boolean | read-only | **undocumented** | Teradata. |
| `isAsterData` | boolean | read-only | **undocumented** | Aster Data. |
| `isNetezza` | boolean | read-only | **undocumented** | Netezza. |
| `isDB2` | boolean | read-only | official, used by Adobe | IBM DB2. |
| `isMySQL` | boolean | read-only | official, used by Adobe | MySQL. |
| `isSAPHANA` | boolean | read-only | **undocumented** | SAP HANA. |
| `isSnowflake` | boolean | read-only | **undocumented**, used by Adobe | Snowflake. |
| `isHive` | boolean | read-only | **undocumented** | Hive through a generic ODBC connection. |
| `isVertica` | boolean | read-only | **undocumented** | Vertica. |
| `isBigQuery` | boolean | read-only | **undocumented** | Google BigQuery. |
| `isFDA` | boolean | read-only | **undocumented** | `true` if the connection was opened on an external account (`nms:extAccount:...`). |
| `isBroken` | boolean | read-only | official | `true` if the connection is no longer usable. |
| `useNChar` | boolean | read-only | official, used by Adobe | `true` if the database uses national character column types (`NCHAR`, `NVARCHAR`). |
| `useUnicodeData` | boolean | read-only | official | `true` if the database holds Unicode data. |
| `serverVersion` | string | read-only | **undocumented** | Version text of the database server. |

## Examples

Replace rows in one transaction:

```js
var cnx = application.getConnection();
try {
  cnx.begin();
  try {
    cnx.execute("DELETE FROM CusOwner WHERE sGroup = $(sz)", "vip");
    cnx.execute("INSERT INTO CusOwner (sGroup, sOwner) VALUES ($(sz), $(sz))",
      "vip", "jane@example.com");
    cnx.commit();
  } catch (e) {
    cnx.rollback();
    logError("Update failed: " + e);
  }
} finally {
  cnx.dispose();
}
```

Read rows:

```js
var cnx = application.getConnection();
try {
  var rows = cnx.query(
    "SELECT iRecipientId, sEmail FROM NmsRecipient WHERE sLastName = $(sz)", "Doe");
  for each (var row in rows)
    logInfo(row[0] + " " + row[1]);
} finally {
  cnx.dispose();
}
```

Choose SQL by engine:

```js
var cnx = application.getConnection();
var sql = cnx.isPostgreSQL ? "SELECT NOW()" : "SELECT CURRENT_TIMESTAMP";
cnx.dispose();
```

## See also

[sqlExec](sqlExec.md), [sqlSelect](sqlSelect.md), [Application](Application.md)

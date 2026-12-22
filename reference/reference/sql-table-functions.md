---
id: sql-table-functions
title: "SQL table and temporary schema functions"
kind: function
build: "7 (9421)"
summary: "Functions that create, empty and drop SQL tables and indexes, run SQL scripts, and create the table of a registered schema."
apis: [sqlCreateIndex, sqlDropTable, sqlDropTableIfExists, sqlTruncateTable, sqlExecScript, buildSqlTable, buildColumnList, setSchemaSqlTable, setSchemaDataSourceType]
available_in: see each entry
tested_live: false
sources:
  - datakit/nms/eng/js/interaction.js:2268
  - datakit/crm/eng/js/connectorDataMgt.js:739
  - datakit/crm/eng/js/scoringAndDistribution.js:894
  - datakit/crm/eng/js/reportingAggregates.js:37
  - datakit/nms/eng/package/aamIntegration.xml:396
  - nlserver JS_sqlCreateIndex, JS_sqlDropTable, JS_sqlExecScript, JS_JSTDocument_buildSqlTable, WdbcEngine::VGenCreateIndexQuery
---

# SQL table and temporary schema functions

Functions that create, empty and drop SQL tables and indexes, run SQL scripts, and create the table of a registered schema.

None of these functions is in the official docs. Adobe's code uses them mostly for work tables. Test before you rely on them.

> **Trap:** Dropping or emptying a table cannot be undone from the script. Check the table name, above all if it comes from a variable.

For the values of `dataSource`, see [sqlExecOnDataSource](sqlExecOnDataSource.md). An empty value means the current database.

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
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

This table is for the `sql...` functions. The four schema functions are not available in the same places: see the "Available in" line of each.

## Tables, indexes and scripts

The `sql...` functions need the SQL right. A missing right or an SQL error throws an exception.

### sqlCreateIndex

Creates an index.

```js
sqlCreateIndex(indexName, tableName, columns, tableSpace[, unique][, dataSource])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `indexName` | string | yes |  | Name of the new index. |
| `tableName` | string | yes |  | Table to index. |
| `columns` | string | yes |  | Column list, separated by commas. |
| `tableSpace` | string | yes |  | Tablespace of the index, or `""` for none. Adobe's code reads it from the option `WdbcOptions_TableSpaceIndex`. |
| `unique` | boolean | no | `false` | `true` creates a unique index. Default: `false`. |
| `dataSource` | string | no |  | Database to use. |

**Returns:** nothing.  
**Available in:** every context except message sending  
**Needs right:** SQL (or admin)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### sqlDropTable

Drops a table. If the table may be missing, use `sqlDropTableIfExists`.

```js
sqlDropTable(tableName[, dataSource])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tableName` | string | yes |  | Table to drop. |
| `dataSource` | string | no |  | Database to use. |

**Returns:** nothing.  
**Available in:** every context except message sending  
**Needs right:** SQL (or admin)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### sqlDropTableIfExists

Drops a table and does not fail if it is missing.

```js
sqlDropTableIfExists(tableName[, dataSource])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tableName` | string | yes |  | Table to drop. |
| `dataSource` | string | no |  | Database to use. |

**Returns:** nothing.  
**Available in:** every context except message sending  
**Needs right:** SQL (or admin)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### sqlTruncateTable

Removes all rows and keeps the table.

```js
sqlTruncateTable(tableName[, dataSource])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tableName` | string | yes |  | Table to empty. |
| `dataSource` | string | no |  | Database to use. |

**Returns:** nothing.  
**Available in:** every context except message sending  
**Needs right:** SQL (or admin)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### sqlExecScript

Runs a script that can hold several statements, separated by `;`. It takes no bound values and returns no row count. For one statement with values, use [sqlExec](sqlExec.md).

```js
sqlExecScript(script[, dataSource])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `script` | string | yes |  | SQL text. |
| `dataSource` | string | no |  | Database to use. |

**Returns:** nothing.  
**Available in:** every context except message sending  
**Needs right:** SQL (or admin)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

> **Trap:** The script is plain SQL text. Never build it from user input.

## Tables of temporary schemas

These functions work on a schema that is already known to the script, usually one that you added with `registerSchema` (see [schema registration](schema-registration-functions.md)). The usual order is: register the schema, set the data source if it is external, set the table name, build the table. An unknown schema throws an exception. The server binary shows no SQL right check in these four functions themselves.

### setSchemaDataSourceType

Sets the data source of a registered schema, so that its table is built in that database.

```js
setSchemaDataSourceType(schemaId, dataSource)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema name, such as `temp:cusWork`. |
| `dataSource` | string | yes |  | Data source. Adobe's code calls the function only when this value is not empty. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### setSchemaSqlTable

Sets the SQL table name of a registered schema.

```js
setSchemaSqlTable(schemaId, tableName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema name. |
| `tableName` | string | yes |  | SQL table name. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### buildSqlTable

Creates the SQL table of the schema, in the schema's data source.

```js
buildSqlTable(schemaId)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema name. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

> **Trap:** A comment in Adobe's code says that it recreates a table that already exists. Expect to lose the data of that table.

### buildColumnList

Returns the SQL column names that match the columns of a query `select`. Use it in `INSERT INTO ... SELECT`, so that both sides have the same column order.

```js
buildColumnList(schemaId, select)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema of the target table. |
| `select` | XML or DOMDocument | yes |  | The `select` element of an `xtk:queryDef`. Adobe's code also passes an empty `<select/>`. |

**Returns:** string. Column names separated by commas.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Examples

Create a work table, index it and remove it (workflow):

```js
sqlExecScript("CREATE TABLE cusWork (iId INTEGER, sEmail VARCHAR(128));");
try {
  sqlCreateIndex("cusWork_id", "cusWork", "iId", "", true);
  sqlExec("INSERT INTO cusWork (iId, sEmail) VALUES ($(l), $(sz))",
    1, "jane@example.com");
} finally {
  sqlDropTableIfExists("cusWork");
}
```

Empty a staging table on an external account:

```js
sqlTruncateTable("cusStaging", "nms:extAccount:cusWarehouse");
```

## See also

[sqlExec](sqlExec.md), [sqlSelect](sqlSelect.md), [sqlExecOnDataSource](sqlExecOnDataSource.md)

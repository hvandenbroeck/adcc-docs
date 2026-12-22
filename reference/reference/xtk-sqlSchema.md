---
id: xtk-sqlSchema
title: "xtk:sqlSchema"
kind: soap
build: "7 (9421)"
summary: "Reads the physical database structure and builds or changes schemas to match it."
apis: [xtk:sqlSchema#Generate, xtk:sqlSchema#PatchSrcSchemas, xtk:sqlSchema#UpdateFieldProp, xtk:sqlSchema#UpdateSchema, xtk:sqlSchema#BuildTableList, xtk:sqlSchema#BuildSqlSchema, xtk:sqlSchema#BuildAndInstallSchemas]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/sqlSchema.xml
  - datakit/xtk/eng/js/schema.js:19
  - datakit/nms/eng/js/wkfSurvey.js:236
  - datakit/nms/eng/package/optional/dbdBuilder.xml:20
  - datakit/xtk/eng/form/srcSchemaDiscovery.xml:36
---

# xtk:sqlSchema

Reads the physical database structure and builds or changes schemas to match it.

These methods serve the console wizards for database description, table discovery and schema extension. Methods that change schemas affect the whole instance. Try them on a test instance first.

A data source is `default` for the Campaign database. In Adobe's forms, an external database is `nms:extAccount:` followed by the account name.

## Reading the database

### Generate

Fills the object with a description of the database structure. Read it with `toXML()`.

```js
sqlSchema.Generate()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### BuildTableList

Lists the tables of a data source.

```js
xtk.sqlSchema.BuildTableList(dataSource, tablePattern)
```

| Parameter | Type | Description |
|---|---|---|
| `dataSource` | string | ID of the data source |
| `tablePattern` | string | Table name mask. Adobe's forms use `%` as the wildcard. |

**Returns:** `tableList` (XML document): lists of existing tables.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### BuildSqlSchema

Builds a schema from the physical structure of one table. Adobe's code uses it to check if a column exists: it looks at `table.field` in the result.

```js
xtk.sqlSchema.BuildSqlSchema(dataSource, tableName)
```

| Parameter | Type | Description |
|---|---|---|
| `dataSource` | string | ID of the data source |
| `tableName` | string | SQL name of the table. |

**Returns:** `schema` (XML document): Generated schema.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Changing schemas

### BuildAndInstallSchemas

Creates view schemas for selected tables and installs them as a package named `views-` and the current date. It reads the `table` children of the list. Only those with `selected="true"` are used. A dot in a table name becomes `_` in the schema name. According to the script, a `label` you set on a table is not copied to the schema.

```js
xtk.sqlSchema.BuildAndInstallSchemas(dataSource, namespace, tableList)
```

| Parameter | Type | Description |
|---|---|---|
| `dataSource` | string | ID of the data source |
| `namespace` | string | Namespace of the new schemas, for example `cus`. |
| `tableList` | XML document | Element with `table` children (`name`, `label`, `selected`). |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `xtk:schema.js`  
**Evidence:** official documentation, schema

### PatchSrcSchemas

Changes source schemas so that they match the real database structure. Adobe's "database extension" form calls it on an `sqlSchema` object and gets a package back.

```js
sqlSchema.PatchSrcSchemas()
```

**Returns:** `output` (XML element): Output document.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### UpdateSchema

Updates a schema. Adobe's schema extension wizard sends its `sqlSchema` document. The format is not confirmed.

```js
xtk.sqlSchema.UpdateSchema(content)
```

| Parameter | Type | Description |
|---|---|---|
| `content` | XML element | Content |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### UpdateFieldProp

Updates field properties. Adobe's field properties form sends its whole document. The format is not confirmed.

```js
xtk.sqlSchema.UpdateFieldProp(content)
```

| Parameter | Type | Description |
|---|---|---|
| `content` | XML element | Content |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Examples

Check if a column exists in a table:

```js
var doc = xtk.sqlSchema.BuildSqlSchema("default", "CusStore");
var found = false;
for each (var field in doc.table.field)
  if (String(field.@name).toUpperCase() == "SCODE")
    found = true;
logInfo("Column exists: " + found);
```

Write the database description to the log:

```js
var sql = xtk.sqlSchema.create();
sql.Generate();
logInfo(sql.toXML().toXMLString());
```

## See also

[SQL table functions](sql-table-functions.md), [xtk:builder](xtk-builder.md)

---
id: xtk-queryDef
title: "xtk:queryDef methods"
kind: soap
build: "7 (9421)"
summary: "Methods of a query object besides ExecuteQuery, such as getting the SQL, selecting all fields and building records from templates."
apis: [xtk:queryDef#SelectAll, xtk:queryDef#ExecuteQueryOnDataSource, xtk:queryDef#ExecuteQueryWithSnowflakeFunction, xtk:queryDef#GetInstanceFromModel, xtk:queryDef#CreateInstanceFromModel, xtk:queryDef#BuildQuery, xtk:queryDef#BuildQueryEx, xtk:queryDef#Update, xtk:queryDef#EvaluateExpr, xtk:queryDef#DisplayCondition, xtk:queryDef#GetXmlStruct]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/queryDef.xml
  - datakit/xtk/eng/jssp/adHocReport.jssp:58
  - datakit/nms/eng/package/core.xml:4974
  - datakit/nms/eng/js/interaction.js:5203
  - datakit/nms/eng/js/amcIntegration.js:874
  - datakit/xtk/eng/js/package.js:157
---

# xtk:queryDef methods

Methods of a query object besides ExecuteQuery, such as getting the SQL, selecting all fields and building records from templates.

A `queryDef` describes a query on one schema. To run it and read data, use [ExecuteQuery](xtk-queryDef-ExecuteQuery.md). That page also explains the query XML.

Most methods here are called on a query object made with `xtk.queryDef.create(...)`. `CreateInstanceFromModel`, `Update`, `EvaluateExpr` and `DisplayCondition` are called on `xtk.queryDef` itself.

## Change and inspect a query

### SelectAll
Adds all fields of the schema to the `select` part, before you run the query. Pass `true` when you want to duplicate the record: it also adds the child elements that the record owns.

```js
queryDef.SelectAll(duplicate)
```

| Parameter | Type | Description |
|---|---|---|
| `duplicate` | boolean | Specifies whether we are duplicating, in which case adds all OwnCopy elements. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### BuildQuery
Returns the SQL of the query without running it. Adobe's code puts it into statements such as `INSERT INTO ... SELECT`.

```js
queryDef.BuildQuery()
```

**Returns:** `sql` (string): Output query.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### BuildQueryEx
Returns the SQL and a format string. Pass both to [sqlSelect](sqlSelect.md): the format string is its first argument.

```js
queryDef.BuildQueryEx()
```

**Returns:** an array with `sql` (string): Output query, `format` (string): Format string, compatible with the sqlSelect() JavaScript function.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetXmlStruct
Returns an XML description of the selected nodes and their SQL, plus the `from` and `where` parts. **Undocumented** and no use found: test before you rely on it.

```js
queryDef.GetXmlStruct()
```

**Returns:** an array with `result` (XML document): XML structure of the query, `from` (string): The from tables of the query, with its aliases, `fromAlias` (string): The alias of the query from table, `where` (string): The where clause of the SQL query.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

### DisplayCondition
Turns a `where` element into readable text. Adobe's package code stores it as the label of a filter.

```js
xtk.queryDef.DisplayCondition(schema, where)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Full schema name |
| `where` | XML element | The query filter |

**Returns:** `result` (string): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### EvaluateExpr
Has the database evaluate one expression and returns the result as a string.

```js
xtk.queryDef.EvaluateExpr(expr)
```

| Parameter | Type | Description |
|---|---|---|
| `expr` | string | Expression |

**Returns:** `result` (string): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Other ways to run a query

No use of these two was found in Adobe's shipped code, and Adobe's official reference does not describe them. Test before you rely on them.

### ExecuteQueryOnDataSource
Runs the query with a data source that you name.

```js
queryDef.ExecuteQueryOnDataSource(schema, element, dataSource)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Instance schema |
| `element` | string | Instance element |
| `dataSource` | string | Data Source |

**Returns:** `output` (XML document): Output XML document.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

### ExecuteQueryWithSnowflakeFunction
Runs the query with a Snowflake function. The expected value of `sqltable` is not confirmed.

```js
queryDef.ExecuteQueryWithSnowflakeFunction(schema, element, sqltable)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Instance schema |
| `element` | string | Instance element |
| `sqltable` | string | SQL Table |

**Returns:** `output` (XML document): Output XML document.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

## Templates and updates

### GetInstanceFromModel
Returns a new record built from the record that the query finds. Nothing is saved: change the result, then write it yourself. Adobe's code uses it for delivery templates and also to duplicate ordinary records. It calls `SelectAll(true)` first.

```js
queryDef.GetInstanceFromModel(schema)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Instance schema |

**Returns:** `output` (XML document): Output XML document.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### CreateInstanceFromModel
Creates a record from a template ID, applies an XML patch and returns the ID of the new record.

```js
xtk.queryDef.CreateInstanceFromModel(schema, modelId, diff)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Instance schema |
| `modelId` | number | ID of the template |
| `diff` | XML element | XML patch to apply to the template |

**Returns:** `output` (number): ID of the created instance.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Update
Updates all records of a selection at once.

> **Trap:** this changes data in bulk. The expected content of `context` is not confirmed, and no use was found in Adobe's shipped code. Test on copied data first.

```js
xtk.queryDef.Update(context)
```

| Parameter | Type | Description |
|---|---|---|
| `context` | XML element | Context |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Examples

Get the SQL of a query:

```js
var query = xtk.queryDef.create(
  <queryDef schema="nms:recipient" operation="select">
    <select><node expr="@id"/></select>
    <where><condition expr="@email IS NOT NULL"/></where>
  </queryDef>);
logInfo(query.BuildQuery());
```

Run the generated SQL with `sqlSelect`:

```js
var parts = xtk.queryDef.create(
  <queryDef schema="nms:recipient" operation="select" lineCount="10">
    <select><node expr="@id" alias="@id"/></select>
  </queryDef>).BuildQueryEx();
var rows = sqlSelect(parts[1], parts[0]);
```

Create a delivery from a template and save it:

```js
var query = xtk.queryDef.create(
  <queryDef schema="nms:delivery" operation="getIfExists">
    <where>
      <condition expr="@isModel = 1 and @internalName = 'cusNewsletter'"/>
    </where>
  </queryDef>);
query.SelectAll(true);

var delivery = query.GetInstanceFromModel("nms:delivery");
delivery.@label = "December newsletter";
delivery.@xtkschema = "nms:delivery";
xtk.session.Write(delivery);
```

Read a filter as text:

```js
var query = <queryDef schema="nms:recipient">
    <where><condition expr="@email IS NOT NULL"/></where>
  </queryDef>;
logInfo(xtk.queryDef.DisplayCondition("nms:recipient", query.where));
```

## See also

[ExecuteQuery](xtk-queryDef-ExecuteQuery.md), [executeQuery](executeQuery.md), [sqlExec](sqlExec.md)

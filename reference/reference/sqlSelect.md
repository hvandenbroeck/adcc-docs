---
id: sqlSelect
title: "sqlSelect"
kind: function
build: "7 (9421)"
summary: "Runs an SQL query and returns the rows as XML, shaped by a format string."
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Import]
not_available_in: [Delivery message]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/survey.xml:813
  - datakit/nms/eng/js/interaction.js:9051
  - nlserver JS_sqlSelect, WdbcEngine::GetResultAsXml, VariantTypeFromName
---

# sqlSelect

Runs an SQL query and returns the rows as XML, shaped by a format string.

```js
sqlSelect(format, query[, dataSource][, lineCount][, ...value])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `format` | string | yes |  | Name of the row element, then one `name:type` item per column, separated by commas. |
| `query` | string | yes |  | The SQL query, with typed placeholders for bound values. |
| `dataSource` | string | no |  | Database to query. `""` (default) is the platform database. See [sqlExecOnDataSource](sqlExecOnDataSource.md). |
| `lineCount` | number | no | `0` | Maximum number of rows. `0` (default) returns all rows. |
| `value` | any, repeatable | no | `0` | One value per placeholder, in the same order. |

**Returns:** XML element. A root element `<select>` with one child element per row.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The operator needs the SQL right. A missing right or an SQL error throws an exception.

Arguments are positional. To bind values, you must also pass `dataSource` and `lineCount`, for example `""` and `0`.

## The format string

`"recipient,@id:long,@email:string"` describes this result:

```xml
<select>
  <recipient id="1001" email="jane@example.com"/>
  <recipient id="1002" email="john@example.com"/>
</select>
```

- The **first item is the element name** of each row. It has no type. One example in the official docs starts with `name:string`; according to the server binary, that first item is read as the element name, not as a column.
- Each next item names one column of the query, in the same order.
- `@name` creates an attribute. `name` without `@` creates a child element.
- The type is one of `string`, `long`, `short`, `byte`, `int64`, `double`, `float`, `boolean`, `datetime` (or `timestamp`), `date`, `time`, `timespan`, `memo`, `blob`. A missing or unknown type is read as `string`.
- An optional third part sets the length, as in `@code:string:64`.
- A `memo` column is written as CDATA text. Use it for long text such as XML data.

The result is the root element itself. Do not add `select` to the path: write `result.recipient`. If the query returns no row, the root element has no child.

How an SQL `NULL` column appears in the XML is not confirmed. Use `Coalesce` in the query if it matters.

A comment in Adobe's survey code says that this function needs administrator rights. The server binary only checks the SQL right.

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

Loop over the rows (workflow):

```js
var result = sqlSelect("recipient,@id:long,@email:string",
  "SELECT iRecipientId, sEmail FROM NmsRecipient WHERE sLastName = $(sz)",
  "", 0, "Doe");

for each (var row in result.recipient)
  logInfo(row.@id + " " + row.@email);
```

Read at most 10 rows from an external account:

```js
var result = sqlSelect("order,@id:long,@total:double",
  "SELECT iOrderId, dTotal FROM cusOrder ORDER BY dTotal DESC",
  "nms:extAccount:cusWarehouse", 10);
logInfo(result.toXMLString());
```

## See also

[sqlGet functions](sqlGet-functions.md), [sqlExec](sqlExec.md). To query through schemas instead of SQL, use [xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md).

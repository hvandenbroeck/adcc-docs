---
id: xtk-queryDef-ExecuteQuery
title: "xtk:queryDef#ExecuteQuery"
kind: soap
build: "7 (9421)"
summary: "Runs a query on any schema and returns the result as XML. This is the standard way to read data."
apis: [xtk:queryDef#ExecuteQuery]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/queryDef.xml
  - datakit/nms/eng/jssp/centralCatalog.jssp:90
  - datakit/nms/eng/js/centralLocal.js:1429
  - datakit/nms/eng/js/aautil.js:153
  - nlserver CXtkQuery::Parse
---

# xtk:queryDef#ExecuteQuery

Runs a query on any schema and returns the result as XML. This is the standard way to read data.

```js
xtk.queryDef.create(queryDef).ExecuteQuery()
NLWS.xtkQueryDef.create({ queryDef: {...} }).ExecuteQuery()
```

**Returns:** E4X with `xtk.queryDef`, DOM with `NLWS.xtkQueryDef`. The root element is described below.  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Operations

| `operation` | Result | No match |
|---|---|---|
| `select` | a collection element with one child per record, for example `<recipient-collection>` | an empty collection |
| `get` | the record itself | throws an exception |
| `getIfExists` | the record itself | an empty element |
| `count` | an element with a `count` attribute | `count="0"` |

## Main attributes of queryDef

| Attribute | Type | Meaning |
|---|---|---|
| `schema` | string | schema to query, for example `nms:recipient` |
| `operation` | string | see above |
| `lineCount` | number | maximum number of records |
| `startLine` | number | first record to return, starting at 0; use it with `orderBy` |
| `noLineCount` | boolean | no limit on the number of records |
| `distinct` | boolean | removes duplicate rows |
| `fullLoad` | boolean | loads the full document |

Child elements: `select`, `where`, `orderBy`, `groupBy` and `having`. Each contains `node` elements, or `condition` elements for `where` and `having`.

> **Trap:** without `lineCount`, the server stops at **10,000 records** and gives no warning. For more, set `noLineCount="true"` or read in pages. The limit comes from the server binary; the official docs do not mention it.

## Where it works

It works wherever schema objects exist: workflow, JSSP, web app, SOAP method, content management, typology rule and delivery properties. According to the binary, it is not available when the MTA personalises messages, on the mirror page or in import/export scripts. From outside Campaign you can call it as a SOAP service.

## Examples

Read a list with E4X:

```js
var query = xtk.queryDef.create(
  <queryDef schema="nms:recipient" operation="select" lineCount="100">
    <select>
      <node expr="@id"/>
      <node expr="@email"/>
    </select>
    <where>
      <condition expr="@email IS NOT NULL"/>
    </where>
    <orderBy>
      <node expr="@id"/>
    </orderBy>
  </queryDef>);

var result = query.ExecuteQuery();
for each (var recipient in result.recipient)
  logInfo(recipient.@id + ": " + recipient.@email);
```

The same list with JSON and DOM:

```js
var query = NLWS.xtkQueryDef.create({
  queryDef: {
    schema: "nms:recipient",
    operation: "select",
    lineCount: 100,
    select: { node: [ { expr: "@id" }, { expr: "@email" } ] },
    where: { condition: [ { expr: "@email IS NOT NULL" } ] }
  }
});

var list = query.ExecuteQuery().getElementsByTagName("recipient");
for each (var item in list)
  logInfo(item.getAttribute("email"));
```

Count records:

```js
var count = xtk.queryDef.create(
  <queryDef schema="nms:recipient" operation="count">
    <where>
      <condition expr="@blackList = 1"/>
    </where>
  </queryDef>).ExecuteQuery().@count;
logInfo("On the denylist: " + count);
```

Use a value from outside the script safely. `escapeXtkString` adds the quotes and escapes the value. It is not built in: it comes from Adobe's library `xtk:common.js`.

```js
loadLibrary("xtk:common.js");

var email = "o'neil@example.com";
var found = xtk.queryDef.create(
  <queryDef schema="nms:recipient" operation="getIfExists">
    <select><node expr="@id"/></select>
    <where><condition expr={"@email = " + escapeXtkString(email)}/></where>
  </queryDef>).ExecuteQuery();
logInfo("Recipient id: " + found.@id);
```

## See also

[Schema entities](schema-entities.md), [executeQuery](executeQuery.md)

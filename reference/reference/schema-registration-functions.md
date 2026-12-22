---
id: schema-registration-functions
title: "Schema registration functions"
kind: function
build: "7 (9421)"
summary: "Register temporary schemas at run time, read schema definitions and refresh translated strings."
apis: [registerQuerySchema, registerQuerySchemaEx, registerSchema, getSchema, dictionaryCheck]
available_in: see each entry
tested_live: false
sources:
  - datakit/nms/eng/js/group.js:31
  - datakit/crm/eng/js/reportingAggregates.js:30
  - datakit/crm/eng/js/scoringAndDistribution.js:674
  - datakit/nl/eng/postupgrade.xml:3593
  - nlserver JS_JSTDocument_registerSchema
---

# Schema registration functions

Register temporary schemas at run time, read schema definitions and refresh translated strings.

A registered schema lives in memory, usually under the `temp:` namespace. You can then query it, write to it and build its SQL table. These functions are undocumented, so test before you rely on them.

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

## Register a schema

### registerSchema

```js
registerSchema(schemaId, schemaXml[, applySqlNamings])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema name, such as `"temp:cusLine"`. |
| `schemaXml` | string | yes |  | Schema definition, as XML text or an XML object. |
| `applySqlNamings` | boolean | no | `true` | `true` applies the standard SQL table and column names. Adobe's code often passes `false`. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

A definition that cannot be parsed throws an exception.

### registerQuerySchema

```js
registerQuerySchema(schemaName, xpathToTarget, label, sqlTable, queryDef, conditionLinks[, option7][, addKeys][, applySqlNamings][, storeXmlColumns])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaName` | string | yes |  | Name of the new schema, such as `"temp:cusResult"`. |
| `xpathToTarget` | string | yes |  | Path to the targeted record. It may be `""`. |
| `label` | string | yes |  | Label of the schema. |
| `sqlTable` | string | yes |  | SQL table of the schema. |
| `queryDef` | XML or DOMDocument | yes |  | Query whose columns the schema describes. |
| `conditionLinks` | XML or DOMDocument | yes |  | `conditionLink` elements, or an empty element. |
| `option7` | boolean | no | `false` | Meaning not confirmed. |
| `addKeys` | boolean | no | `true` | `false` does not add key columns to the query. |
| `applySqlNamings` | boolean | no | `true` | Probably the same as in `registerSchema`; not confirmed. |
| `storeXmlColumns` | boolean | no | `true` | Adobe's comments suggest that `false` keeps XML and calculated fields from becoming SQL columns. Not confirmed. |

**Returns:** array or null. An array `[queryDef, schema]`.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Builds a schema from a query and registers it. Use element 0 as the adjusted query. A schema name stays cached even if you register it again, so use a new name each time. Call `buildSqlTable` next to create the table.

### registerQuerySchemaEx

```js
registerQuerySchemaEx(schemaName, xpathToTarget, label, sqlTable, queryDef, conditionLinks[, option7][, addKeys][, applySqlNamings])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaName` | string | yes |  | Name of the new schema. |
| `xpathToTarget` | string | yes |  | Path to the targeted record. It may be `""`. |
| `label` | string | yes |  | Label of the schema. |
| `sqlTable` | string | yes |  | SQL table of the schema. |
| `queryDef` | XML or DOMDocument | yes |  | Query whose columns the schema describes. |
| `conditionLinks` | XML or DOMDocument | yes |  | `conditionLink` elements, or an empty element. |
| `option7` | boolean | no | `false` | Meaning not confirmed. |
| `addKeys` | boolean | no | `true` | `false` does not add key columns to the query. |
| `applySqlNamings` | boolean | no | `true` | Probably as in `registerSchema`; not confirmed. |

**Returns:** array or null. An array `[queryDef, schema]` of DOM elements.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, server binary

Like `registerQuerySchema`, but returns DOM elements.

## Read and refresh

### getSchema

```js
getSchema(schemaId)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema name. Temporary schemas work too. |

**Returns:** XML element. The schema definition.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

You can change the result and pass it to `registerSchema` again. It is not the same as `application.getSchema()`, which returns a schema object (see [Application](Application.md)).

### dictionaryCheck

```js
dictionaryCheck(schemaId[, whereXml])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema of the entities, such as `"nms:webApp"`. |
| `whereXml` | string | no |  | A `where` element that selects the entities. Without it, nothing is done. |

**Returns:** nothing.  
**Available in:** every context except message sending  
**Needs right:** SQL (or admin)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Updates the translation strings of the selected entities. Adobe's upgrade script calls it after it saves a web application.

## Examples

Register a schema from text and create its table (needs the SQL right for the table):

```js
registerSchema("temp:cusLine", '<schema name="cusLine" namespace="temp">' +
  '<element name="cusLine" sqltable="wkCusLine">' +
  '<attribute name="total" type="long"/></element></schema>');
buildSqlTable("temp:cusLine");
```

## See also

[report functions](report-functions.md), [xtk.schema entities](schema-entities.md)

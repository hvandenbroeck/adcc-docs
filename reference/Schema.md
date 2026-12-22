---
id: Schema
title: "Schema object"
kind: class
build: "7 (9421)"
summary: "Describes a data schema (tables, fields, keys, enumerations) as read with application.getSchema."
apis: [Schema.toDocument, Schema.id, Schema.labelSingular, Schema.userDescription, Schema.mappingType, Schema.md5, Schema.namespace, Schema.root, Schema.isLibrary, Schema.enumerations]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/schema.js:287
  - datakit/xtk/eng/js/package.js:107
  - datakit/nms/eng/js/interaction.js:613
  - nlserver JSSchemaGetProperty
  - nlserver JS_SchemaType_toDocument
---

# Schema object

Describes a data schema (tables, fields, keys, enumerations) as read with application.getSchema.

You get a schema object with `application.getSchema("namespace:name")`. It describes the structure of the data. It does not read or write records.

> **Trap:** `nms.recipient` and `NLWS.nmsRecipient` are for records and SOAP methods. See [schema entities](schema-entities.md). The global `getSchema(name)` is also different: it returns the schema definition as XML, not this object.

## Getting a schema

```js
var schema = application.getSchema("nms:recipient");
```

The official docs disagree with themselves about an unknown name: one line says `null`, another says an exception. Adobe's code checks for `null`. Be ready for both.

An optional second argument (default `true`) asks the server to check whether the cached schema changed.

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

## Properties

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `id` | string | read-only | official, used by Adobe | Full identifier, such as `nms:recipient`. |
| `namespace` | string | read-only | official, used by Adobe | Namespace part, such as `nms`. |
| `labelSingular` | string | read-only | official, used by Adobe | Label for one record, as shown in user interfaces. |
| `userDescription` | string | read-only | official | Description of the schema. |
| `mappingType` | string | read-only | official, used by Adobe | Type of storage mapping. The list of values was not confirmed. |
| `md5` | string | read-only | official, used by Adobe | MD5 of the schema as a hexadecimal string. |
| `isLibrary` | boolean | read-only | official, used by Adobe | `true` for a library schema. Library schemas only hold reusable parts. |
| `root` | SchemaNode or null | read-only | official, used by Adobe | Main element, the start of the field tree. `null` if the schema has none. |
| `enumerations` | array of Enumeration | read-only | official, used by Adobe | Enumerations defined in this schema. |

Adobe's code also reads `name` and `label` on schema objects. They are not in the server's property list for this object, so test before you rely on them.

## Method

### toDocument

```js
namespace.schema.toDocument()
```

**Returns:** DOMDocument. The schema definition as a new document with a `schema` root element.  
**Evidence:** official documentation, server binary

In the signature, `namespace.schema` stands for your schema object.

## Examples

List the fields of a schema. Check `root` first:

```js
var schema = application.getSchema("nms:recipient");
if (schema && !schema.isLibrary && schema.root) {
  for each (var node in schema.root.children)
    logInfo(node.name + " (" + node.type + "): " + node.label);
}
```

Find one enumeration. Its `name` includes the schema identifier:

```js
var schema = application.getSchema("cus:order");
for each (var item in schema.enumerations) {
  if (item.name == "cus:order:status")
    logInfo("Found " + item.label);
}
```

## See also

[SchemaNode](SchemaNode.md), [SchemaKey](SchemaKey.md), [Enumeration](Enumeration.md), [schema entities](schema-entities.md)

---
id: schema-entities
title: "Schema entities (get, create, load, save)"
kind: class
build: "7 (9421)"
summary: "Read, create and save database records as JavaScript objects, through objects such as nms.recipient and NLWS.nmsRecipient."
apis: [Schema.get, Schema.create, Schema.load, Entity.save, Entity.toXML, Entity.toDocument, Entity.fromXML, Entity.setDOM, Entity.setDefaults, Entity.toDebugString]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference (save only)
  - datakit/nms/eng/package/sample/workflowExamples.xml:372
  - datakit/nl/eng/postupgrade.xml:1796
  - datakit/nms/eng/package/lineV2.xml:545
  - nlserver CJSExtendedContext::GetEntity
  - nlserver CJSExtendedContext::Save
  - nlserver CJSExtendedContext::FlushEntities
---

# Schema entities (get, create, load, save)

Read, create and save database records as JavaScript objects, through objects such as nms.recipient and NLWS.nmsRecipient.

Every schema is available in two forms:

| Form | Example | XML results |
|---|---|---|
| namespace and schema | `nms.recipient` | E4X: `result.@email` |
| `NLWS` prefix | `NLWS.nmsRecipient` | DOM: `result.getAttribute("email")` |

An entity gives you the fields of the record as properties and the schema's SOAP methods as functions.

## Which one to use

| Method | Reads the database | Saved automatically |
|---|---|---|
| `load(id)` | yes | no, call `save()` |
| `get(id)` | yes | **yes, if you changed it** |
| `create(xml)` | no | no, call `save()` |

> **Trap:** `get` looks like a read-only call, but every change you make to its result is written to the database when the script ends, without `save()`. Use `load` unless you want that. The automatic save comes from the server binary and one Adobe sample workflow; it is not in the official docs.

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

## Methods of the schema object

### load

```js
namespace.schema.load(id)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `id` | string | yes |  | Primary key of the record. Pass it as a string. |

**Returns:** Entity. The record as an entity.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### get

```js
namespace.schema.get([id][, xml])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `id` | string | no |  | Primary key of the record. Leave it out to start a new record. |
| `xml` | XML or DOMDocument | no |  | Second argument accepted by the server. Its effect was not confirmed and Adobe's code never uses it. |

**Returns:** Entity. The record as an entity, or a new empty entity when called without arguments.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### create

```js
namespace.schema.create([xml])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xml` | XML or DOMDocument | no |  | Initial content: E4X, a DOMDocument, or a JSON object with the `NLWS` form. |

**Returns:** Entity. A new entity in memory.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Methods of the entity

### save

```js
entity.save()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

For a record that was loaded, only the differences are written. The normal write rules of the schema apply.

### toXML

```js
entity.toXML()
```

**Returns:** XML element. The content as E4X.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### toDocument

```js
entity.toDocument()
```

**Returns:** DOMDocument. The content as a DOM document.  
**Evidence:** **undocumented**, server binary

### fromXML

```js
entity.fromXML(xml)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xml` | string | yes |  | XML text that replaces the content. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

No use was found in Adobe's code.

### setDOM

```js
entity.setDOM()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Makes the entity return DOM objects instead of E4X from then on. No use was found in Adobe's code.

### setDefaults

```js
entity.setDefaults()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Fills in the default values defined in the schema. No use was found in Adobe's code.

### toDebugString

```js
entity.toDebugString()
```

**Returns:** string. Text for debugging; the format is not documented.  
**Evidence:** **undocumented**, server binary

## Examples

Change one field:

```js
var recipient = nms.recipient.load("12345");
recipient.lastName = "Smith";
recipient.save();
```

Create a record:

```js
var recipient = nms.recipient.create(
  <recipient firstName="Ann" lastName="Smith" email="ann@example.com"/>);
recipient.save();
```

The same with `NLWS` and JSON:

```js
var recipient = NLWS.nmsRecipient.create({
  recipient: { firstName: "Ann", lastName: "Smith", email: "ann@example.com" }
});
recipient.save();
```

To change many records, use a workflow update activity or `xtk.session.Write` instead of loading them one by one.

## See also

[xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md), [sqlExec](sqlExec.md)

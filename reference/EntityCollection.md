---
id: EntityCollection
title: "EntityCollection"
kind: class
build: "7 (9421)"
summary: "A list of child records inside an entity, such as the attachments of a delivery."
apis: [EntityCollection.add, EntityCollection.remove, EntityCollection.removeAll]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message]
not_available_in: [Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/campaign.xml:2199
  - datakit/xtk/eng/js/package.js:880
  - datakit/nms/eng/package/messageCenterControl.xml:831
  - nlserver JS_ScriptArrayAdd
---

# EntityCollection

A list of child records inside an entity, such as the attachments of a delivery.

An entity (see [schema entities](schema-entities.md)) exposes a repeated element of its schema as a collection, for example `delivery.attachment`. Use an index such as `delivery.attachment[0]` to read one item. The `length` property gives the number of items. It is documented, and the server reads it dynamically, so it is not in the tables below.

Changes are in memory until you save the entity.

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
| Delivery message (MTA, mirror page) | yes | Not listed in the official docs |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Methods

### add

```js
collection.add([index][, xml])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `index` | number | no |  | Position of the new item. Leave it out to add at the end. |
| `xml` | XML or DOMDocument | no |  | Content of the new item: E4X, DOM or a JSON object. Leave it out for an empty item. |

**Returns:** object. The new item.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

According to the server binary, the index is only read when you pass two arguments: `add()`, `add(xml)` and `add(index, xml)` work.

### remove

```js
collection.remove(item)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `item` | object | yes |  | Index of the item, or the item itself. |

**Returns:** boolean. `true` or `false` according to the server binary. The official docs say nothing is returned.  
**Evidence:** official documentation, server binary

### removeAll

```js
collection.removeAll()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Deletes all items. Adobe's code calls it before it fills a collection again with `add`.

## Examples

Replace the attachments of a delivery:

```js
var delivery = NLWS.nmsDelivery.load("12345");
delivery.attachment.removeAll();
delivery.attachment.add({ attachment: { label: "Price list", type: "normal" } });
logInfo("Attachments: " + delivery.attachment.length);
delivery.save();
```

Remove the second item:

```js
var delivery = NLWS.nmsDelivery.load("12345");
if (delivery.attachment.length > 1) {
  delivery.attachment.remove(1);
  delivery.save();
}
```

## See also

[Schema entities](schema-entities.md)

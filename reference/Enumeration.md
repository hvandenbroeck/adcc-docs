---
id: Enumeration
title: "Enumeration and EnumerationValue objects"
kind: class
build: "7 (9421)"
summary: "A list of allowed values defined in a schema, and the single values in it."
apis: [Enumeration.baseType, Enumeration.default, Enumeration.description, Enumeration.hasImage, Enumeration.label, Enumeration.name, Enumeration.values, EnumerationValue.description, EnumerationValue.enabledIf, EnumerationValue.image, EnumerationValue.label, EnumerationValue.name, EnumerationValue.value]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/schema.js:140
  - datakit/nms/eng/js/interaction.js:613
  - datakit/crm/eng/js/marketingHistoryCommon.js:251
  - nlserver JSEnumGetProperty
  - nlserver JSEnumValGetProperty
---

# Enumeration and EnumerationValue objects

A list of allowed values defined in a schema, and the single values in it.

You get an enumeration from `schema.enumerations` (see [Schema](Schema.md)) or from `node.enumeration` (see [SchemaNode](SchemaNode.md)).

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

## Enumeration

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `name` | string | read-only | official, used by Adobe | Name. In Adobe's code, entries of `schema.enumerations` have the form `namespace:schema:name`. |
| `label` | string | read-only | official | Label. |
| `description` | string | read-only | official | Description. |
| `baseType` | string | read-only | official | Data type of the values. |
| `default` | EnumerationValue or null | read-only | official, used by Adobe | Default value object. |
| `hasImage` | boolean | read-only | official | `true` if the enumeration has images. |
| `values` | object | read-only | official, used by Adobe | The values, one property per value. |

> **Trap:** The official docs call `default` a string. According to the server binary it is a value object, so read `enumeration["default"].value` after a `null` check.

> **Trap:** The property is `baseType`, with a capital T. One Adobe script reads `basetype`, which is a different name.

The keys of `values` are the value names. A value without a name is keyed by its stored value. The official docs say the keys are always the stored values.

## EnumerationValue

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `name` | string | read-only | official, used by Adobe | Internal name. Can be empty. |
| `value` | string | read-only | official, used by Adobe | Stored value, as a string. This is what the database field holds. |
| `label` | string | read-only | official, used by Adobe | Label shown to users. |
| `description` | string | read-only | official, used by Adobe | Description. |
| `image` | string | read-only | official, used by Adobe | Image as `namespace:file`, or empty. |
| `enabledIf` | string | read-only | official, used by Adobe | Condition under which the value is valid, or empty. |

## Example

Get the label of a stored value:

```js
var node = application.getSchema("nms:recipient").root.findNode("@gender");
var stored = "1";
if (node.hasEnumeration) {
  for each (var item in node.enumeration.values) {
    if (item.value == stored)
      logInfo(item.label);
  }
}
```

## See also

[Schema](Schema.md), [SchemaNode](SchemaNode.md)

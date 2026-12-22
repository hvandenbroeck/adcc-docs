---
id: SchemaKey
title: "SchemaKey object"
kind: class
build: "7 (9421)"
summary: "One key of a schema element, with the fields that make it up."
apis: [SchemaKey.name, SchemaKey.label, SchemaKey.description, SchemaKey.help, SchemaKey.image, SchemaKey.isInternal, SchemaKey.allowEmptyPart, SchemaKey.fields]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/campaign.js:384
  - datakit/xtk/eng/js/package.js:503
  - datakit/xtk/eng/js/schema.js:181
  - nlserver JSSchemaKeyGetProperty
---

# SchemaKey object

One key of a schema element, with the fields that make it up.

You get keys from the `keys` array of a [SchemaNode](SchemaNode.md), usually `schema.root.keys`.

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
| `name` | string | read-only | official, used by Adobe | Name of the key, without `@`. |
| `label` | string | read-only | official | Short label. |
| `description` | string | read-only | official | Description. |
| `help` | string | read-only | **undocumented** | Help text. |
| `image` | string | read-only | **undocumented** | Image name. |
| `isInternal` | boolean | read-only | official, used by Adobe | `true` for the internal key. |
| `allowEmptyPart` | boolean | read-only | official, used by Adobe | `true` if some fields of the key may be empty. At least one must have a value. |
| `fields` | array of SchemaNode | read-only | official, used by Adobe | Fields of the key. |

A schema may have no internal key. Do not assume that `keys[0]` is the internal one.

## Example

List the keys of a schema and their fields:

```js
var root = application.getSchema("nms:recipient").root;
for each (var key in root.keys) {
  var paths = [];
  for each (var field in key.fields)
    paths.push(field.nodePath);
  logInfo(key.name + (key.isInternal ? " (internal): " : ": ") + paths.join(", "));
}
```

## See also

[Schema](Schema.md), [SchemaNode](SchemaNode.md)

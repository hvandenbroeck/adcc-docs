---
id: DOMAttr
title: "DOMAttr"
kind: class
build: "7 (9421)"
summary: "One attribute of an XML element, as an object."
apis: [DOMAttr.isId, DOMAttr.name, DOMAttr.ownerElement, DOMAttr.specified, DOMAttr.value]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
---

# DOMAttr

One attribute of an XML element, as an object.

You get these objects from the `attributes` property of an element. It is useful to list attributes whose names you do not know. To read or write a known attribute, use `getAttribute`, `setAttribute` or `$name` on [DOMElement](DOMElement.md).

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
| Delivery message (MTA, mirror page) | no | **Conflict:** the official docs list this context |
| Import/export script | no | **Conflict:** the official docs list this context |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Properties

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `name` | string | read-only | official | Attribute name. |
| `value` | string | read/write | official | Attribute value as text. |
| `ownerElement` | DOMElement or null | read-only | official | Element that has the attribute, or `null`. |
| `specified` | boolean | read-only | official | `true` if the value was set explicitly, not by a default. |
| `isId` | boolean | read-only | official | `true` if the attribute is an ID. |

## Examples

List all attributes of an element:

```js
var doc = DOMDocument.fromXMLString('<recipient id="12" email="ann@example.com"/>');
var attributes = doc.root.attributes;
for each (var attribute in attributes)
  logInfo(attribute.name + " = " + attribute.value);
```

## See also

[DOMElement](DOMElement.md), [DOMNode](DOMNode.md)

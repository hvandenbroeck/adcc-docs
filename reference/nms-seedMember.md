---
id: nms-seedMember
title: "nms:seedMember#getAsModel"
kind: soap
build: "7 (9421)"
summary: "Copies selected seed address templates into a delivery or campaign element, without saving them."
apis: [nms:seedMember#getAsModel]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/seedMember.xml
  - datakit/nms/eng/js/seedMember.js:23
  - datakit/nms/eng/form/delivery.xml:2333
---

# nms:seedMember#getAsModel

Copies selected seed address templates into a delivery or campaign element, without saving them.

A seed address (`nms:seedMember`) is a test or control address that is added to a delivery or an export.

### getAsModel

```js
nms.seedMember.getAsModel(refIdName, refIdValue, selection, parentIn)
```

| Parameter | Type | Description |
|---|---|---|
| `refIdName` | string | Attribute containing the identifier of the entity to be associated (e.g. 'delivery-id') |
| `refIdValue` | number | Identifier of the entity to be associated (value of 'refIdName') |
| `selection` | XML element | Element containing the selected template identifiers |
| `parentIn` | XML element | Element containing the existing seed addresses |

**Returns:** `parentOut` (XML element): Returns the element with the new templates added.  
**Call on:** the schema (static)  
**Implemented in:** `nms:seedMember.js`  
**Evidence:** official documentation, schema

Loads the selected seed addresses and appends copies to `parentIn`, which it returns. It removes the ID, internal name, template flag, delivery link and folder from each copy. Then it sets the attribute named in `refIdName` to `refIdValue`. The `selection` element lists `<seedMember id="..."/>` children, or has `selectAll="true"` and a `where` filter. It does not write to the database.

## Examples

Copy two templates as proof addresses of delivery 4711:

```js
var selection = new XML('<selection>' +
  '<seedMember id="101"/><seedMember id="102"/></selection>');
var seeds = nms.seedMember.getAsModel("proof-id", 4711, selection, <list/>);
logInfo(seeds.toXMLString());
```

## See also

[nms:subscription methods](nms-subscription.md)

---
id: nms-supplier
title: "nms:supplier methods"
kind: soap
build: "7 (9421)"
summary: "Fills the cost categories and extraction settings of a delivery from its service provider."
apis: [nms:supplier#initCostCenterList, nms:supplier#ApplyExtractionDef]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/supplier.xml
  - datakit/nms/eng/js/supplier.js:6
  - datakit/nms/eng/form/delivery.xml:2028
---

# nms:supplier methods

Fills the cost categories and extraction settings of a delivery from its service provider.

A service provider (`nms:supplier`) is, for example, a printer or a call center. The delivery form calls these methods when you choose a service template. Neither method saves anything.

### initCostCenterList

```js
nms.supplier.initCostCenterList(supplierId, messageType, budgetParameters)
```

| Parameter | Type | Description |
|---|---|---|
| `supplierId` | number | ID of the service template. |
| `messageType` | number | Channel |
| `budgetParameters` | XML element | 'budgetParameters' item |

**Returns:** `resBudgetParameters` (XML element): Returns the lists of cost categories of the service provider.  
**Call on:** the schema (static)  
**Implemented in:** `nms:supplier.js`  
**Evidence:** official documentation, schema

Despite its label, `supplierId` is compared with the service template link. The method deletes the existing `costCenter` children of `budgetParameters` and adds one per visible cost category of that template and channel. It preselects the first cost type.

### ApplyExtractionDef

```js
nms.supplier.ApplyExtractionDef(supplierModelId, schema, extractionIn)
```

| Parameter | Type | Description |
|---|---|---|
| `supplierModelId` | number | Service template ID. |
| `schema` | string | Reference schema. |
| `extractionIn` | XML element | Input extraction element. |

**Returns:** `extractionOut` (XML element): Output extraction element.  
**Call on:** the schema (static)  
**Implemented in:** `nms:supplier.js`  
**Evidence:** official documentation, schema

Copies the extraction source and destination of a service template into the extraction element. It returns the input unchanged when the template's source schema differs from `schema` or selects no fields.

## Examples

Fill cost categories for a direct mail delivery (channel 3):

```js
var budget = <budgetParameters/>;
var result = nms.supplier.initCostCenterList(1020, 3, budget);
logInfo(result.toXMLString());
```

## See also

[nms:stock#Calculate](nms-stock.md)

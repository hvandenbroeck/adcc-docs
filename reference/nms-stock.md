---
id: nms-stock
title: "nms:stock#Calculate"
kind: soap
build: "7 (9421)"
summary: "Recalculates the stock used by the deliveries of a campaign."
apis: [nms:stock#Calculate]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/stock.xml
  - datakit/nms/eng/js/stock.js:20
  - datakit/nms/eng/js/operation.js:143
---

# nms:stock#Calculate

Recalculates the stock used by the deliveries of a campaign.

Stocks track supplies, such as envelopes or gifts, that deliveries consume.

### Calculate

```js
nms.stock.Calculate(operationId, deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `operationId` | number | Campaign ID. Zero throws an error. |
| `deliveryId` | number | Delivery that receives the stock alert message. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:stock.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Deletes the consumption lines of the campaign and creates them again from its deliveries that use a service provider. It updates the real stock lines. It writes a low-stock message into the given delivery. Adobe's code calls it after it prepares or cancels such a delivery.

## Examples

```js
nms.stock.Calculate(3050, 4711);
```

## See also

[nms:supplier methods](nms-supplier.md)

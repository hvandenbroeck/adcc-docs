---
id: nms-deliveryMapping
title: "nms:deliveryMapping"
kind: soap
build: "7 (9421)"
summary: "Hidden methods that create and update the schemas behind a custom target mapping."
apis: [nms:deliveryMapping#CreateCustomTarget, nms:deliveryMapping#GetDeliveryMappingFFDAInfo, nms:deliveryMapping#UpdateCustomTarget, nms:deliveryMapping#UpdateCustomAggregate]
tested_live: false
sources:
  - datakit/nms/eng/schema/deliveryMapping.xml
  - datakit/nms/eng/js/delivery.js:2035
  - datakit/nms/eng/form/newDlvMapping.xml:269
  - datakit/xxl/eng/js/fullfda.js:272
---

# nms:deliveryMapping

Hidden methods that create and update the schemas behind a custom target mapping.

`nms:deliveryMapping` describes how a delivery targets a schema. Adobe marks these methods as hidden and does not document them. Test before you rely on them.

> **Trap:** these methods generate schemas, and some also workflows, cubes and reports. Use a non-production instance first.

### CreateCustomTarget

```js
nms.deliveryMapping.CreateCustomTarget(targetSchema, targetDesc)
```

| Parameter | Type | Description |
|---|---|---|
| `targetSchema` | string | Schema that you want to target, for example `cus:customer`. |
| `targetDesc` | XML document | A `targetPackage` element. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:delivery.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Creates the delivery log schemas and related settings. Attributes seen in Adobe's code are `label`, `schemaNamespace`, `schemaExtNamespace`, `schemaSuffix`, `exclusionType`, `tracking` and `offer`. If `schemaNamespace` is a built-in namespace such as `nms`, the code uses `schemaExtNamespace`. Full FDA instances follow a separate path for external data.

### UpdateCustomTarget

```js
nms.deliveryMapping.UpdateCustomTarget(targetOldDesc, targetDesc)
```

| Parameter | Type | Description |
|---|---|---|
| `targetOldDesc` | XML document | The description before the change. |
| `targetDesc` | XML document | The new description. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:delivery.js`  
**Evidence:** **undocumented**, schema

Creates the schemas again only if a relevant setting changed, such as the namespace, suffix, tracking or offers. Otherwise it does nothing.

### UpdateCustomAggregate

```js
nms.deliveryMapping.UpdateCustomAggregate(aggregateDesc)
```

| Parameter | Type | Description |
|---|---|---|
| `aggregateDesc` | XML document | Document containing information on generating schemas linked to the targeting dimension. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:delivery.js`  
**Evidence:** **undocumented**, schema

Creates or updates the campaign aggregate: it installs a schema, workflows, a cube and reports.

### GetDeliveryMappingFFDAInfo

```js
nms.deliveryMapping.GetDeliveryMappingFFDAInfo(targetDesc)
```

| Parameter | Type | Description |
|---|---|---|
| `targetDesc` | XML document | Document containing information on generating schemas linked to the targeting dimension. |

**Returns:** `storageNode` (XML document): DOMDocument containing data for updating storage in delivery mapping.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:delivery.js`  
**Evidence:** **undocumented**, schema

Returns storage information for a Full FDA mapping. It returns an empty `storage` element without the `xxl:fullfdaMkt` package or when the target is not on an external account. A missing schema raises an error.

## Examples

```js
nms.deliveryMapping.CreateCustomTarget("cus:customer",
  <targetPackage label="Customers" schemaNamespace="cus"
                 schemaSuffix="Cust" exclusionType="2" tracking="true"/>);
```

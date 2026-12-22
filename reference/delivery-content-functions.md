---
id: delivery-content-functions
title: "Delivery content functions"
kind: function
build: "7 (9421)"
summary: "Find the fields and links used in delivery content, and the log tables of a target mapping."
apis: [scanCustomFields, scanCustomFieldsEx, scanURLs, getDeliveryMappingInfo]
available_in: see each entry
tested_live: false
sources:
  - datakit/nms/eng/js/interaction.js:5083
  - datakit/nms/eng/js/delivery.js:2078
  - nlserver JS_JSTDocument_scanCustomFields
  - nlserver JS_JSTDocument_scanURLs
  - nlserver JS_getDeliveryMappingInfo
---

# Delivery content functions

Find the fields and links used in delivery content, and the log tables of a target mapping.

All these functions are undocumented. Test before you rely on them.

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

`getDeliveryMappingInfo` works in every context.

## Functions

### scanCustomFields

```js
scanCustomFields(schemaId, source[, objectName])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema of the object whose fields you search, such as `"nms:recipient"`. |
| `source` | XML or XML string | yes |  | Template source to scan. |
| `objectName` | string | no |  | Name of that object in the template, such as `"recipient"`. Behavior without it is not confirmed. |

**Returns:** XML element. An `XML` element with `node` children. The `@expr` attribute is a field expression used in the content.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### scanCustomFieldsEx

```js
scanCustomFieldsEx(schemaId, source[, objectName])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema of the object. |
| `source` | XML or XML string | yes |  | Template source to scan. |
| `objectName` | string | no |  | Name of that object in the template. |

**Returns:** DOMElement. The same result as a DOM element instead of E4X.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, server binary

### scanURLs

```js
scanURLs(html[, option])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `html` | string | yes |  | HTML content to scan. |
| `option` | string | no |  | Optional string. Its effect is not confirmed. |

**Returns:** XML element. A `urls` element with one `url` child per link. Attributes: `href`, `label`, `index`, and sometimes `_category` and `_type`.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, server binary

No use was found in Adobe's code.

### getDeliveryMappingInfo

```js
getDeliveryMappingInfo(targetSchema, targetLink, broadLogSchema[, trackingLogSchema])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `targetSchema` | string | yes |  | Schema of the targeted records, such as `"nms:recipient"`. |
| `targetLink` | string | yes |  | Name of the link from the logs to the target. |
| `broadLogSchema` | string | yes |  | Delivery log schema. |
| `trackingLogSchema` | string | no |  | Tracking log schema. Can be an empty string. |

**Returns:** DOMDocument. A DOM document. Its root element has the attributes listed below.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

| Attribute | Content |
|---|---|
| `BLTable`, `TLTable` | delivery log table, tracking log table |
| `BLKeys`, `TLKeys` | keys of those tables |
| `BLFilterKeys`, `TLFilterKeys` | filter keys of those tables |
| `trackingHasDeviceIP` | `"true"` or `"false"` |

## Examples

List the recipient fields used by a template:

```js
var source = "Hello <%= recipient.firstName %>";
var result = scanCustomFields("nms:recipient", source, "recipient");
for each (var expr in result.node.@expr)
  logInfo(expr);
```

List the links of an HTML body:

```js
var html = '<a href="https://www.example.com/offer">Offer</a>';
for each (var url in scanURLs(html).url)
  logInfo(url.@href);
```

## See also

[Template functions](template-functions.md)

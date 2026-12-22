---
id: DOMElement
title: "DOMElement"
kind: class
build: "7 (9421)"
summary: "An XML element in the DOM model. Read and write attributes, typed values and child elements."
apis: [DOMElement.toXMLString, DOMElement.getFirstElement, DOMElement.hasElement, DOMElement.getValue, DOMElement.getBooleanValue, DOMElement.getDateValue, DOMElement.getNumberValue, DOMElement.setValue, DOMElement.getElements, DOMElement.getAttribute, DOMElement.setAttribute, DOMElement.removeAttribute, DOMElement.getElementsByTagName, DOMElement.getAttributeNS, DOMElement.setAttributeNS, DOMElement.removeAttributeNS, DOMElement.getElementsByTagNameNS, DOMElement.hasAttribute, DOMElement.hasAttributeNS, DOMElement.setIdAttribute, DOMElement.setIdAttributeNS, DOMElement.tagName]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - official article Using XML
  - datakit/nl/postupgrade.xml:9117
  - datakit/nms/eng/js/aamigration.js:137
  - nlserver JSDOMElementGetProperty
  - nlserver JS_CDOMElement_setValue
---

# DOMElement

An XML element in the DOM model. Read and write attributes, typed values and child elements.

You get elements from a [DOMDocument](DOMDocument.md) or from `NLWS` calls. An element is also a [DOMNode](DOMNode.md).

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

## The `$name` shortcut

`element.$email` reads the attribute `email`. `element.$email = value` writes it. A string, number, boolean or Date is converted for XML. For a name with a hyphen, write `element["$recipient-id"]`. A missing attribute reads as an empty string.

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `tagName` | string | read-only | official | Name of the element. |

## Attributes

### getAttribute

```js
element.getAttribute(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Attribute name, without `@`. |

**Returns:** string. The value as text. An empty string if the attribute is missing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

> **Trap:** the value is always a string. The text `"false"` counts as true in `if`. Use `getBooleanValue("@name")`.

### setAttribute

```js
element.setAttribute(name, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Attribute name. |
| `value` | string | yes |  | Converted to a string. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

For a Date, use `element.$name = date` or `setValue`, which write the XML date format.

### hasAttribute

```js
element.hasAttribute(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Attribute name. |

**Returns:** boolean. `true` if the attribute exists.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### removeAttribute

```js
element.removeAttribute(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Attribute name. Nothing happens if it is missing. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

The next four methods are for attributes with a namespace.

### getAttributeNS

```js
element.getAttributeNS(namespaceURI, localName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |
| `localName` | string | yes |  | Name without prefix. |

**Returns:** string. The value as text.  
**Evidence:** official documentation, server binary

### setAttributeNS

```js
element.setAttributeNS(namespaceURI, qualifiedName, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |
| `qualifiedName` | string | yes |  | Name with prefix. |
| `value` | string | yes |  | Attribute value. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### hasAttributeNS

```js
element.hasAttributeNS(namespaceURI, localName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |
| `localName` | string | yes |  | Name without prefix. |

**Returns:** boolean. `true` if the attribute exists.  
**Evidence:** official documentation, server binary

### removeAttributeNS

```js
element.removeAttributeNS(namespaceURI, localName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |
| `localName` | string | yes |  | Name without prefix. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### setIdAttribute

```js
element.setIdAttribute(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Attribute to treat as an ID, for `getElementById`. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### setIdAttributeNS

```js
element.setIdAttributeNS(namespaceURI, localName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |
| `localName` | string | yes |  | Name without prefix. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

## Typed values by path

The path is a small subset of XPath, for example `@count` or `filter/@enabled`. A badly formed path throws.

### getValue

```js
element.getValue(xpath)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xpath` | string | yes |  | Path from this element. |

**Returns:** string. The value as text.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### getBooleanValue

```js
element.getBooleanValue(xpath)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xpath` | string | yes |  | Path from this element. |

**Returns:** boolean. `true` for `true` or `1`, `false` for `false` or `0`, in any case. Other values throw.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Adobe's code calls `hasAttribute` first when a missing value must differ from `false`.

### getNumberValue

```js
element.getNumberValue(xpath)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xpath` | string | yes |  | Path from this element. |

**Returns:** number. The number. A value that is not a number throws.  
**Evidence:** official documentation, server binary

### getDateValue

```js
element.getDateValue(xpath)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xpath` | string | yes |  | Path from this element. |

**Returns:** date. A Date. A value that is not a date throws.  
**Evidence:** official documentation, server binary

### setValue

```js
element.setValue(xpath, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xpath` | string | yes |  | Path from this element. |
| `value` | any | yes |  | A boolean, number or Date is written in XML format. Other values are written as text. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Undocumented, so test before you rely on it.

## Child elements

### getElements

```js
element.getElements([tagName])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tagName` | string | no |  | Only children with this name. Default: all child elements. |

**Returns:** array. A JavaScript array of direct child elements.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### getFirstElement

```js
element.getFirstElement(tagName[, attrName][, attrValue])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tagName` | string | yes |  | Element name. |
| `attrName` | string | no |  | Also require this attribute. |
| `attrValue` | string | no |  | Value the attribute must have. |

**Returns:** null or DOMElement. The first matching child, or `null`.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### hasElement

```js
element.hasElement(tagName[, attrName][, attrValue])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tagName` | string | yes |  | Element name. |
| `attrName` | string | no |  | Also require this attribute. |
| `attrValue` | string | no |  | Value the attribute must have. |

**Returns:** boolean. `true` if a matching child exists.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### getElementsByTagName

```js
element.getElementsByTagName(tagName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tagName` | string | yes |  | Element name. |

**Returns:** array. A JavaScript array.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The official docs say it returns child elements. Whether it also finds deeper levels is not confirmed. For direct children, use `getElements`.

### getElementsByTagNameNS

```js
element.getElementsByTagNameNS(namespaceURI, localName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |
| `localName` | string | yes |  | Name without prefix. |

**Returns:** array. A JavaScript array.  
**Evidence:** official documentation, server binary

## Serialize

### toXMLString

```js
element.toXMLString([format])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `format` | boolean | no | `false` | `true` formats the output for reading. |

**Returns:** string. The element and its content as text, without an XML declaration.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Examples

Read a query result:

```js
var query = NLWS.xtkQueryDef.create({
  queryDef: {
    schema: "nms:recipient", operation: "select", lineCount: 10,
    select: { node: [ { expr: "@email" }, { expr: "@blackList" } ] }
  }
});
var list = query.ExecuteQuery().getElements("recipient");
for each (var item in list) {
  if (!item.getBooleanValue("@blackList"))
    logInfo(item.$email);
}
```

Find a child and test that it exists:

```js
var doc = DOMDocument.fromXMLString(
  '<config><server name="main" port="25"/></config>');
var server = doc.root.getFirstElement("server", "name", "main");
if (server != null)
  logInfo("Port: " + server.getNumberValue("@port"));
```

## See also

[DOMDocument](DOMDocument.md), [DOMNode](DOMNode.md), [XML in scripts](guide-xml.md)

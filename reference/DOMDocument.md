---
id: DOMDocument
title: "DOMDocument"
kind: class
build: "7 (9421)"
summary: "An XML document in the DOM model. Parse, load, build and serialize XML."
apis: [DOMDocument.fromXMLString, DOMDocument.fromJXON, DOMDocument.load, DOMDocument.createElement, DOMDocument.createTextNode, DOMDocument.createComment, DOMDocument.createCDATASection, DOMDocument.createProcessingInstruction, DOMDocument.createEntityReference, DOMDocument.getElementsByTagName, DOMDocument.importNode, DOMDocument.createElementNS, DOMDocument.getElementsByTagNameNS, DOMDocument.getElementById, DOMDocument.normalizeDocument, DOMDocument.renameNode, DOMDocument.toXMLString, DOMDocument.documentElement, DOMDocument.documentURI, DOMDocument.root]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - official article Using XML
  - datakit/nms/eng/js/aamigration.js:124
  - datakit/nms/eng/js/dbindexRenaming.js:123
  - datakit/nms/eng/js/lineConnector-v2.js:1645
  - nlserver JS_CDOMDocument_Constructor
  - nlserver BadgerFishToXML
---

# DOMDocument

An XML document in the DOM model. Parse, load, build and serialize XML.

```js
new DOMDocument(rootName[, namespaceURI])
```

Creates a document with a root element of this name. `namespaceURI` defaults to empty.

A document is also a [DOMNode](DOMNode.md), so it has the node properties and methods. To choose between DOM and E4X, see [XML in scripts](guide-xml.md).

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

## Create a document (static methods)

These three are **static**. Call them on the class `DOMDocument`, not on a document: `DOMDocument.fromXMLString(text)`, `DOMDocument.fromJXON(object)`, `DOMDocument.load(path)`.

### DOMDocument.fromXMLString (static)

```js
DOMDocument.fromXMLString(xml)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xml` | string | yes |  | XML text. Invalid XML throws an exception. |

**Returns:** null or DOMDocument. The new document.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### DOMDocument.fromJXON (static)

```js
DOMDocument.fromJXON(obj)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `obj` | any | yes |  | A JavaScript object with exactly one property. Its name becomes the root element. |

**Returns:** null or DOMDocument. The new document.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The object follows the BadgerFish convention, in Adobe's variant:

| In the object | In the XML |
|---|---|
| string, number, boolean or Date | attribute |
| object | child element |
| array of objects | one child element for each item |
| property named `$` with a string | text content of the element |

```js
var doc = DOMDocument.fromJXON({
  delivery: {
    label: "Newsletter",
    target: [ { email: "ann@example.com" }, { email: "bob@example.com" } ],
    note: { $: "Sent weekly" }
  }
});
logInfo(doc.toXMLString(true));
```

> **Trap:** write attributes without `@`. This differs from standard BadgerFish. According to the server binary, `$` sets text only when its value is a string. `null` and `undefined` values throw. Array items that are not objects are skipped. An argument that is not an object, or that has more than one top property, gives an empty document.

Functions that take an XML document or element often accept a JXON object directly.

### DOMDocument.load (static)

```js
DOMDocument.load(path[, allowEmpty])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `path` | string | yes |  | Full path of the file on the application server. |
| `allowEmpty` | boolean | no | `false` | `true` does not throw for an empty file. |

**Returns:** null or DOMDocument. The new document. An unreadable file or invalid XML throws an exception.  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Check `new File(path).exists` first if the file may be missing. See [File](File.md).

## Root element

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `documentElement` | DOMElement or null | read-only | official, used by Adobe | The root element. |
| `root` | DOMElement | read-only | official, used by Adobe | Same as `documentElement`. |
| `documentURI` | string | read/write | official | URI of the document. The official docs call it the namespace URI. |

## Create nodes

A new node belongs to the document but is not in the tree yet. Add it with `appendChild` or `insertBefore`.

### createElement

```js
document.createElement(tagName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tagName` | string | yes |  | Element name. |

**Returns:** null or DOMElement. The new element.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### createElementNS

```js
document.createElementNS(namespaceURI, qualifiedName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |
| `qualifiedName` | string | yes |  | Name, with a prefix if you need one. |

**Returns:** null or DOMElement. The new element.  
**Evidence:** official documentation, server binary

### createTextNode

```js
document.createTextNode(data)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `data` | string | yes |  | Text of the node. |

**Returns:** null or DOMCharacterData. The new text node, see [DOMCharacterData](DOMCharacterData.md).  
**Evidence:** official documentation, server binary

### createCDATASection

```js
document.createCDATASection(data)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `data` | string | yes |  | Text of the node. |

**Returns:** null or DOMCharacterData. The new CDATA node.  
**Evidence:** official documentation, server binary

### createComment

```js
document.createComment(data)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `data` | string | yes |  | Text of the comment. |

**Returns:** null or DOMCharacterData. The new comment node.  
**Evidence:** official documentation, server binary

### createProcessingInstruction

```js
document.createProcessingInstruction(target, data)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `target` | string | yes |  | Name of the instruction. |
| `data` | string | yes |  | Content of the instruction. |

**Returns:** DOMNode. The new node.  
**Evidence:** official documentation, server binary

### createEntityReference

```js
document.createEntityReference(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Name of the entity. |

**Returns:** DOMNode. The new node.  
**Evidence:** official documentation, server binary

## Search

### getElementsByTagName

```js
document.getElementsByTagName(tagName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `tagName` | string | yes |  | Element name. |

**Returns:** array. A JavaScript array of all matching elements in the document.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Each call builds a new array. Keep it in a variable.

### getElementsByTagNameNS

```js
document.getElementsByTagNameNS(namespaceURI, localName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |
| `localName` | string | yes |  | Name without prefix. |

**Returns:** array. A JavaScript array of matching elements.  
**Evidence:** official documentation, server binary

### getElementById

```js
document.getElementById(elementId)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `elementId` | string | yes |  | Value of an ID attribute. Case matters. |

**Returns:** null or DOMElement. The element, or `null`.  
**Evidence:** official documentation, server binary

The official docs speak of an ID. To declare which attribute is an ID, use `setIdAttribute` on [DOMElement](DOMElement.md).

## Change the document

### importNode

```js
document.importNode(node, deep)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `node` | object | yes |  | An element, attribute, text or other DOM node from another document. A JXON object is not accepted. |
| `deep` | boolean | yes |  | `true` copies the children too. |

**Returns:** DOMNode. A copy of the node that belongs to this document.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

> **Trap:** you cannot append a node from another document. It throws. Import it first, then append the copy.

### renameNode

```js
document.renameNode(node, namespaceURI, qualifiedName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `node` | object | yes |  | Element or attribute. |
| `namespaceURI` | string | yes |  | New namespace URI. Use `""` for none. |
| `qualifiedName` | string | yes |  | New name. |

**Returns:** DOMNode. The renamed node. It can be a new node, so use the returned value.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### normalizeDocument

```js
document.normalizeDocument()
```

**Returns:** nothing.  
**Evidence:** official documentation, server binary

Merges adjacent text nodes and replaces entity references.

## Serialize

### toXMLString

```js
document.toXMLString([format])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `format` | boolean | no | `false` | `true` formats the output for reading. |

**Returns:** string. The document as text, with the XML declaration.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The [DOMElement](DOMElement.md) method of the same name leaves out the XML declaration.

## Examples

Build a document for `xtk.session.Write`:

```js
var doc = new DOMDocument("recipient");
var root = doc.documentElement;
root.setAttribute("xtkschema", "nms:recipient");
root.setAttribute("_key", "@email");
root.setAttribute("email", "ann@example.com");
root.setAttribute("lastName", "Smith");
NLWS.xtkSession.Write(doc);
```

Copy a parsed element into another document:

```js
var source = DOMDocument.fromXMLString('<option retry="true"/>');
var doc = new DOMDocument("settings");
var copy = doc.importNode(source.root, true);
doc.root.appendChild(copy);
logInfo(doc.toXMLString());
```

## See also

[DOMElement](DOMElement.md), [DOMNode](DOMNode.md), [XML in scripts](guide-xml.md)

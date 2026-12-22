---
id: DOMNode
title: "DOMNode"
kind: class
build: "7 (9421)"
summary: "The base of all DOM objects. Walk, compare and change the XML tree."
apis: [DOMNode.release, DOMNode.insertBefore, DOMNode.replaceChild, DOMNode.appendChild, DOMNode.removeChild, DOMNode.hasChildNodes, DOMNode.cloneNode, DOMNode.normalize, DOMNode.hasAttributes, DOMNode.isSameNode, DOMNode.isDefaultNamespace, DOMNode.lookupNamespaceURI, DOMNode.isEqualNode, DOMNode.nodeName, DOMNode.nodeValue, DOMNode.nodeType, DOMNode.parentNode, DOMNode.childNodes, DOMNode.firstChild, DOMNode.lastChild, DOMNode.previousSibling, DOMNode.nextSibling, DOMNode.attributes, DOMNode.namespaceURI, DOMNode.prefix, DOMNode.localName, DOMNode.baseURI, DOMNode.textContent, DOMNode.ownerDocument]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/lineConnector-v2.js:1645
  - datakit/nms/eng/js/dbindexRenaming.js:123
  - nlserver ObjectToNode
  - nlserver JS_CDOMNode_release
---

# DOMNode

The base of all DOM objects. Walk, compare and change the XML tree.

Documents, elements, attributes and text nodes are all nodes. You get them from a [DOMDocument](DOMDocument.md). The methods for attributes and child elements by name are on [DOMElement](DOMElement.md), and they are usually easier.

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
| `nodeName` | string | read-only | official | Qualified name. It depends on the node type. |
| `nodeValue` | string | read/write | official | Value of the node. It depends on the node type. |
| `nodeType` | number | read-only | official | Node type, see the table below. |
| `textContent` | string | read/write | official, used by Adobe | Text content of the node. |
| `localName` | string | read-only | official | Name without the prefix. |
| `prefix` | string | read/write | official | Namespace prefix, or an empty string. |
| `namespaceURI` | string | read-only | official | Namespace URI. |
| `baseURI` | string | read-only | official | Base URI. |
| `parentNode` | DOMNode or null | read-only | official | Parent node. |
| `childNodes` | array | read-only | official | Child nodes, including text and comments. |
| `firstChild` | DOMNode or null | read-only | official, used by Adobe | First child. |
| `lastChild` | DOMNode or null | read-only | official | Last child. |
| `previousSibling` | DOMNode or null | read-only | official | Node before this one. |
| `nextSibling` | DOMNode or null | read-only | official, used by Adobe | Node after this one. |
| `attributes` | array or null | read-only | official | Attributes of an element, as [DOMAttr](DOMAttr.md) objects. `null` for other nodes. |
| `ownerDocument` | DOMDocument | read-only | official, used by Adobe | Document of the node. |

The types come from the official docs. `childNodes` and `attributes` are JavaScript arrays, not a DOM `NodeList`. Each access builds a new array, so keep it in a variable.

| `nodeType` | Node |
|---|---|
| 1 | element |
| 2 | attribute |
| 3 | text |
| 4 | CDATA |
| 5 | entity reference |
| 6 | entity |
| 7 | processing instruction |
| 8 | comment |
| 9 | document |
| 10 | document type |
| 11 | document fragment |
| 12 | notation |

> **Trap:** `firstChild` and `nextSibling` return any node, including text. To loop over child elements only, use `getElements()` on [DOMElement](DOMElement.md).

> **Trap:** these properties do not exist on E4X values. A comment in Adobe's code reports that a `firstChild` loop on E4X never ends.

## Change the tree

A node from another document cannot be inserted. Copy it first with `importNode` on [DOMDocument](DOMDocument.md). According to the server binary, `appendChild` also accepts a JXON object.

### appendChild

```js
node.appendChild(newChild)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `newChild` | object | yes |  | Node to add as last child. |

**Returns:** DOMNode. The appended node.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### insertBefore

```js
node.insertBefore(newChild, refChild)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `newChild` | DOMNode | yes |  | Node to insert. |
| `refChild` | DOMNode | yes |  | Child that will follow the new node. |

**Returns:** DOMNode. The inserted node.  
**Evidence:** official documentation, server binary

### replaceChild

```js
node.replaceChild(newChild, oldChild)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `newChild` | DOMNode | yes |  | Node to insert. |
| `oldChild` | DOMNode | yes |  | Child to replace. |

**Returns:** DOMNode. The official docs say it returns the replaced node.  
**Evidence:** official documentation, server binary

### removeChild

```js
node.removeChild(oldChild)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `oldChild` | object | yes |  | Child to remove. |

**Returns:** DOMNode. The removed node.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### cloneNode

```js
node.cloneNode(deep)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `deep` | boolean | yes |  | `true` copies the children too. The argument is required. |

**Returns:** DOMNode. The copy. It is not in the tree.  
**Evidence:** **undocumented**, server binary

Undocumented, so test before you rely on it.

### normalize

```js
node.normalize()
```

**Returns:** nothing.  
**Evidence:** official documentation, server binary

Merges adjacent text nodes and deletes empty ones.

### release

```js
node.release()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Undocumented, so test before you rely on it. According to the server binary, it frees a node that has no parent and throws for a node that has one. Do not use the node afterwards.

## Test and compare

### hasChildNodes

```js
node.hasChildNodes()
```

**Returns:** boolean. `true` if the node has at least one child.  
**Evidence:** official documentation, server binary

### hasAttributes

```js
node.hasAttributes()
```

**Returns:** boolean. `true` if the node has at least one attribute.  
**Evidence:** official documentation, server binary

### isSameNode

```js
node.isSameNode(other)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `other` | object | yes |  | Node to compare. |

**Returns:** boolean. `true` if both refer to the same node.  
**Evidence:** official documentation, server binary

> **Trap:** do not compare nodes with `==` or `===`. The official docs say these do not work. Use `isSameNode`.

### isEqualNode

```js
node.isEqualNode(other)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `other` | object | yes |  | Node to compare. |

**Returns:** boolean. `true` if type, names, value, attributes and children are equal.  
**Evidence:** official documentation, server binary

Call `normalize` on both nodes first, because split text nodes can change the result.

## Namespaces

### lookupNamespaceURI

```js
node.lookupNamespaceURI(prefix)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `prefix` | string | yes |  | Namespace prefix. |

**Returns:** string. The URI, or an empty string if the prefix is unknown.  
**Evidence:** official documentation, server binary

### isDefaultNamespace

```js
node.isDefaultNamespace(namespaceURI)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `namespaceURI` | string | yes |  | Namespace URI. |

**Returns:** boolean. `true` if this is the default namespace.  
**Evidence:** official documentation, server binary

## Examples

Loop over the children and remove the comments:

```js
var doc = DOMDocument.fromXMLString("<list><!-- old --><item/></list>");
var nodes = doc.root.childNodes;
for each (var node in nodes) {
  if (node.nodeType == 8)
    doc.root.removeChild(node);
}
logInfo(doc.root.toXMLString());
```

Insert an element at the start:

```js
var doc = DOMDocument.fromXMLString('<list><item id="2"/></list>');
var item = doc.createElement("item");
item.setAttribute("id", "1");
doc.root.insertBefore(item, doc.root.firstChild);
```

## See also

[DOMDocument](DOMDocument.md), [DOMElement](DOMElement.md), [XML in scripts](guide-xml.md)

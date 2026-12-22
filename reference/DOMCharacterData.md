---
id: DOMCharacterData
title: "DOMCharacterData"
kind: class
build: "7 (9421)"
summary: "Text, CDATA and comment nodes, with methods to edit their text."
apis: [DOMCharacterData.substringData, DOMCharacterData.appendData, DOMCharacterData.insertData, DOMCharacterData.deleteData, DOMCharacterData.replaceData, DOMCharacterData.data, DOMCharacterData.length]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - nlserver JS_CDOMCharacterData_substringData
---

# DOMCharacterData

Text, CDATA and comment nodes, with methods to edit their text.

You get these nodes from `createTextNode`, `createCDATASection` and `createComment` on [DOMDocument](DOMDocument.md), or from the children of a parsed document. For the text of an element, `textContent` is usually enough.

Positions start at 0.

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
| `data` | string | read/write | official | Text of the node. |
| `length` | number | read-only | official | Number of characters. |

## Methods

### substringData

```js
textNode.substringData(offset, count)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `offset` | number | yes |  | Position of the first character. |
| `count` | number | yes |  | Number of characters. |

**Returns:** string. The extracted text.  
**Evidence:** official documentation, server binary

### appendData

```js
textNode.appendData(text)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | Text to add at the end. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### insertData

```js
textNode.insertData(offset, text)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `offset` | number | yes |  | Position to insert at. |
| `text` | string | yes |  | Text to insert. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### deleteData

```js
textNode.deleteData(offset, count)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `offset` | number | yes |  | Position of the first character to delete. |
| `count` | number | yes |  | Number of characters to delete. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### replaceData

```js
textNode.replaceData(offset, count, text)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `offset` | number | yes |  | Position of the first character to replace. |
| `count` | number | yes |  | Number of characters to replace. |
| `text` | string | yes |  | New text. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

## Examples

```js
var doc = new DOMDocument("message");
var text = doc.createTextNode("Hello world");
doc.root.appendChild(text);
text.replaceData(6, 5, "Ann");
logInfo(text.data);
```

## See also

[DOMNode](DOMNode.md), [DOMDocument](DOMDocument.md)

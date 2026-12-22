---
id: guide-xml
title: "XML in scripts, E4X and DOM"
kind: guide
build: "7 (9421)"
summary: "How to tell E4X from DOM, convert between them, and do the common XML operations in each."
tested_live: false
sources:
  - official 2017 reference article Using XML
  - official 2017 reference article E4X Migration guide
  - datakit/crm/eng/js/connectorDataMgt.js:1558
  - datakit/nms/eng/js/lineConnector.js:97
  - datakit/nms/eng/package/webAnalytics.xml:301
  - nlserver ObjectToNode
---

# XML in scripts, E4X and DOM

How to tell E4X from DOM, convert between them, and do the common XML operations in each.

Server scripts have two kinds of XML objects.

- **E4X** is XML built into the JavaScript language: you write `<a/>` in the code and read `x.@name`.
- **DOM** is a set of objects with methods: [DOMDocument](DOMDocument.md), [DOMElement](DOMElement.md) and [DOMNode](DOMNode.md).

The official migration guide says DOM replaces E4X. Adobe's shipped code still uses both. For new code, use DOM. In old code, find out which one you have before you change it.

## Which one do I have?

Test with `typeof`. An E4X value gives `"xml"`. A DOM object does not. Adobe's code uses this test:

```js
function getEmail(recipient) {
  if (typeof recipient == "xml")
    return recipient.@email.toString();
  return recipient.getAttribute("email");
}
```

Do not test with `toXMLString`: both kinds have it.

The source of the value usually tells you:

| Source | Kind |
|---|---|
| XML written in the code, `new XML(text)` | E4X |
| `xtk.queryDef`, `nms.recipient` and other `namespace.schema` calls | E4X |
| `NLWS.xtkQueryDef`, `NLWS.nmsRecipient` and other `NLWS` calls | DOM |
| `DOMDocument.fromXMLString`, `fromJXON`, `load` | DOM |
| `entity.toXML()` | E4X |
| `entity.toDocument()` | DOM |

Some places need a setting to get DOM, according to the official migration guide:

- A SOAP method written in JavaScript: add `dom="true"` to the method in the schema.
- A JavaScript connector: define `function isDOM() { return true; }`.
- Content management: turn on the DOM option of the publication template.

## Convert

E4X to DOM:

```js
var e4x = <recipient email="ann@example.com"/>;
var doc = DOMDocument.fromXMLString(e4x.toXMLString());
logInfo(doc.root.getAttribute("email"));
```

DOM to E4X:

```js
var doc = DOMDocument.fromXMLString('<recipient email="ann@example.com"/>');
var e4x = new XML(doc.root.toXMLString());
logInfo(e4x.@email);
```

> **Trap:** convert an element, not a whole document. `doc.toXMLString()` adds the XML declaration, which `new XML()` does not accept as part of a value. Use `doc.root.toXMLString()`.

> **Trap:** do not pass E4X to DOM methods such as `appendChild` or `importNode`. Convert it first.

## JXON

JXON is a plain JavaScript object that stands for XML. Use it only to create XML. `NLWS` calls accept it directly. The rules are on [DOMDocument](DOMDocument.md), under `fromJXON`.

E4X:

```js
var query = xtk.queryDef.create(
  <queryDef schema="nms:recipient" operation="getIfExists">
    <select><node expr="@id"/></select>
    <where><condition expr="@email = 'ann@example.com'"/></where>
  </queryDef>);
logInfo(query.ExecuteQuery().@id);
```

JXON and DOM:

```js
var query = NLWS.xtkQueryDef.create({
  queryDef: {
    schema: "nms:recipient", operation: "getIfExists",
    select: { node: { expr: "@id" } },
    where: { condition: { expr: "@email = 'ann@example.com'" } }
  }
});
logInfo(query.ExecuteQuery().getAttribute("id"));
```

## Common operations

In this table, `x` is an E4X element and `e` is a DOM element.

| Task | E4X | DOM |
|---|---|---|
| Parse text | `new XML(text)` | `DOMDocument.fromXMLString(text).root` |
| Element name | `x.localName()` | `e.tagName` |
| Read an attribute | `x.@email` | `e.getAttribute("email")` or `e.$email` |
| Name with a hyphen | `x.@["recipient-id"]` | `e["$recipient-id"]` |
| Write an attribute | `x.@email = v` | `e.setAttribute("email", v)` |
| Attribute exists | `x.@email.length() > 0` | `e.hasAttribute("email")` |
| Remove an attribute | `delete x.@email` | `e.removeAttribute("email")` |
| Number | `Number(x.@count)` | `e.getNumberValue("@count")` |
| All child elements | `x.*` | `e.getElements()` |
| Children by name | `x.node` | `e.getElements("node")` |
| First child by name | `x.node[0]` | `e.getFirstElement("node")` |
| Child by attribute | `x.node.(@name == "a")` | `e.getFirstElement("node", "name", "a")` |
| Count children | `x.node.length()` | `e.getElements("node").length` |
| Deeper levels | `x..node` | `e.getElementsByTagName("node")`, see note |
| Text of a child | `x.label.toString()` | `e.getFirstElement("label").textContent` |
| Add a child | `x.appendChild(<node/>)` | `e.appendChild(e.ownerDocument.createElement("node"))` |
| Remove a child | `delete x.node[0]` | `e.removeChild(child)` |
| Copy | `x.copy()` | `e.cloneNode(true)` |
| To text | `x.toXMLString()` | `e.toXMLString()` |

Note: on a document, `getElementsByTagName` finds elements at any level. On an element, the official docs only say child elements.

## Loop over children

E4X:

```js
var list = new XML('<list><item id="1"/><item id="2"/></list>');
for each (var item in list.item)
  logInfo(item.@id);
```

DOM:

```js
var list = DOMDocument.fromXMLString('<list><item id="1"/><item id="2"/></list>').root;
var items = list.getElements("item");
for each (var item in items)
  logInfo(item.getAttribute("id"));
```

## Traps when you migrate

- An E4X attribute is an XML value, not a string. Use `String(x.@name)` when a string is needed.
- A missing DOM attribute gives an empty string. A missing DOM child gives `null`: test it before you use it.
- DOM lists are JavaScript arrays: use `length`, not `length()`.
- `firstChild` can be a text node. Use `getElements()` to visit elements.
- Multiline strings written as XML must become normal strings joined with `+` and `\n`.

## See also

[DOMDocument](DOMDocument.md), [DOMElement](DOMElement.md), [xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md)

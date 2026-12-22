---
id: output-functions
title: "Template output functions"
kind: function
build: "7 (9421)"
summary: "Add text to the output that a template script produces, and capture part of the output in a delivery."
apis: [write,  .writeln,  .writeraw,  .startBuffering,  .stopBuffering,  .patchAttribute]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - datakit/crm/eng/package/lead.xml:5634
  - datakit/nms/eng/xsl/webForm.xsl:238
  - nlserver JS_write
  - nlserver JS_writeln
  - nlserver JS_DocumentWriteAndEscapeXml
  - nlserver JSTDeliveryDocument::VStartBuffering
  - nlserver JSTDeliveryDocument::VPatchAttribute
---

# Template output functions

Add text to the output that a template script produces, and capture part of the output in a delivery.

A JSSP, web app page or personalized message produces text. These functions add to that text from inside script code. Adobe does not document them: test before you rely on them.

To write to a file, use the methods of [File](File.md), not these functions.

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
| Delivery message (MTA, mirror page) | yes |  |
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

The functions exist everywhere, but `startBuffering`, `stopBuffering` and `patchAttribute` work only while a delivery's content is personalized. Elsewhere they raise an error.

## Writing

In a JSSP or web app, the text goes to the page. In a message, it becomes part of the content. Nothing is escaped: escape values yourself.

### write
```js
write(text)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | The text to add. |

**Returns:** nothing. No value.  
**Evidence:** **undocumented**, server binary

In templates that build OpenDocument or PDF files, `write` escapes XML characters.

### writeln
```js
writeln(text[, styleName])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | The text to add, followed by a line break (CR LF). |
| `styleName` | string | no |  | Only in OpenDocument or PDF templates: the paragraph style. |

**Returns:** nothing. No value.  
**Evidence:** **undocumented**, server binary

Elsewhere, passing a second argument raises an error. In OpenDocument or PDF templates, `writeln` adds a new paragraph instead of a line break.

### writeraw
```js
writeraw(text)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | The text to add. |

**Returns:** nothing. No value.  
**Evidence:** **undocumented**, server binary

Adds the text as it is. It differs from `write` only in OpenDocument or PDF templates.

## Capturing output in a delivery

### startBuffering
```js
startBuffering()
```

**Returns:** nothing. No value.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

From now on, output goes to a buffer instead of the message. Buffers do not nest.

### stopBuffering
```js
stopBuffering()
```

**Returns:** string. The captured text.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Returns the buffer, empties it, and sends output to the message again. Adobe's code uses the pair to put an included block into a variable.

## Web forms

### patchAttribute
```js
patchAttribute(condition)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `condition` | boolean | yes |  | A true or false value. |

**Returns:** nothing. No value.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's form generator uses it to preselect options. It changes the output written just before it, which must end with an attribute name that starts with `_`, such as `_selected="`. Depending on the condition, the attribute is either removed or kept without the `_`. Otherwise it raises an error.

Which value of `condition` keeps the attribute is not confirmed: the reading of the server binary does not match what Adobe's template suggests. Do not use it in your own code. Write the attribute yourself with an `if`.

## Examples

Build a list in a JSSP:

```js
var colors = ["red", "green"];
write("<ul>");
for (var i = 0; i < colors.length; i++)
  writeln("<li>" + escapeXmlStr(colors[i]) + "</li>");
write("</ul>");
```

Capture part of a message:

```js
startBuffering();
write("Hello ");
write("World");
var greeting = stopBuffering();
write(greeting.toUpperCase());
```

## See also

[Escaping functions](escaping-functions.md), [File](File.md)

---
id: xslt-functions
title: "XSLT functions"
kind: function
build: "7 (9421)"
summary: "Transform XML with XSL style sheets and apply XML difference documents."
apis: [applyXsl, applyXslFromFile, applyXslFromStyleSheet, applyXmlDiff]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/interaction.js:2969
  - datakit/nms/eng/package/core.xml:5367
  - datakit/nms/eng/package/sample/workflowExamples.xml:517
  - nlserver JS_JSTDocument_applyXsl
  - nlserver JS_JSTDocument_applyXslFromStyleSheet
  - nlserver JS_JSTDocument_applyXmlDiff
---

# XSLT functions

Transform XML with XSL style sheets and apply XML difference documents.

The result of an XSL transformation is a string. It can be XML, HTML or plain text, depending on the style sheet.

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

## Functions

### applyXsl

```js
applyXsl(xslName, xml)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xslName` | string | yes |  | Name of a style sheet stored in the database (schema `xtk:xslt`), such as `"cus:report.xsl"`. |
| `xml` | XML or XML string | yes |  | The document, as an `XML` object or an XML string. |

**Returns:** string. The result of the transformation.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

An unknown style sheet or invalid XML throws an exception.

### applyXslFromFile

```js
applyXslFromFile(xslName, filename)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xslName` | string | yes |  | Name of the stored style sheet. |
| `filename` | string | yes |  | Full path of the XML file on the server. |

**Returns:** string. The result of the transformation.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

According to the server binary, this call does not check the file access right. Still use a directory that your scripts are allowed to use.

### applyXslFromStyleSheet

```js
applyXslFromStyleSheet(stylesheet, xml)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `stylesheet` | XML or XML string | yes |  | The XSL style sheet itself, as an `XML` object or a string. |
| `xml` | XML or XML string | yes |  | The document, as an `XML` object or a string. |

**Returns:** string. The result of the transformation.  
**Evidence:** **undocumented**, server binary

Use it when the style sheet is not stored in the database. Undocumented: test before you rely on it.

### applyXmlDiff

```js
applyXmlDiff(schemaName, firstDocument, secondDocument)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaName` | string | yes |  | Schema that describes the documents, such as `"nms:recipient"`. It tells the server which elements match. |
| `firstDocument` | XML or DOMDocument | yes |  | XML document. Which of the two is the base and which is the difference is not confirmed. |
| `secondDocument` | XML or DOMDocument | yes |  | The other XML document. |

**Returns:** XML element. The root element of the resulting document.  
**Evidence:** **undocumented**, server binary

Undocumented, and no use was found in Adobe's code: test both argument orders on sample data before you rely on it.

## Examples

Build an HTML email body from XML:

```js
var source = '<contacts><contact email="ann@example.com"/></contacts>';
var html = applyXsl("cus:contactReport.xsl", source);
logInfo(html);
```

Use a style sheet held in the script:

```js
var sheet = '<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">'
  + '<xsl:output method="text"/>'
  + '<xsl:template match="/"><xsl:value-of select="count(//contact)"/></xsl:template>'
  + '</xsl:stylesheet>';
var count = applyXslFromStyleSheet(sheet, '<contacts><contact/><contact/></contacts>');
logInfo(count);
```

## See also

[Template functions](template-functions.md), [File functions](file-functions.md)

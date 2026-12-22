---
id: ncm-publishing
title: "ncm:publishing"
kind: soap
build: "7 (9421)"
summary: "Transforms content with XSLT or JavaScript and generates the output of publication templates."
apis: [ncm:publishing#TransformXSLT, ncm:publishing#CheckXSLT, ncm:publishing#TransformJavaScript, ncm:publishing#TransformJavaScriptDOM, ncm:publishing#CheckJavaScript, ncm:publishing#Transform, ncm:publishing#TransformFromId, ncm:publishing#GenerateFromSel, ncm:publishing#GenerateFromId, ncm:publishing#GenerateForDelivery, ncm:publishing#LoadContent]
tested_live: false
sources:
  - official 2017 reference
  - datakit/ncm/eng/schema/publishing.xml
---

# ncm:publishing

Transforms content with XSLT or JavaScript and generates the output of publication templates.

`ncm:publishing` stores publication templates. Each template holds transformation templates (`model`) that render with XSL or JavaScript. No use of these methods was found in Adobe's code, so details beyond the schema are not confirmed.

## Transform with source code

### TransformXSLT

```js
ncm.publishing.TransformXSLT(source, namespace, format, contentId)
```

| Parameter | Type | Description |
|---|---|---|
| `source` | string | XSLT stylesheet content |
| `namespace` | string | Namespace used for relative xsl:import directives |
| `format` | string | Output format |
| `contentId` | primarykey | Content identifier |

**Returns:** `result` (string): Transformation result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Applies the style sheet that you pass to a content record.

### CheckXSLT

```js
ncm.publishing.CheckXSLT(source, namespace)
```

| Parameter | Type | Description |
|---|---|---|
| `source` | string | XSLT stylesheet content |
| `namespace` | string | Namespace used for relative xsl:import directives |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Checks a style sheet. It returns no value.

### TransformJavaScript

```js
ncm.publishing.TransformJavaScript(source, format, contentId)
```

| Parameter | Type | Description |
|---|---|---|
| `source` | string | JavaScript source |
| `format` | string | Output format |
| `contentId` | primarykey | Content identifier |

**Returns:** `result` (string): Transformation result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Runs the JavaScript that you pass to transform a content record.

> **Trap:** `source` is executed as code. Never build it from user input.

### TransformJavaScriptDOM

```js
ncm.publishing.TransformJavaScriptDOM(source, format, contentId)
```

| Parameter | Type | Description |
|---|---|---|
| `source` | string | JavaScript source |
| `format` | string | Output format |
| `contentId` | primarykey | Content identifier |

**Returns:** `result` (string): Transformation result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Has the same arguments as `TransformJavaScript`. Adobe gives both the same description. The name suggests that the script works with DOM objects, but this is not confirmed.

### CheckJavaScript

```js
ncm.publishing.CheckJavaScript(source, schema)
```

| Parameter | Type | Description |
|---|---|---|
| `source` | string | Content of JavaScript code |
| `schema` | string | Associated schema |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Checks a JavaScript transformation. It returns no value.

## Transform with a publication template

### Transform

```js
ncm.publishing.Transform(publishingId, modelName, content)
```

| Parameter | Type | Description |
|---|---|---|
| `publishingId` | string | Identifier of publication template |
| `modelName` | string | Name of transformation template |
| `content` | XML element | Content data to transform |

**Returns:** an array with `format` (string): Output format, `result` (string): Transformation result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Transforms content that you pass as an XML element.

### TransformFromId

```js
ncm.publishing.TransformFromId(publishingId, modelName, contentId)
```

| Parameter | Type | Description |
|---|---|---|
| `publishingId` | string | Identifier of publication template |
| `modelName` | string | Name of transformation template |
| `contentId` | primarykey | Content identifier |

**Returns:** an array with `format` (string): Output format, `result` (string): Transformation result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Like `Transform`, but reads the content from its identifier.

## Generate files and deliveries

### GenerateFromSel

```js
ncm.publishing.GenerateFromSel(contentList)
```

| Parameter | Type | Description |
|---|---|---|
| `contentList` | XML element | Selecting of content(s) to generate |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Generates and publishes several contents.

### GenerateFromId

```js
ncm.publishing.GenerateFromId(id, publishingDir)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Content identifier |
| `publishingDir` | string | Publication folder |

**Returns:** `outputFiles` (string): List of generated files.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Generates and publishes one content into a folder.

### GenerateForDelivery

```js
ncm.publishing.GenerateForDelivery(contentId, scenarioId)
```

| Parameter | Type | Description |
|---|---|---|
| `contentId` | primarykey | Content identifier |
| `scenarioId` | string | Identifier of delivery template |

**Returns:** `result` (XML document): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Generates content for a delivery template.

### LoadContent

```js
ncm.publishing.LoadContent(pkList)
```

| Parameter | Type | Description |
|---|---|---|
| `pkList` | primarykeylist | Primary keys |

**Returns:** `result` (XML document): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Loads content from a list of identifiers.

## Examples

```js
var contentId = "1234";
var result = ncm.publishing.TransformFromId("cus:newsletter", "html", contentId);
var format = result[0];
var html = result[1];
```

The identifier and template name above are placeholders. The accepted form of `publishingId` is not confirmed.

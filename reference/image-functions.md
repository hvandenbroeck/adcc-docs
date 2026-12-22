---
id: image-functions
title: "Image functions"
kind: function
build: "7 (9421)"
summary: "Get the URL or the HTML tag of a public resource image."
apis: [getImage, generateImgTag, getImageUrl]
available_in: see each entry
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/xsl/form/web-core.xsl:2362
  - datakit/crm/eng/package/lead.xml:5689
  - nlserver JS_getImageUrl
  - nlserver JS_generateImgTag
  - nlserver JS_DocumentGetImage
---

# Image functions

Get the URL or the HTML tag of a public resource image.

Public resources are the files under **Public resources** in the console. They must be published on the server that visitors reach.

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
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

> **Conflict:** the official docs also list message personalization for `getImageUrl` and `generateImgTag`. According to the server binary, they do not exist there.

## Functions

### getImageUrl

```js
getImageUrl(idOrName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `idOrName` | string | yes |  | ID of the resource, or its internal name. A whole number is read as an ID. |

**Returns:** string. The public URL of the resource.  
**Available in:** every context except message sending  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Adobe's code checks that the ID is set and not `0` before the call. The result for a missing resource is not confirmed.

### generateImgTag

```js
generateImgTag(id)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `id` | string | yes |  | ID of the resource. A value that is not a number throws. |

**Returns:** string. An HTML `<img>` tag with the URL, and the size and alternative text of the resource.  
**Available in:** every context except message sending  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Write the result without escaping (`<%==`).

### getImage

```js
getImage(path)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `path` | string | yes |  | Name or path of the image file. |

**Returns:** nothing.  
**Available in:** every context  
**Evidence:** **undocumented**, server binary

Undocumented, and no use was found in Adobe's code: test before you rely on it. According to the server binary, it is made for documents that are built from a template. It registers the file as a resource of the document and writes `Pictures/` plus the file name into the output.

## Examples

Show a resource only when one is set (JSSP):

```js
var imageId = parseInt(request.getParameter("imageId"), 10);
if (imageId > 0)
  document.write(generateImgTag(imageId));
```

## See also

[servlet functions](servlet-functions.md)

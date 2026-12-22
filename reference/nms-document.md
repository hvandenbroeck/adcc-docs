---
id: nms-document
title: "nms:document"
kind: soap
build: "7 (9421)"
summary: "Methods that upload, download and publish the files of documents."
apis: [nms:document#GetServerFileName, nms:document#PostUpload, nms:document#PreDownload, nms:document#PostDownload, nms:document#WebPostUpload, nms:document#PublishIfNeeded, nms:document#PublishIfNeededFromId, nms:document#FilePublishing, nms:document#GetPublicFileResURL, nms:document#GetURL]
tested_live: false
sources:
  - datakit/nms/eng/schema/document.xml
  - datakit/xtk/eng/js/webApp.js:196
---

# nms:document

Methods that upload, download and publish the files of documents.

`nms:document` stores a file resource, on the server or in the database. Its methods match the file methods of [nms:asset](nms-asset.md) and [xtk:fileRes](xtk-fileRes.md).

Methods that are not static act on one resource object, for example one made with `nms.document.create(xml)`. In Adobe's code, `WebPostUpload` is the only one confirmed on `nms:document`. Test the others before you rely on them.

## Upload

### WebPostUpload

```js
document.WebPostUpload(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML document | Additional parameters. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Finishes the upload of a file sent from a web page. Adobe's web app code first gives the entity an id from `xtk.session.GetNewIds(1)`, then passes an empty `<params/>`.

### PostUpload

```js
document.PostUpload(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML document | Additional parameters. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Processes the file after an upload, according to the storage type.

## Download

### GetServerFileName

```js
document.GetServerFileName()
```

**Returns:** `serverFileName` (string): Full name of file on server (empty if file not found).  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Returns the full name of the file on the server. It copies the file to the upload folder if necessary. The result is empty when the file is not found.

### PreDownload

```js
document.PreDownload()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Prepares a download.

### PostDownload

```js
document.PostDownload()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Removes leftover files after a download.

### GetURL

```js
document.GetURL()
```

**Returns:** `url` (string).  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Returns the URL of the file.

## Publish

### PublishIfNeeded

```js
document.PublishIfNeeded()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Copies the file to the media servers if necessary.

### PublishIfNeededFromId

```js
nms.document.PublishIfNeededFromId(fileResId)
```

| Parameter | Type | Description |
|---|---|---|
| `fileResId` | string | File ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

The same, for a resource identified by id.

### FilePublishing

```js
nms.document.FilePublishing(fileList)
```

| Parameter | Type | Description |
|---|---|---|
| `fileList` | XML document (also returned) | List of files (name and md5) |

**Returns:** `fileList` (XML document): List of files (name and md5).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Publishes public resources on the front-end servers.

### GetPublicFileResURL

```js
nms.document.GetPublicFileResURL()
```

**Returns:** `url` (string).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Adobe describes it as the URL of the folder for public resources.

## See also

[nms:asset](nms-asset.md), [xtk:fileRes](xtk-fileRes.md)

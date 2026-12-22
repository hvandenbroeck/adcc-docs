---
id: xtk-fileRes
title: "xtk:fileRes methods"
kind: soap
build: "7 (9421)"
summary: "Stores uploaded files, publishes them and returns their server path or public URL."
apis: [xtk:fileRes#GetServerFileName, xtk:fileRes#PostUpload, xtk:fileRes#PreDownload, xtk:fileRes#PostDownload, xtk:fileRes#WebPostUpload, xtk:fileRes#PublishIfNeeded, xtk:fileRes#PublishIfNeededFromId, xtk:fileRes#FilePublishing, xtk:fileRes#GetPublicFileResURL, xtk:fileRes#GetURL]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/fileRes.xml
  - datakit/nms/eng/js/assetIntegration.js:96
  - datakit/nms/eng/package/campaign.xml:2245
  - datakit/xtk/eng/js/webApp.js:196
  - datakit/xtk/eng/form/fileRes.xml:5
---

# xtk:fileRes methods

Stores uploaded files, publishes them and returns their server path or public URL.

A file resource (`xtk:fileRes`) describes a file, such as an image or attachment, stored on the server or in the database.

Most methods work on one record. Build it with `xtk.fileRes.create(...)` from a query result or from new values. A query must select the file attributes, such as `@storageType`, `@fileName` and `@md5`.

## Use a stored file

### GetServerFileName

```js
fileRes.GetServerFileName()
```

**Returns:** `serverFileName` (string): Full name of file on server (empty if file not found).  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns the full path on the server. It first copies the file to the upload folder if needed. The result is empty when the file is not found.

### GetURL

```js
fileRes.GetURL()
```

**Returns:** `url` (string).  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns the public URL of the file.

## Upload and publish

### WebPostUpload

```js
fileRes.WebPostUpload(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML document | Additional parameters. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Finishes the storage of a file that was uploaded from a web page. Adobe's code passes `<params/>`.

### PostUpload

```js
fileRes.PostUpload(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML document | `formerFileName` is the old workspace name; `immediateSave="true"` saves at once. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

Processes the file after an upload.

### PublishIfNeeded

```js
fileRes.PublishIfNeeded()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Copies the file to the media servers if needed. Adobe's only caller runs it with administrator rights.

### PublishIfNeededFromId

```js
xtk.fileRes.PublishIfNeededFromId(fileResId)
```

| Parameter | Type | Description |
|---|---|---|
| `fileResId` | string | File ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

The same, by resource ID.

### FilePublishing

```js
xtk.fileRes.FilePublishing(fileList)
```

| Parameter | Type | Description |
|---|---|---|
| `fileList` | XML document (also returned) | List of files (name and md5) |

**Returns:** `fileList` (XML document): List of files (name and md5).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Publishes a list of public resources, given by name and MD5, on the frontal servers.

### GetPublicFileResURL

```js
xtk.fileRes.GetPublicFileResURL()
```

**Returns:** `url` (string).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the base URL of the public resources folder.

## Download

### PreDownload

```js
fileRes.PreDownload()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

Prepares a download. The console uses this with `PostDownload`.

### PostDownload

```js
fileRes.PostDownload()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Removes leftover files in the export and upload folders after a download.

## Examples

Get the URL of an existing resource:

```js
var record = xtk.queryDef.create(
  <queryDef schema="xtk:fileRes" operation="get">
    <select>
      <node expr="@id"/>
      <node expr="@storageType"/>
      <node expr="@fileName"/>
      <node expr="@md5"/>
    </select>
    <where><condition expr="@id = 4216"/></where>
  </queryDef>).ExecuteQuery();

var fileRes = xtk.fileRes.create(record);
fileRes.PublishIfNeeded();
logInfo(fileRes.GetURL());
```

## See also

[File](File.md), [nms:webApp methods](nms-webApp.md)

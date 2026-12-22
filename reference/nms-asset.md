---
id: nms-asset
title: "nms:asset"
kind: soap
build: "7 (9421)"
summary: "Methods that store, publish, lock and approve marketing resources."
apis: [nms:asset#GetServerFileName, nms:asset#PostUpload, nms:asset#PreDownload, nms:asset#PostDownload, nms:asset#WebPostUpload, nms:asset#PublishIfNeeded, nms:asset#PublishIfNeededFromId, nms:asset#FilePublishing, nms:asset#GetPublicFileResURL, nms:asset#GetURL, nms:asset#Lock, nms:asset#Unlock, nms:asset#StartValidation, nms:asset#Publication, nms:asset#Cancel, nms:asset#Validation, nms:asset#CheckValidationAccess]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/asset.xml
  - datakit/nms/eng/js/asset.js
  - datakit/nms/eng/package/mrm.xml:2572
  - datakit/xtk/eng/js/webApp.js:196
---

# nms:asset

Methods that store, publish, lock and approve marketing resources.

`nms:asset` stores a file resource, on the server or in the database. It is built on the template `xtk:fileRes`: see [xtk:fileRes](xtk-fileRes.md).

## Files

Methods that are not static act on one resource object. In Adobe's code, `WebPostUpload` is the only one of this group used on `nms:asset`. The others are used on `xtk:fileRes`, so test before you rely on them here.

### GetServerFileName

```js
asset.GetServerFileName()
```

**Returns:** `serverFileName` (string): Full name of file on server (empty if file not found).  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Copies the file to the upload folder if necessary and returns its full name. The result is empty when the file is not found.

### PostUpload

```js
asset.PostUpload(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML document | Additional parameters. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Processes the file after an upload, according to the storage type.

### WebPostUpload

```js
asset.WebPostUpload(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML document | Additional parameters. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Finishes the upload of a file sent from a web page. It also reads the code page and content type. Adobe's web app code passes an empty `<params/>`. It saves the entity afterwards when no parent document saves it.

### PreDownload

```js
asset.PreDownload()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Prepares a download.

### PostDownload

```js
asset.PostDownload()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Removes leftover files after a download.

### PublishIfNeeded

```js
asset.PublishIfNeeded()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Copies the file to the media servers if necessary.

### PublishIfNeededFromId

```js
nms.asset.PublishIfNeededFromId(fileResId)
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
nms.asset.FilePublishing(fileList)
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
nms.asset.GetPublicFileResURL()
```

**Returns:** `url` (string).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Adobe describes it as the URL of the folder for public resources.

### GetURL

```js
asset.GetURL()
```

**Returns:** `url` (string).  
**Call on:** a record of this schema (not static)  
**Evidence:** **undocumented**, schema

Returns the URL of the file.

## Locking

These methods check the access of the current operator against the resource owner. Without access they call `logError`, which throws.

### Lock

```js
nms.asset.Lock(assetId)
```

| Parameter | Type | Description |
|---|---|---|
| `assetId` | string | Resource identifier. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:asset.js`  
**Evidence:** official documentation, schema

Marks the resource as being edited by the current operator. It sets the expected check-in date seven days ahead and adds a log entry.

> **Trap:** `Lock` does not check whether another operator already holds the lock.

### Unlock

```js
nms.asset.Unlock(assetId)
```

| Parameter | Type | Description |
|---|---|---|
| `assetId` | string | Resource identifier. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:asset.js`  
**Evidence:** official documentation, schema

Removes the lock and adds a log entry.

## Approval and publication

> **Trap:** when the status of the resource does not allow the action, these methods do nothing and raise no error. Read the status afterwards.

### StartValidation

```js
nms.asset.StartValidation(assetId)
```

| Parameter | Type | Description |
|---|---|---|
| `assetId` | string | Resource identifier. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:asset.js`  
**Evidence:** official documentation, schema

Sends the resource for approval and wakes the workflow `assetMgt`. It works only if the resource is not locked and is in edition, approved, refused or published.

### Validation

```js
nms.asset.Validation(assetId, refused, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `assetId` | number | Id of the resource. |
| `refused` | boolean | `true` refuses, `false` approves. |
| `comment` | string | Comment saved in the validation log. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:asset.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Approves or refuses. According to the code, it accepts resources in edition and not locked, in process, pending approval, refused or approved.

### Publication

```js
nms.asset.Publication(assetId, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `assetId` | string | Resource identifier. |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:asset.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Starts the publication of an approved resource. Other statuses are ignored.

### Cancel

```js
nms.asset.Cancel(assetId, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `assetId` | string | Resource identifier. |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:asset.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Cancels a published, approved or refused resource and logs it.

### CheckValidationAccess

```js
nms.asset.CheckValidationAccess(validation, ownerId)
```

| Parameter | Type | Description |
|---|---|---|
| `validation` | XML element | The approval settings element of the resource, or `<empty/>` to check against the owner only. |
| `ownerId` | number | Identifier of the assignee (owner) |

**Returns:** `result` (boolean): Method return value (yes/no).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns whether the current operator can act on the resource.

## Examples

```js
var assetId = 1234;
var asset = xtk.queryDef.create(
  <queryDef schema="nms:asset" operation="get">
    <select><node expr="[@owner-id]"/></select>
    <where><condition expr={"@id = " + assetId}/></where>
  </queryDef>).ExecuteQuery();

if (nms.asset.CheckValidationAccess(<empty/>, asset.attribute("owner-id")))
  nms.asset.Validation(assetId, false, "Approved by script");
```

## See also

[nms:document](nms-document.md), [xtk:fileRes](xtk-fileRes.md)

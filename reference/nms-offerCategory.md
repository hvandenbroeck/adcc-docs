---
id: nms-offerCategory
title: "nms:offerCategory methods"
kind: soap
build: "7 (9421)"
summary: "Folder, rights, deployment and publishing methods on offer categories (nms:offerCategory)."
apis: [nms:offerCategory#LoadChildren, nms:offerCategory#LoadChildrenWithPath, nms:offerCategory#FindFirstAuthorized, nms:offerCategory#NewFolder, nms:offerCategory#MoveNode, nms:offerCategory#MoveSelection, nms:offerCategory#DropSelection, nms:offerCategory#HasFolderWriteRight, nms:offerCategory#CheckEntityWriteRight, nms:offerCategory#InheritParentFolderRights, nms:offerCategory#GetAccessInfo, nms:offerCategory#Deploy, nms:offerCategory#GoLive]
tested_live: false
sources:
  - datakit/nms/eng/schema/offerCategory.xml
  - datakit/nms/eng/srcSchema/offerCategory.xml
  - datakit/xtk/eng/js/folder.js:168
  - datakit/nms/eng/js/interaction.js:8989
---

# nms:offerCategory methods

Folder, rights, deployment and publishing methods on offer categories (nms:offerCategory).

An offer category (`nms:offerCategory`) sorts offers inside an environment. The schema is built on the `xtk:folder` template.

The folder methods below come from the `xtk:folder` template. No Adobe code calls them on `nms:offerCategory`. Their twins are described in [xtk:folder](xtk-folder.md). Test before you rely on them.

## Read the tree

### LoadChildren

```js
nms.offerCategory.LoadChildren(parentKey, folderFilter, writeAccess, fullName, sort)
```

| Parameter | Type | Description |
|---|---|---|
| `parentKey` | string | Parent key |
| `folderFilter` | string | Filter on folders |
| `writeAccess` | boolean | The folder returned must be writable |
| `fullName` | string | Full name of selected node |
| `sort` | boolean | Sort by alphabetical order |

**Returns:** `result` (XML document): Result document.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Returns the child nodes of one node of the navigation tree, as an XML document.

### LoadChildrenWithPath

```js
nms.offerCategory.LoadChildrenWithPath(parentKey, folderFilter, writeAccess, fullName, path, sort)
```

| Parameter | Type | Description |
|---|---|---|
| `parentKey` | string | Parent key |
| `folderFilter` | string | Filter on folders |
| `writeAccess` | boolean | The folder returned must be writable |
| `fullName` | string | Full name of selected node |
| `path` | string | A path. Adobe's label repeats the one of `fullName`, so the exact format is not confirmed. |
| `sort` | boolean | Sort by alphabetical order |

**Returns:** `result` (XML document): Result document.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

The same as `LoadChildren`, with an extra `path` argument.

### FindFirstAuthorized

```js
nms.offerCategory.FindFirstAuthorized(folderFilter, writeAccess, orgUnit)
```

| Parameter | Type | Description |
|---|---|---|
| `folderFilter` | string | Filter on folders |
| `writeAccess` | boolean | The folder returned must be writable |
| `orgUnit` | number | The folder returned must be compatible with the specified organizational entity |

**Returns:** `folderEntity` (XML element): Returns the associated folder entity (null is no folder found).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Finds the first folder that matches the filter and that the current operator can use. It is meant to return `null` when no folder matches.

## Change the tree

### NewFolder

```js
nms.offerCategory.NewFolder(parentKey, schema, entity, model, label, img)
```

| Parameter | Type | Description |
|---|---|---|
| `parentKey` | string | Parent key |
| `schema` | string | Schema |
| `entity` | string | Entity |
| `model` | string | Template |
| `label` | string | Template label |
| `img` | string | Image key |

**Returns:** `result` (XML document): Result document.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Creates a folder under a parent node and returns a result document. Its content is not confirmed.

### MoveNode

```js
nms.offerCategory.MoveNode(key, parentKey, order, fullName)
```

| Parameter | Type | Description |
|---|---|---|
| `key` | string | Node key |
| `parentKey` | string | Parent key |
| `order` | number | New node index |
| `fullName` | string | Full name (not empty to change parent in the tree) |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Moves a folder in the navigation tree. `order` is the new position. Give `fullName` only to move the folder to another parent.

### MoveSelection

```js
nms.offerCategory.MoveSelection(schemaId, entityFolder, selectionList, key)
```

| Parameter | Type | Description |
|---|---|---|
| `schemaId` | string | Selection schema Id |
| `entityFolder` | string | Id of the destination folder |
| `selectionList` | XML element | Selection to move |
| `key` | string | Node key |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Moves the selected records into a folder.

> **Trap:** on `xtk:folder`, Adobe's code passes the ID of the destination folder as the fourth argument, `key`, although its label says node key.

### DropSelection

```js
nms.offerCategory.DropSelection(schema, entityFolder, selectionList, folderDestId)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Selection schema Id |
| `entityFolder` | string | Id of the destination folder |
| `selectionList` | XML element | Selection to move |
| `folderDestId` | number | Destination folder |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `xtk:folder.js`  
**Evidence:** **undocumented**, schema

Handles a drag and drop in the navigation tree. The library `xtk:folder.js` only defines this function for `xtk:folder`, so it is not confirmed that the call works on `nms:offerCategory`. There, Adobe's code moves the records with `MoveSelection`.

## Check and apply rights

### HasFolderWriteRight

```js
nms.offerCategory.HasFolderWriteRight(folderId)
```

| Parameter | Type | Description |
|---|---|---|
| `folderId` | string | Folder identifier |

**Returns:** `result` (boolean): Result.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Returns `true` when the current operator can write to the folder.

### CheckEntityWriteRight

```js
nms.offerCategory.CheckEntityWriteRight(schema, key)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Entity schema identifier |
| `key` | string | Value of the entity primary key |

**Returns:** `result` (boolean): Result.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Returns `true` when the current operator has write access to one record. You give its schema and primary key.

### InheritParentFolderRights

```js
nms.offerCategory.InheritParentFolderRights(folder)
```

| Parameter | Type | Description |
|---|---|---|
| `folder` | XML element | Folder |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Returns the folder element updated with the rights of its parent. On `xtk:folder`, Adobe's code then writes the result itself, so do not expect this call to save it.

## Offer categories

### GetAccessInfo

```js
nms.offerCategory.GetAccessInfo(categoryId)
```

| Parameter | Type | Description |
|---|---|---|
| `categoryId` | number | Category ID |

**Returns:** an array with `anonymous` (boolean): Specifies whether or not the category offers are anonymous, `parentAnonymous` (boolean): Specifies whether or not the parent category offers are anonymous.  
**Call on:** the schema (static)  
**Implemented in:** `nms:interaction.js`  
**Evidence:** official documentation, schema

Returns the anonymous mode settings that the category inherits.

The schema points to `nms:interaction.js`, but no matching function was found in that library. Test before you rely on it.

### Deploy

```js
nms.offerCategory.Deploy(offerCategoryFilter, offerEnv)
```

| Parameter | Type | Description |
|---|---|---|
| `offerCategoryFilter` | XML element | A `<where>` element that selects the categories to copy. |
| `offerEnv` | number | ID of the destination environment. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:interaction.js`  
**Evidence:** official documentation, schema

Copies categories to another environment. It throws if the targeting dimension of the source and destination differ.

### GoLive

```js
nms.offerCategory.GoLive(categoryId)
```

| Parameter | Type | Description |
|---|---|---|
| `categoryId` | number | Category ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:interaction.js`  
**Evidence:** official documentation, schema

Publishes a category. In Adobe's code it sets the `goLive` flag on the category and wakes the `schedule` activity of the `offerMgt` workflow. The work happens later, in that workflow.

## Example

Check for a writable offer category before you offer to create content in it (workflow or JSSP):

```js
var folder = nms.offerCategory.FindFirstAuthorized("@model='nmsOfferCategory'", true, 0);
if (folder == null)
  logWarning("No writable offer category");
```

## See also

[xtk:folder](xtk-folder.md)

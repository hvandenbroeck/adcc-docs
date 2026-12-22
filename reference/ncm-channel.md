---
id: ncm-channel
title: "ncm:channel"
kind: soap
build: "7 (9421)"
summary: "Methods that browse, organize and check rights on the folders of content management."
apis: [ncm:channel#LoadChildren, ncm:channel#LoadChildrenWithPath, ncm:channel#FindFirstAuthorized, ncm:channel#MoveNode, ncm:channel#MoveSelection, ncm:channel#NewFolder, ncm:channel#HasFolderWriteRight, ncm:channel#CheckEntityWriteRight, ncm:channel#InheritParentFolderRights, ncm:channel#DropSelection]
tested_live: false
sources:
  - datakit/ncm/eng/schema/channel.xml
  - datakit/xtk/eng/js/folder.js
---

# ncm:channel

Methods that browse, organize and check rights on the folders of content management.

`ncm:channel` stores the list of content templates for a content channel. It is built on the folder template `xtk:folder`, and its records live in the folder table. No call to these methods on `ncm.channel` was found in Adobe's code. Adobe's code calls the same method names on `xtk.folder`: see [xtk:folder](xtk-folder.md). Test before you rely on the `ncm:channel` form.

## Browse the tree

### LoadChildren

```js
ncm.channel.LoadChildren(parentKey, folderFilter, writeAccess, fullName, sort)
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

Returns the children of a folder node.

### LoadChildrenWithPath

```js
ncm.channel.LoadChildrenWithPath(parentKey, folderFilter, writeAccess, fullName, path, sort)
```

| Parameter | Type | Description |
|---|---|---|
| `parentKey` | string | Parent key |
| `folderFilter` | string | Filter on folders |
| `writeAccess` | boolean | The folder returned must be writable |
| `fullName` | string | Full name of selected node |
| `path` | string | Full name of selected node |
| `sort` | boolean | Sort by alphabetical order |

**Returns:** `result` (XML document): Result document.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Like `LoadChildren`, with an extra `path` argument. Adobe describes `path` with the same text as `fullName`, so its exact use is not confirmed.

### FindFirstAuthorized

```js
ncm.channel.FindFirstAuthorized(folderFilter, writeAccess, orgUnit)
```

| Parameter | Type | Description |
|---|---|---|
| `folderFilter` | string | Filter on folders |
| `writeAccess` | boolean | The folder returned must be writable |
| `orgUnit` | number | The folder returned must be compatible with the specified organizational entity |

**Returns:** `folderEntity` (XML element): Returns the associated folder entity (null is no folder found).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Finds the first folder that the current operator can use and that matches the filter. According to the schema, the result is null when no folder is found.

## Create and move

### NewFolder

```js
ncm.channel.NewFolder(parentKey, schema, entity, model, label, img)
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

Creates a folder under a parent node.

### MoveNode

```js
ncm.channel.MoveNode(key, parentKey, order, fullName)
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

Moves a folder in the navigation tree. Fill in `fullName` to change the parent.

### MoveSelection

```js
ncm.channel.MoveSelection(schemaId, entityFolder, selectionList, key)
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

Moves a selection of records into a folder.

### DropSelection

```js
ncm.channel.DropSelection(schema, entityFolder, selectionList, folderDestId)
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

Also moves a selection into a folder. In the shipped library `xtk:folder.js`, the drop calls `xtk.folder.MoveSelection`. An administrator can replace this behavior: the option `Xtkfolder_JavascriptExt` names a library to load first.

## Rights

### HasFolderWriteRight

```js
ncm.channel.HasFolderWriteRight(folderId)
```

| Parameter | Type | Description |
|---|---|---|
| `folderId` | string | Folder identifier |

**Returns:** `result` (boolean): Result.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Tells whether the current operator can write in a folder.

### CheckEntityWriteRight

```js
ncm.channel.CheckEntityWriteRight(schema, key)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Entity schema identifier |
| `key` | string | Value of the entity primary key |

**Returns:** `result` (boolean): Result.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Tells whether the current operator can write one record, given its schema and primary key.

### InheritParentFolderRights

```js
ncm.channel.InheritParentFolderRights(folder)
```

| Parameter | Type | Description |
|---|---|---|
| `folder` | XML element | Folder |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Updates a folder element with the rights of its parent folder.

## See also

[xtk:folder](xtk-folder.md)

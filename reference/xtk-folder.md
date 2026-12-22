---
id: xtk-folder
title: "xtk:folder methods"
kind: soap
build: "7 (9421)"
summary: "Check write access on folders, find a usable folder, list and create folders, and move records between them."
apis: [xtk:folder#LoadChildren, xtk:folder#LoadChildrenWithPath, xtk:folder#FindFirstAuthorized, xtk:folder#MoveNode, xtk:folder#MoveSelection, xtk:folder#NewFolder, xtk:folder#HasFolderWriteRight, xtk:folder#CheckEntityWriteRight, xtk:folder#InheritParentFolderRights, xtk:folder#DropSelection]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/folder.xml
  - datakit/xtk/eng/js/folder.js:168
  - datakit/xtk/eng/jssp/reportOverview.jssp:18
  - datakit/xtk/eng/jssp/operator.jssp:76
  - datakit/nms/eng/js/interaction.js:7082
---

# xtk:folder methods

Check write access on folders, find a usable folder, list and create folders, and move records between them.

The `xtk:folder` schema stores the folders of the navigation tree. Rights are set on folders, so these methods are often about access. All are called on the schema.

## Rights

### HasFolderWriteRight
Tells whether the current operator can write to a folder.

```js
xtk.folder.HasFolderWriteRight(folderId)
```

| Parameter | Type | Description |
|---|---|---|
| `folderId` | string | Folder identifier |

**Returns:** `result` (boolean): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### CheckEntityWriteRight
Tells whether the current operator can write to one record.

```js
xtk.folder.CheckEntityWriteRight(schema, key)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Entity schema identifier |
| `key` | string | Value of the entity primary key |

**Returns:** `result` (boolean): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### FindFirstAuthorized
Returns the first folder that matches the filter and that the current operator may use. Adobe's code treats `null` as "no such folder" and passes 0 as `orgUnit` when it does not filter by organizational entity.

```js
xtk.folder.FindFirstAuthorized(folderFilter, writeAccess, orgUnit)
```

| Parameter | Type | Description |
|---|---|---|
| `folderFilter` | string | Filter on folders |
| `writeAccess` | boolean | The folder returned must be writable |
| `orgUnit` | number | The folder returned must be compatible with the specified organizational entity |

**Returns:** `folderEntity` (XML element): Returns the associated folder entity (null is no folder found).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### InheritParentFolderRights
Returns the folder element with the rights of its parent folder. It does not save: write the result yourself. Adobe's code sets `@xtkschema` to `xtk:folder` and renames the element to `folder` before writing.

```js
xtk.folder.InheritParentFolderRights(folder)
```

| Parameter | Type | Description |
|---|---|---|
| `folder` | XML element | Folder |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Move records and folders

### MoveSelection
Moves the selected records into a folder.

```js
xtk.folder.MoveSelection(schemaId, entityFolder, selectionList, key)
```

| Parameter | Type | Description |
|---|---|---|
| `schemaId` | string | Schema of the records. |
| `entityFolder` | string | Adobe calls this the ID of the destination folder. See the trap below. |
| `selectionList` | XML element | The records to move. |
| `key` | string | In Adobe's code, the ID of the destination folder. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

> **Trap:** the fourth parameter is named `key`, but Adobe's code passes the destination folder ID there. What `entityFolder` must contain is not confirmed.

### DropSelection
The drag and drop action of the tree. It calls `MoveSelection`. If the option `Xtkfolder_JavascriptExt` names a library, that library can replace `XtkFolderProcess.prototype.dropSelection` and change what happens.

```js
xtk.folder.DropSelection(schema, entityFolder, selectionList, folderDestId)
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
**Evidence:** official documentation, schema

### MoveNode
Moves a folder in the tree. Fill `fullName` only when the parent changes.

```js
xtk.folder.MoveNode(key, parentKey, order, fullName)
```

| Parameter | Type | Description |
|---|---|---|
| `key` | string | Node key |
| `parentKey` | string | Parent key |
| `order` | number | New node index |
| `fullName` | string | Full name (not empty to change parent in the tree) |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Build the tree

No use of these methods was found in Adobe's shipped scripts. The format of the keys is not confirmed. Test before you rely on them.

### NewFolder
Creates a folder.

```js
xtk.folder.NewFolder(parentKey, schema, entity, model, label, img)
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
**Evidence:** official documentation, schema

### LoadChildren
Returns the children of a tree node.

```js
xtk.folder.LoadChildren(parentKey, folderFilter, writeAccess, fullName, sort)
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
**Evidence:** official documentation, schema

### LoadChildrenWithPath
Like `LoadChildren`, with a `path` parameter.

```js
xtk.folder.LoadChildrenWithPath(parentKey, folderFilter, writeAccess, fullName, path, sort)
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
**Evidence:** official documentation, schema

## Examples

Check for a report folder that the operator can write to:

```js
var folder = NLWS.xtkFolder.FindFirstAuthorized("@model='xtkReport'", true, 0);
if (folder === null)
  logInfo("No writable report folder");
```

Check write access before you change a record:

```js
var recipient = xtk.queryDef.create(
  <queryDef schema="nms:recipient" operation="get">
    <select><node expr="@folder-id"/></select>
    <where><condition expr="@email = 'ann@example.com'"/></where>
  </queryDef>).ExecuteQuery();

if (!xtk.folder.HasFolderWriteRight(recipient["@folder-id"]))
  logWarning("No write access to this folder");
```

## See also

[xtk:queryDef methods](xtk-queryDef.md)

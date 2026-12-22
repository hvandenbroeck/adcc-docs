---
id: file-functions
title: "File functions"
kind: function
build: "7 (9421)"
summary: "Global functions that read, write, rename and measure files on the application server."
apis: [loadFile, saveFile, loadString, saveString, loadXmlFile, saveXmlFile, saveXmlString, saveFileFromBase64, saveBase64String, fileRename, fileGetTempName, fileIsRelative, fileSize]
available_in: see each entry
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/srvloader.js:42
  - datakit/xtk/eng/js/srvloader.js:246
  - datakit/nms/eng/package/optional/maileva.xml:311
  - datakit/nms/eng/js/interaction.js:8335
  - nlserver JS_JSTDocument_loadFile
  - nlserver JS_JSTDocument_saveFile
  - nlserver JSCheckFileAccessAndPath
---

# File functions

Global functions that read, write, rename and measure files on the application server.

These functions work on whole files. To read line by line, or to list and delete files, use [File](File.md). For binary data, use [MemoryBuffer](MemoryBuffer.md).

## Before you start

- To load, save or rename a file, the operator needs the file access right, and the path must be in a directory that the server allows. Otherwise the call throws an exception.
- `fileSize`, `fileGetTempName` and `fileIsRelative` do not make this check, according to the server binary.
- Files are on the server that runs the script.

## Where it works

`loadFile`, `loadString` and `loadXmlFile` work in every context. The table below applies to all the other functions on this page.

> **Note:** according to the server binary, `loadFile` skips the file-access check for four fixed internal paths used by the package loader (names ending in `/deps.json`, `/manifest.json`, `manifest-min.json`, or `/wpp/xtk/datakit/modes.json`). Every other path still needs the file access right and an allowed directory. This is an internal carve-out for read-only build metadata, not a general exception.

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

## Reading

### loadFile

```js
loadFile(filename[, codePage][, noErrorIfMissing])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Full path of the file. |
| `codePage` | string | no |  | Encoding name such as `"utf-8"` or `"iso-8859-1"`. Default: the server default. Pass it explicitly. |
| `noErrorIfMissing` | boolean | no | `false` | `true` returns an empty string when the file does not exist. Undocumented, found in the server binary; test before you rely on it. |

**Returns:** string. The content of the file.  
**Available in:** every context  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

A read error throws an exception.

### loadString

```js
loadString(filename[, codePage][, noErrorIfMissing])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Full path of the file. |
| `codePage` | string | no |  | Encoding name. Default: the server default. |
| `noErrorIfMissing` | boolean | no | `false` | Same as for `loadFile`. Undocumented; test before you rely on it. |

**Returns:** string. The content of the file.  
**Available in:** every context  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Deprecated name for `loadFile`. The server runs the same code.

### loadXmlFile

```js
loadXmlFile(filename[, noErr])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Full path of the file. |
| `noErr` | boolean | no | `false` | `true` means no error if the file is empty. Default `false`. |

**Returns:** XML element. The root element as an E4X `XML` object.  
**Available in:** every context  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, server binary

Adobe marks it obsolete and points to `DOMDocument.load()`. The encoding is detected from the byte order mark or the XML prolog.

## Writing

The save functions create missing folders and return nothing. A failure throws an exception.

> **Trap:** The text comes **first** and the file name second in `saveFile`, `saveString`, `saveXmlFile` and `saveXmlString`. The two Base64 functions take the file name first.

### saveFile

```js
saveFile(text, filename[, codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | Text to write. |
| `filename` | string | yes |  | Full path of the file. |
| `codePage` | string | no |  | Encoding name such as `"utf-8"`. Default: the server default. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, server binary

### saveString

```js
saveString(text, filename[, codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | Text to write. |
| `filename` | string | yes |  | Full path of the file. |
| `codePage` | string | no |  | Encoding name. Default: the server default. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Deprecated name for `saveFile`. The server runs the same code.

### saveXmlFile

```js
saveXmlFile(text, filename[, codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | The XML document as a string, for example `doc.toXMLString()`. |
| `filename` | string | yes |  | Full path of the file. |
| `codePage` | string | no |  | Encoding name. Default: the server default. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

According to the official docs, it adds the XML prolog with the encoding if necessary.

### saveXmlString

```js
saveXmlString(text, filename[, codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | The XML document as a string. |
| `filename` | string | yes |  | Full path of the file. |
| `codePage` | string | no |  | Encoding name. Default: the server default. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, server binary

Deprecated: use `saveXmlFile`.

### saveFileFromBase64

```js
saveFileFromBase64(filename, data)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Full path of the file. An existing file is replaced. |
| `data` | string | yes |  | The content, encoded in Base64. The decoded bytes are written. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Checks:** file access right and allowed directories  
**Evidence:** **undocumented**, server binary

Undocumented: test before you rely on it.

### saveBase64String

```js
saveBase64String(filename, data)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Full path of the file. |
| `data` | string | yes |  | The content, encoded in Base64. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Checks:** file access right and allowed directories  
**Evidence:** **undocumented**, server binary

Undocumented second name for `saveFileFromBase64`. The server runs the same code.

## Names and sizes

### fileRename

```js
fileRename(oldName, newName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `oldName` | string | yes |  | Full path of the file. |
| `newName` | string | yes |  | Full path of the new name. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Both paths are checked. A failure throws an exception.

### fileGetTempName

```js
fileGetTempName([directory][, prefix][, extension])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `directory` | string | no |  | Folder for the file. Default or empty: the system temporary directory. |
| `prefix` | string | no |  | Start of the file name. Default: `tmp`. The official docs say 4 characters at most, but Adobe's code passes longer ones. |
| `extension` | string | no |  | File extension. |

**Returns:** string. A full path.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Use it to get a name, then create the file yourself. Whether the system temporary directory is allowed for file access on your server is not confirmed.

### fileIsRelative

```js
fileIsRelative([fileName])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `fileName` | string | no |  | File name to test. |

**Returns:** boolean. `true` if the name is a relative path.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### fileSize

```js
fileSize(filename)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Full path of the file. |

**Returns:** number. Size in bytes, or `-1` on error, for example when the file does not exist.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

It does not throw for a missing file, so you can use it as an existence test.

## Examples

Write a text file and check its size:

```js
var path = application.instanceVarDir + "/export/report.csv";
saveFile("id;email\n12345;ann@example.com\n", path, "utf-8");
logInfo(path + ": " + fileSize(path) + " bytes");
```

Read a file only if it exists, then rename it:

```js
var path = application.instanceVarDir + "/upload/settings.json";
if (fileSize(path) != -1) {
  var settings = JSON.parse(loadFile(path, "utf-8"));
  logInfo(settings.name);
  fileRename(path, path + ".done");
}
```

## See also

[File](File.md), [MemoryBuffer](MemoryBuffer.md), [ZipFile](ZipFile.md)

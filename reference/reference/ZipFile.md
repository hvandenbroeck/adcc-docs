---
id: ZipFile
title: "ZipFile"
kind: class
build: "7 (9421)"
summary: "Creates, reads and changes ZIP archives on the application server."
apis: [ZipFile.dispose, ZipFile.open, ZipFile.getEntry, ZipFile.setEntry, ZipFile.setEntryStoreOnly, ZipFile.unzipEntry, ZipFile.save, ZipFile.disableZip64ExtraFlags, ZipFile.fileCount]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/optional/dbdBuilder.xml:33
  - datakit/xtk/eng/js/exportReport.js:3316
  - nlserver ZipFileMethods
  - nlserver JS_CZipFile_Constructor
---

# ZipFile

Creates, reads and changes ZIP archives on the application server.

```js
new ZipFile(path)
```

Creating the object does not read or create the archive. To read or change an existing archive, call `open()` first. To create a new one, do not call `open()`: add entries, then call `save()`.

The constructor checks the path: the operator needs the file access right, and the path must be in a directory that the server allows.

> **Trap:** according to the server binary, only the constructor path is checked. `setEntry`, `unzipEntry` and `save` do not re-check the right or the allowed directories for the paths you give them, so the archive path you opened with is what governs access. Keep every entry and output path inside a directory the server allows, and never build one from untrusted input.

Entry contents are [MemoryBuffer](MemoryBuffer.md) objects. Errors throw exceptions.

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

## Members

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `fileCount` | number | read-only | official | Number of files in the archive. Call `open()` first. |

### open

```js
zipFile.open()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Loads the existing archive. It throws an exception if the file does not exist or is not a valid archive.

### getEntry

```js
zipFile.getEntry(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Path of the file inside the archive, such as `"dir/content.xml"`. Call `open()` first. |

**Returns:** MemoryBuffer. The content of the entry.  
**Evidence:** official documentation, server binary

### unzipEntry

```js
zipFile.unzipEntry(name, targetPath)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Path of the file inside the archive. |
| `targetPath` | string | yes |  | File to write on the server. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Undocumented: test before you rely on it. Call `open()` first.

### setEntry

```js
zipFile.setEntry(name, buffer)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Path inside the archive. Use `/` for folders. |
| `buffer` | object | yes |  | Content of the file. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Adds the entry or replaces it. Call `save()` to write the archive.

### setEntryStoreOnly

```js
zipFile.setEntryStoreOnly(name, buffer)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Path inside the archive. |
| `buffer` | object | yes |  | Content of the file. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Like `setEntry`, but without compression. Undocumented. Adobe's code uses it for the `mimetype` file of ODF documents, which must be first and uncompressed.

### disableZip64ExtraFlags

```js
zipFile.disableZip64ExtraFlags()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Undocumented. Call it before you add entries if the reader of the archive does not accept Zip64 extra fields. Adobe's code does this for ODF documents.

### save

```js
zipFile.save([path][, overwrite])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `path` | string | no |  | Target file. Default or empty: the path given to the constructor. |
| `overwrite` | boolean | no | `true` | Default `true`. With `false`, the call throws an exception if the file already exists. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### dispose

```js
zipFile.dispose()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Frees the object. It does not save.

## Examples

Create an archive:

```js
var data = new MemoryBuffer();
data.fromString("id;email\n12345;ann@example.com\n", "utf-8");

var zip = new ZipFile(application.instanceVarDir + "/export/contacts.zip");
zip.setEntry("contacts.csv", data);
zip.save();
zip.dispose();
data.dispose();
```

Read one file from an archive:

```js
var zip = new ZipFile(application.instanceVarDir + "/upload/import.zip");
zip.open();
logInfo(zip.fileCount + " files");
var content = zip.getEntry("data/contacts.csv");
logInfo(content.toString());
content.dispose();
zip.dispose();
```

Change one file of a template and save a copy:

```js
var data = new MemoryBuffer();
data.fromString("<text>Hello</text>", "utf-8");

var zip = new ZipFile(application.instanceVarDir + "/upload/template.odt");
zip.open();
zip.setEntry("content.xml", data);
zip.save(application.instanceVarDir + "/export/letter.odt");
zip.dispose();
```

## See also

[MemoryBuffer](MemoryBuffer.md), [File](File.md)

---
id: File
title: "File"
kind: class
build: "7 (9421)"
summary: "Reads, writes and manages files and folders on the application server."
apis: [File.open, File.readln, File.list]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/readLogFile.js:173
  - datakit/crm/eng/js/connector.js:785
  - datakit/nms/eng/js/interaction.js:8335
  - datakit/nms/eng/js/aamanager.js:811
  - nlserver FileMethods
  - nlserver JSCheckFileAccessAndPath
---

# File

Reads, writes and manages files and folders on the application server.

```js
new File(path)
```

Creating the object does not create or open the file.

## Before you start

- The operator needs the file access right, and the path must be in a directory that the server allows. Otherwise the methods marked with a check below throw an exception.
- Files are on the server that runs the script. With several servers, a web app and a workflow may not see the same disk.
- Always close files in a `finally` block.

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

## Properties

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `name` | string | read-only | official, used by Adobe | File name with extension, without the path. |
| `path` | string | read-only | official, used by Adobe | Folder of the file, ending with a separator. |
| `fullName` | string | read-only | official, used by Adobe | Full path and name. |
| `exists` | boolean | read-only | official, used by Adobe | `true` if a file or folder with this name exists. |
| `isFile` | boolean | read-only | official | `true` if it exists and is a file. |
| `isDirectory` | boolean | read-only | official, used by Adobe | `true` if it is a folder. |
| `isOpen` | boolean | read-only | official | `true` if the file is open. |
| `canRead` | boolean | read-only | official, used by Adobe | `true` if the file can be read. |
| `canWrite` | boolean | read-only | official | `true` if the file can be changed. |
| `size` | number | read-only | official | Size in bytes. |
| `lastModified` | Date | read-only | official, used by Adobe | Date of the last change. |

You can also loop over an open file line by line: the class has an undocumented iterator. No use was found in Adobe's code.

## Reading and writing

### open

```js
file.open([mode][, codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `mode` | string | no |  | `"r"` read (default), `"w"` write from the start, `"a"` append. |
| `codePage` | number | no | `0` | One of the `File.CODEPAGE_...` constants. Pass `File.CODEPAGE_UTF8` explicitly for UTF-8. |

**Returns:** nothing.  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### readln

```js
file.readln()
```

**Returns:** null or string. `null` means end of file. An empty line returns an empty string.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### writeln

```js
file.writeln(line)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `line` | string | yes |  | Text to write, followed by a line break. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### write

```js
file.write(text)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | Text to write, without a line break. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### flush

```js
file.flush()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Writes buffered data to disk.

### close

```js
file.close()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### dispose

```js
file.dispose()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Frees the object without waiting for the garbage collector.

### setEOLMode

```js
file.setEOLMode(mode)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `mode` | number | yes |  | `File.EOL_LF` (1), `File.EOL_CRLF` (2) or `File.EOL_SERVER` (1 in this build). |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

The constants exist in the server; the effect on `writeln` is assumed from the name.

### setHandleBOM

```js
file.setHandleBOM(mode)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `mode` | number | yes |  | Controls how the byte order mark is handled. The accepted values were not confirmed. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

## Files and folders

### list

```js
file.list([mask][, sort][, ignoreCase])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `mask` | string | no |  | Filter such as `"*.csv"`. Default: everything. |
| `sort` | boolean | no | `false` | `true` sorts the result. |
| `ignoreCase` | boolean | no | `false` | `true` ignores case when sorting. |

**Returns:** array of File. The entries as `File` objects.  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### mkdir

```js
file.mkdir()
```

**Returns:** boolean (always false).  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Creates the folder, including missing parent folders.

### rmdir

```js
file.rmdir()
```

**Returns:** boolean (always false).  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, server binary

Removes an empty folder.

### remove

```js
file.remove()
```

**Returns:** boolean (always false).  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Deletes the file.

> **Trap:** `mkdir`, `rmdir` and `remove` return `false` even when they succeed. Failure throws an exception. Do not write `if (!file.remove())`.

### renameTo

```js
file.renameTo(target)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `target` | string | yes |  | New full path. Close the file first. |

**Returns:** nothing.  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### copyTo

```js
file.copyTo(target)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `target` | string | yes |  | Full path of the target file or folder. |

**Returns:** nothing.  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, server binary

## Code page constants

`CODEPAGE_CURRENT`, `CODEPAGE_OEM`, `CODEPAGE_MAC`, `CODEPAGE_THREAD`, `CODEPAGE_LATIN1`, `CODEPAGE_LATIN2`, `CODEPAGE_ISOLATIN1`, `CODEPAGE_ISOLATIN2`, `CODEPAGE_ISOLATIN9`, `CODEPAGE_OEMLATIN1`, `CODEPAGE_OEMLATIN2`, `CODEPAGE_OEMUS`, `CODEPAGE_UTF7`, `CODEPAGE_UTF8`, `CODEPAGE_UTF16LE`, `CODEPAGE_UTF16BE`, `CODEPAGE_SHIFTJIS`, `CODEPAGE_ISO2022JP` (undocumented), `CODEPAGE_BIG5`, `CODEPAGE_CHINESE`, `CODEPAGE_EUCKOREAN`

## Examples

Write a CSV file:

```js
var file = new File(application.instanceVarDir + "/export/contacts.csv");
file.open("w", File.CODEPAGE_UTF8);
try {
  file.writeln("id;email");
  file.writeln("12345;ann@example.com");
} finally {
  file.close();
}
```

Read a file. Compare with `null`, because `while (line = file.readln())` stops at the first empty line:

```js
var file = new File(application.instanceVarDir + "/upload/contacts.csv");
if (!file.exists)
  throw "File not found: " + file.fullName;

file.open("r", File.CODEPAGE_UTF8);
try {
  var line;
  while ((line = file.readln()) !== null)
    logInfo(line);
} finally {
  file.close();
}
```

List files in a folder:

```js
var folder = new File(application.instanceVarDir + "/upload/");
for each (var entry in folder.list("*.csv", true))
  logInfo(entry.name + ": " + entry.size + " bytes");
```

## See also

`loadFile`, `saveFile`, `MemoryBuffer`

---
id: MemoryBuffer
title: "MemoryBuffer"
kind: class
build: "7 (9421)"
summary: "Holds binary data in memory and converts it to and from text, Base64, hexadecimal and files."
apis: [MemoryBuffer.dispose, MemoryBuffer.load, MemoryBuffer.save, MemoryBuffer.fromString, MemoryBuffer.toString, MemoryBuffer.toXML, MemoryBuffer.toDocument, MemoryBuffer.toBase64, MemoryBuffer.appendBase64, MemoryBuffer.appendByte, MemoryBuffer.removeAll, MemoryBuffer.sha1, MemoryBuffer.sha224, MemoryBuffer.sha256, MemoryBuffer.sha384, MemoryBuffer.sha512, MemoryBuffer.md5, MemoryBuffer.hmac, MemoryBuffer.fromHexString, MemoryBuffer.toHexString, MemoryBuffer.AppendFormatNumber, MemoryBuffer.size, MemoryBuffer.isEmpty]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/facebookConnector.js:1375
  - datakit/nms/eng/package/optional/experian.xml:293
  - datakit/nms/eng/package/optional/experian.xml:662
  - nlserver MemBufMethods
  - nlserver HMAC
---

# MemoryBuffer

Holds binary data in memory and converts it to and from text, Base64, hexadecimal and files.

```js
new MemoryBuffer()
```

Offsets and sizes are in bytes. The HTTP classes also return buffers, for example the response body of [HttpClientRequest](HttpClientRequest.md).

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
| Delivery message (MTA, mirror page) | yes |  |
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Properties

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `size` | number | read-only | official, used by Adobe | Size in bytes. |
| `isEmpty` | boolean | read-only | official | `true` if the buffer is empty. |

## Files

### load

```js
memoryBuffer.load(filename)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Full path of the file. |

**Returns:** nothing.  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The operator needs the file access right, and the path must be in a directory that the server allows. This also applies to `save`.

### save

```js
memoryBuffer.save(filename[, mode])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Full path of the file. |
| `mode` | string | no |  | `"w"` (default) replaces the file. `"a"` appends to it. The mode is not in the official docs. |

**Returns:** nothing.  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Create the folder first: unlike `saveFile`, the code of this method has no step that creates missing folders.

## Text

### fromString

```js
memoryBuffer.fromString(text[, codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | The string. It replaces the content of the buffer. |
| `codePage` | string | no |  | Encoding name such as `"utf-8"` or `"iso-8859-1"`. Default: UTF-8. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### toString

```js
memoryBuffer.toString([codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `codePage` | number | no | `65001.0` | Number of the code page, such as `MemoryBuffer.CODEPAGE_UTF8` (default). A name is not accepted here. |

**Returns:** string. The content decoded as text.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### toDocument

```js
memoryBuffer.toDocument([codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `codePage` | number | no | `65001.0` | Number of the code page. Default: UTF-8. |

**Returns:** DOMDocument. The content parsed as XML (DOM).  
**Evidence:** official documentation, server binary

### toXML

```js
memoryBuffer.toXML([codePage])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `codePage` | number | no | `65001.0` | Number of the code page. Default: UTF-8. |

**Returns:** XML element. The content parsed as an E4X `XML` object.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Adobe marks it obsolete: use `toDocument`.

### AppendFormatNumber

```js
memoryBuffer.AppendFormatNumber(value[, option1][, option2][, decimalSeparator])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | number | yes |  | The number. |
| `option1` | number | no | `0` | Formatting number, default `0`. Meaning not confirmed. |
| `option2` | number | no | `-1.0` | Formatting number, default `-1`. Meaning not confirmed. |
| `decimalSeparator` | string | no |  | Default `"."`. Only the first character is used. |

**Returns:** string. A new string: the buffer read as UTF-8, followed by the formatted number.  
**Evidence:** **undocumented**, server binary

Undocumented: test before you rely on it. Despite its name, it does not change the buffer.

## Base64, hexadecimal and bytes

### toBase64

```js
memoryBuffer.toBase64([start][, length][, urlSafe])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `start` | number | no | `0` | First byte. Default `0`. |
| `length` | number | no | `-1.0` | Number of bytes. Default: all the rest. |
| `urlSafe` | boolean | no | `false` | `true` uses `-` and `_` instead of `+` and `/`. Padding stays. Not in the official docs. |

**Returns:** string. Base64 text.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### appendBase64

```js
memoryBuffer.appendBase64(data)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `data` | string | yes |  | Base64 text. The decoded bytes are added at the end. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### toHexString

```js
memoryBuffer.toHexString()
```

**Returns:** string. The content as hexadecimal text.  
**Evidence:** official documentation, server binary

### fromHexString

```js
memoryBuffer.fromHexString(hex)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `hex` | string | yes |  | Hexadecimal text. According to the server binary, the bytes are added at the end of the buffer. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### appendByte

```js
memoryBuffer.appendByte(value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | number | yes |  | Byte value, 0 to 255. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Undocumented: test before you rely on it.

### removeAll

```js
memoryBuffer.removeAll()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Empties the buffer so you can use it again.

### dispose

```js
memoryBuffer.dispose()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Frees the memory without waiting for the garbage collector.

## Hashes

These return the hash of the whole buffer. To hash a string, see [digest functions](digest-functions.md).

### md5

```js
memoryBuffer.md5()
```

**Returns:** string. The MD5 hash in hexadecimal.  
**Evidence:** **undocumented**, server binary

Undocumented. MD5 is weak: do not use it for security.

### sha1

```js
memoryBuffer.sha1()
```

**Returns:** string. The SHA-1 hash in hexadecimal.  
**Evidence:** official documentation, server binary

### sha224

```js
memoryBuffer.sha224()
```

**Returns:** string. The SHA-224 hash in hexadecimal.  
**Evidence:** official documentation, server binary

### sha256

```js
memoryBuffer.sha256()
```

**Returns:** string. The SHA-256 hash in hexadecimal.  
**Evidence:** official documentation, server binary

### sha384

```js
memoryBuffer.sha384()
```

**Returns:** string. The SHA-384 hash in hexadecimal.  
**Evidence:** official documentation, server binary

### sha512

```js
memoryBuffer.sha512()
```

**Returns:** string. The SHA-512 hash in hexadecimal.  
**Evidence:** official documentation, server binary

### hmac

```js
memoryBuffer.hmac(key[, algorithm])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `key` | object | yes |  | The secret key, as a `MemoryBuffer`. |
| `algorithm` | string | no |  | `"SHA1"` (default), `"SHA256"` or `"MD5"`. Other values throw an exception. |

**Returns:** string. The HMAC of the buffer, in **Base64**.  
**Evidence:** official documentation, server binary

> **Trap:** The result is Base64, not hexadecimal, according to the server binary. The other hash methods are documented as hexadecimal.

## Examples

Encode a login for an HTTP header:

```js
var buffer = new MemoryBuffer();
buffer.fromString("apiuser:" + password, "utf-8"); // password: loaded before
var header = "Basic " + buffer.toBase64();
buffer.dispose();
```

Decode Base64 data and append it to a file:

```js
var buffer = new MemoryBuffer();
buffer.appendBase64("aWQ7ZW1haWwK");
buffer.save(application.instanceVarDir + "/export/part.csv", "a");
buffer.dispose();
```

Sign a message (the key comes from your secure storage):

```js
var key = new MemoryBuffer();
key.fromString(secretKey, "utf-8");
var message = new MemoryBuffer();
message.fromString("id=12345", "utf-8");
var signature = message.hmac(key, "SHA256");
key.dispose();
message.dispose();
```

## See also

[File](File.md), [ZipFile](ZipFile.md), [File functions](file-functions.md)

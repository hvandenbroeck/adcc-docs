---
id: digest-functions
title: "Hash and HMAC functions"
kind: function
build: "7 (9421)"
summary: "Compute MD5 and SHA hashes of a string as hexadecimal text, and HMAC signatures as Base64 text."
apis: [digestStrMd5,  .digestStrSha1,  .digestStrSha224,  .digestStrSha256,  .digestStrSha384,  .digestStrSha512,  .HMACStr]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/jssp/zoneJson.jssp:34
  - datakit/nms/eng/js/lineConnector-v2.js:426
  - datakit/nms/eng/js/twitterConnector.js:222
  - nlserver JS_digestStrSha256
  - nlserver JS_HMACStr
  - nlserver HMAC
---

# Hash and HMAC functions

Compute MD5 and SHA hashes of a string as hexadecimal text, and HMAC signatures as Base64 text.

A hash is a fingerprint of a text. You cannot turn it back into the text. An HMAC is a hash that also uses a secret key, so it proves who produced a message.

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

## Hashes

All six functions encode the string as UTF-8 and return lower case hexadecimal text.

### digestStrSha256
```js
digestStrSha256(string)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `string` | string | yes |  | The text to hash. |

**Returns:** string. 64 hexadecimal characters.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The usual choice for new code.

### digestStrSha384
```js
digestStrSha384(string)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `string` | string | yes |  | The text to hash. |

**Returns:** string. 96 hexadecimal characters.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### digestStrSha512
```js
digestStrSha512(string)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `string` | string | yes |  | The text to hash. |

**Returns:** string. 128 hexadecimal characters.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### digestStrSha224
```js
digestStrSha224(string)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `string` | string | yes |  | The text to hash. |

**Returns:** string. 56 hexadecimal characters.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### digestStrSha1
```js
digestStrSha1(string)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `string` | string | yes |  | The text to hash. |

**Returns:** string. 40 hexadecimal characters.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

SHA-1 is weak. Use it only when another system requires it.

### digestStrMd5
```js
digestStrMd5(string)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `string` | string | yes |  | The text to hash. |

**Returns:** string. 32 hexadecimal characters.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

MD5 is broken for security use. It is still fine for things like a cache tag or a file name.

## HMAC

### HMACStr
```js
HMACStr(data[, key][, algorithm])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `data` | string | yes |  | The message to sign. |
| `key` | string | no |  | The secret key. Always pass it. |
| `algorithm` | string | no |  | `"SHA256"`, `"SHA1"` or `"MD5"`. Default: SHA-1. |

**Returns:** string. The HMAC as **Base64** text, not hexadecimal.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The name is `HMACStr`, with `HMAC` in capitals. The official docs write `hmacStr`, but the server binary registers `HMACStr`, and JavaScript names are case sensitive.

- Another algorithm name raises an error.
- According to the server binary, an empty or missing key does not fail. A default key derived from the instance is used instead, so another system cannot check the result.

> **Trap:** `HMACStr` encodes the data and the key as Latin-1, while the hash functions use UTF-8. For text with characters outside Latin-1 (for example `€` or Chinese), the result will not match a system that uses UTF-8.

> **Trap:** Many web services send the signature in hexadecimal or in URL-safe Base64. Convert to the same form before you compare.

## Examples

Hash a normalized email address:

```js
var email = "  John.Smith@Example.com ";
var hash = digestStrSha256(email.replace(/^\s+|\s+$/g, "").toLowerCase());
logInfo(hash);
```

Check the Base64 signature of an incoming request (JSSP or web app):

```js
var key = getOption("cusWebhookKey");
var body = String(request.getParameter("payload"));
var received = String(request.getHeader("X-Signature"));

if (key && HMACStr(body, key, "SHA256") == received)
  logInfo("Signature is valid");
else
  logWarning("Signature check failed");
```

## See also

[Encryption functions](encryption-functions.md), [Signing functions](signing-functions.md)

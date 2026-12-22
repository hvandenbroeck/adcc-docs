---
id: encryption-functions
title: "Encryption and obfuscation functions"
kind: function
build: "7 (9421)"
summary: "AES and DES encryption, password hashing, obfuscation of identifiers, and the internal functions you should not use."
apis: [encryptDES,  .decryptDES,  .DESencrypt,  .DESdecrypt,  .cryptString,  .encryptString,  .decryptString,  .decryptWithDESCompat,  .crypt,  .decrypt,  .simpleRevCrypt,  .reversibleCrypt,  .reversibleDecrypt,  .unreversibleCrypt,  .compareUnreversibleCrypt,  .obfuscate,  .unobfuscate]
available_in: see each entry
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/core.xml:3251
  - datakit/xtk/eng/js/webApp.js:427
  - datakit/nms/eng/js/purl.js:141
  - nlserver JS_JSTDocument_cryptString
  - nlserver DESEncrypt
  - nlserver ReversibleCrypt
  - nlserver UnreversibleCrypt
  - nlserver Obfuscate
---

# Encryption and obfuscation functions

AES and DES encryption, password hashing, obfuscation of identifiers, and the internal functions you should not use.

The algorithms on this page come from the v7 server binary. Choose by what you need:

| Function | Type | Reversible | Strength |
|---|---|---|---|
| `encryptString` | AES-GCM encryption | yes | current |
| `cryptString`, `decryptString` | AES-CBC encryption | yes | strong cipher, weak protection against changes |
| `unreversibleCrypt`, `compareUnreversibleCrypt` | salted password hash (PBKDF2 with SHA-256) | no | current |
| `DESencrypt`, `DESdecrypt`, `encryptDES`, `decryptDES` | DES encryption | yes | **old and weak** |
| `obfuscate`, `unobfuscate` | obfuscation of a number | yes | not security |
| `reversibleCrypt`, `reversibleDecrypt`, `crypt`, `decrypt` | scrambling with a key built into the server | yes | **weak, internal** |
| `simpleRevCrypt` | scrambling of two numbers | yes | **not encryption** |
| `decryptWithDESCompat` | DES or AES decryption | yes | **internal** |

For plain hashes and HMAC, see [Hash and HMAC functions](digest-functions.md).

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

`crypt` and `decrypt` exist only in full script contexts (workflow, JSSP, web app and similar), not while messages are personalized during sending.

## AES encryption

### cryptString
```js
cryptString(str[, key][, useSalt][, urlSafe])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `str` | string | yes |  | The text to encrypt. |
| `key` | string | no |  | AES key in Base64 (16, 24 or 32 bytes). Default: the key of the instance. |
| `useSalt` | boolean | no | `true` | Add random data, so the same text gives a different result each time. Default `true`. Ignored with the instance key, which always uses it. |
| `urlSafe` | boolean | no | `false` | Use the URL-safe Base64 alphabet. Default `false`. Undocumented. |

**Returns:** string. Base64 text that starts with `@`.  
**Available in:** every context  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

A key shorter than 16 bytes raises an error. Other unexpected lengths only write a warning.

> **Trap:** Without `urlSafe`, the result can contain `+`, `/` and `=`. Use `escapeUrl` before you put it in a URL.

### encryptString
```js
encryptString(str[, key][, useSalt][, urlSafe])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `str` | string | yes |  | The text to encrypt. |
| `key` | string | no |  | AES key in Base64 (16, 24 or 32 bytes). Default: the key of the instance. |
| `useSalt` | boolean | no | `true` | As for `cryptString`. |
| `urlSafe` | boolean | no | `false` | Use the URL-safe Base64 alphabet. Default `false`. |

**Returns:** string. Base64 text that starts with `$`.  
**Available in:** every context  
**Evidence:** **undocumented**, server binary

Same arguments as `cryptString`, but it uses AES-GCM, a mode that can detect changed data. A wrong key length raises an error. `decryptString` reads the result. Undocumented: test before you rely on it, and check that every system that reads the value supports it.

### decryptString
```js
decryptString(str[, key][, useSalt])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `str` | string | yes |  | A value made by `cryptString` or `encryptString`. |
| `key` | string | no |  | The same AES key in Base64. Default: the key of the instance. |
| `useSalt` | boolean | no | `true` | The value used when encrypting, for a value made with your own key. Default `true`. |

**Returns:** string. The clear text.  
**Available in:** every context  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

An empty string gives an empty string. A damaged value or a wrong key gives an error or an empty string, so test the result.

- With `cryptString`, a successful decryption does not prove that nobody changed the value. Check that the content has the form you expect.
- A visitor can send any encrypted value to your page. Never show or log the decrypted text of a request parameter. Include a purpose or an expiry date inside the text and check it.
- The server option `XtkSecurity_Unsafe_DecryptString` lets this function decrypt more than it should. Leave it off.

## Password hashes

### unreversibleCrypt
```js
unreversibleCrypt(password)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `password` | string | yes |  | The password to hash. |

**Returns:** string. A string with the iteration count, the hash and the salt, separated by `:`.  
**Available in:** every context  
**Evidence:** **undocumented**, server binary

Each call uses a new random salt, so two results for the same password differ. The instance key is also mixed in, so a hash does not work on another instance. Undocumented: test before you rely on it.

### compareUnreversibleCrypt
```js
compareUnreversibleCrypt(password[, hash])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `password` | string | yes |  | The password to check. |
| `hash` | string | no |  | The stored result of `unreversibleCrypt`. |

**Returns:** boolean. `true` if the password matches.  
**Available in:** every context  
**Evidence:** **undocumented**, server binary

It also reads an older hash format. A badly formed value raises an error. Undocumented: test before you rely on it.

> **Trap:** With an empty or missing `hash`, the result is `true` when the password is also empty. Reject empty values first.

## DES encryption (old)

DES has a 56-bit key and can be broken by trying all keys. Use it only to read or produce data for an existing system. For new code, use AES.

- Keys and initialization vectors are hexadecimal text, 16 characters each. A shorter key raises an error.
- Without a key, a value derived from the database identifier is used. Do not treat that as secret.
- `mode` is `"CBC"` (default), `"ECB"` or `"EDE"`. Without an initialization vector, zeros are used.
- The result is Base64. Text is handled as 8-bit characters, not UTF-8.

### DESencrypt
```js
DESencrypt(value[, key][, mode][, iv][, padding])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | The text to encrypt. |
| `key` | string | no |  | DES key in hexadecimal. |
| `mode` | string | no |  | Block mode. |
| `iv` | string | no |  | Initialization vector in hexadecimal. |
| `padding` | string | no |  | `"PKCS5PADDING"` or `"PKCS7PADDING"`. |

**Returns:** string. Base64 text.  
**Available in:** every context  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

According to the server binary, the default is standard padding. The official docs say a zero byte is added first. Test with the system that reads the value.

### DESdecrypt
```js
DESdecrypt(value[, key][, mode][, iv])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | Base64 text. |
| `key` | string | no |  | DES key in hexadecimal. |
| `mode` | string | no |  | Block mode. |
| `iv` | string | no |  | Initialization vector in hexadecimal. |

**Returns:** string. The clear text.  
**Available in:** every context  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

A wrong key or damaged data raises an error.

### encryptDES
```js
encryptDES(key[, value][, mode][, iv][, padding])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `key` | string | yes |  | DES key in hexadecimal. |
| `value` | string | no |  | The text to encrypt. |
| `mode` | string | no |  | Block mode. |
| `iv` | string | no |  | Initialization vector in hexadecimal. |
| `padding` | string | no |  | As for `DESencrypt`. Default: a zero byte is added, then standard padding. |

**Returns:** string. Base64 text.  
**Available in:** every context  
**Evidence:** official documentation, server binary

The official docs mark it obsolete. The key comes **first**, unlike `DESencrypt`.

### decryptDES
```js
decryptDES(key[, value][, mode][, iv])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `key` | string | yes |  | DES key in hexadecimal. |
| `value` | string | no |  | Base64 text. |
| `mode` | string | no |  | Block mode. |
| `iv` | string | no |  | Initialization vector in hexadecimal. |

**Returns:** string. The clear text.  
**Available in:** every context  
**Evidence:** official documentation, server binary

Obsolete. Use `DESdecrypt`.

## Obfuscating numbers

These hide a number, for example in a promo code. This is **not** security: codes are short and can be guessed. The result depends on the database identifier, so it differs between instances.

### obfuscate
```js
obfuscate(value[, size][, version])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | number | yes |  | A whole number. |
| `size` | number | no | `6.0` | Length of the code, 6 to 10. Default 6. |
| `version` | number | no | `0` | Only `0`, the default. |

**Returns:** string. A code of `size` characters.  
**Available in:** every context  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Another size or version raises an error.

### unobfuscate
```js
unobfuscate(value[, version])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | A code made by `obfuscate`. |
| `version` | number | no | `0` | Only `0`, the default. |

**Returns:** number. The number.  
**Available in:** every context  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Do not trust the number you get back. Check that the record exists and that the visitor may see it.

## Internal functions

> **Internal, do not use.** These functions exist for Adobe's own links and for old data. They give little or no protection, and some return the clear text of protected values. For new code, use `encryptString` or `cryptString`.

### reversibleCrypt
```js
reversibleCrypt(value[, urlSafe])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | The text to scramble. |
| `urlSafe` | boolean | no | `false` | Use the URL-safe Base64 alphabet. Default `false`. |

**Returns:** string. Base64 text.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

The key is built into the server program and is the same everywhere. Adobe's code uses it for recipient IDs in links. Treat such a value as readable and forgeable.

### reversibleDecrypt
```js
reversibleDecrypt(token)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `token` | string | yes |  | A value made by `reversibleCrypt`. |

**Returns:** string. The clear text.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Seen only in deprecated code. If you must keep reading old links, validate the result (for example, that it is a positive number) and check access.

### crypt
```js
crypt(value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | The text to scramble. |

**Returns:** string. Base64 text.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

In the server binary this does the same as `reversibleCrypt`. Legacy name.

### decrypt
```js
decrypt(value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | A value made by `crypt` or `reversibleCrypt`. |

**Returns:** string. The clear text.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

In the server binary this does the same as `reversibleDecrypt`. Legacy name. It is not the same as `decryptString`.

### decryptWithDESCompat
```js
decryptWithDESCompat(str, key)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `str` | string | yes |  | An encrypted value. |
| `key` | string | yes |  | DES key in hexadecimal. |

**Returns:** string. The clear text.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

It reads old DES values. If the value starts with `@` or `$`, it is decrypted with AES and the instance key, and `key` is **ignored**. So a visitor who sends such a value gets it decrypted by a path you did not expect. Adobe's code uses it to accept old links.

### simpleRevCrypt
```js
simpleRevCrypt(deliveryId, broadLogId)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `deliveryId` | number | yes |  | First number, a delivery or delivery part ID. |
| `broadLogId` | number | yes |  | Second number, a delivery log ID. |

**Returns:** string. A hexadecimal token.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe uses it in links such as the mirror page. Anyone can reverse or forge the token.

## Examples

Protect an identifier in a link, with a purpose that the receiving page checks:

```js
var token = cryptString("unsubscribe|12345", "", true, true);
logInfo("https://www.example.com/page?t=" + escapeUrl(token));

var parts = decryptString(token).split("|");
if (parts.length == 2 && parts[0] == "unsubscribe")
  logInfo("Recipient " + parts[1]);
```

Store a password hash and check it later:

```js
var typed = "example-only-password";
var stored = unreversibleCrypt(typed);

if (typed != "" && stored != "" && compareUnreversibleCrypt(typed, stored))
  logInfo("Password accepted");
```

Make a promo code from a number:

```js
var code = obfuscate(48213, 8);
logInfo(code + " -> " + unobfuscate(code));
```

## See also

[Hash and HMAC functions](digest-functions.md), [decryptPassword](decryptPassword.md), [Signing functions](signing-functions.md)

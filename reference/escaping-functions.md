---
id: escaping-functions
title: "Escaping functions"
kind: function
build: "7 (9421)"
summary: "Make text safe to insert into XML, HTML or a URL, decode URL text, and turn HTML into plain text."
apis: [escapeXmlStr,  .encodeHtml,  .htmlToText,  .escapeUrl,  .unescapeUrl]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/core.xml:5553
  - datakit/nms/eng/package/amp.xml:20
  - datakit/xtk/eng/js/jsspcontext.js:246
  - nlserver EscapeXmlString
  - nlserver EncodeHtmlString
  - nlserver UrlEncode
  - nlserver UrlDecode
  - nlserver RemoveHtmlTags
---

# Escaping functions

Make text safe to insert into XML, HTML or a URL, decode URL text, and turn HTML into plain text.

To choose the right function for SQL or XTK expressions too, see [Escaping values](guide-escaping.md).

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

## XML and HTML

### escapeXmlStr
```js
escapeXmlStr(value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | Plain text. |

**Returns:** string. The escaped text.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Replaces `&`, `<`, `>`, `"` and `'` with entities. The official docs do not list the apostrophe; the server binary escapes it too. Use it for XML, and for HTML text and attribute values.

### encodeHtml
```js
encodeHtml(value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | Plain text. |

**Returns:** string. The escaped text.  
**Evidence:** **undocumented**, server binary

Replaces `&`, `<`, `>` and `"`. It does **not** replace the apostrophe, so do not use it inside an attribute written with single quotes. Undocumented: test before you rely on it.

### htmlToText
```js
htmlToText(html[, wrapLines])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `html` | string | yes |  | An HTML fragment or page. |
| `wrapLines` | boolean | no | `true` | `true` breaks long lines at about 78 characters. Default `true`. |

**Returns:** string. Plain text.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Removes tags and turns entities into characters. Line breaks in the HTML source are kept, `<br>` starts a new line, and link addresses are added in parentheses. Use it to make a readable text version, not to clean untrusted HTML. Undocumented: test before you rely on it.

## URLs

### escapeUrl
```js
escapeUrl(value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | One part of a URL, such as a parameter value. |

**Returns:** string. The encoded text.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

According to the v7 server binary, only `A-Z`, `a-z`, `0-9`, `-`, `_`, `.` and `*` are kept. Everything else becomes `%XX` from the UTF-8 bytes, and a space becomes `%20`.

The official docs say something else: characters such as `/`, `?`, `&` and `=` are kept, and only Latin characters are supported. Older builds may behave that way.

> **Trap:** Encode each value, not the whole URL. Encoding a full address also encodes `:` and `/`.

### unescapeUrl
```js
unescapeUrl(value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | URL encoded text. |

**Returns:** string. The decoded text.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Decodes `%XX` sequences as UTF-8. A `+` stays a `+`. It raises an error for an incomplete `%` sequence, and for unencoded control characters or non-ASCII characters (such as accented letters). Undocumented: test before you rely on it.

## Examples

Show a visitor's input in a page:

```js
var comment = 'Tom & Jerry say <hello>';
var html = "<p>" + escapeXmlStr(comment) + "</p>";
logInfo(html);
```

Build a link with parameters:

```js
var url = "https://www.example.com/search?q=" + escapeUrl("red shoes & bags")
        + "&user=" + escapeUrl("john@example.com");
logInfo(url);
```

Make a text version of an HTML fragment:

```js
var text = htmlToText("<p>Hello <b>John</b><br/>Welcome</p>", false);
logInfo(text);
```

## See also

[Escaping values](guide-escaping.md)

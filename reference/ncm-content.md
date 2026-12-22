---
id: ncm-content
title: "ncm:content"
kind: soap
build: "7 (9421)"
summary: "Reads XML from a URL and transforms it with a style sheet."
apis: [ncm:content#GetAndTransform]
tested_live: false
sources:
  - official 2017 reference
  - datakit/ncm/eng/schema/content.xml
---

# ncm:content

Reads XML from a URL and transforms it with a style sheet.

No use of this method was found in Adobe's code.

### GetAndTransform

```js
ncm.content.GetAndTransform(url, xsl)
```

| Parameter | Type | Description |
|---|---|---|
| `url` | string | Address that serves the XML data. |
| `xsl` | string | Style sheet applied to the data. The accepted form (name or source) is not confirmed. |

**Returns:** `data` (XML document): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

The server fetches the URL itself. Do not pass a URL that comes from an untrusted user.

## See also

[ncm:publishing](ncm-publishing.md)

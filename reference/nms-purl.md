---
id: nms-purl
title: "nms:purl methods"
kind: soap
build: "7 (9421)"
summary: "Checks, builds and publishes personalized URLs (pURLs) for web applications."
apis: [nms:purl#CheckUrlFormat, nms:purl#ComputeUrl, nms:purl#Publish]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/purl.xml
  - datakit/nms/eng/js/purl.js:45
  - datakit/nms/eng/form/purl.xml:265
  - datakit/nms/eng/form/purlPublishing.xml:12
---

# nms:purl methods

Checks, builds and publishes personalized URLs (pURLs) for web applications.

A pURL record describes a personalized address for a web application, built from a template such as `$(subDomain).$(domain)/$(path)`.

### CheckUrlFormat

```js
nms.purl.CheckUrlFormat(purl)
```

| Parameter | Type | Description |
|---|---|---|
| `purl` | XML element | The current purl. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:purl.js`  
**Evidence:** official documentation, schema

Validates the pURL definition before it is saved. It returns nothing and throws an error for the first problem. The template must contain `$(domain)`. Guest codes and pURL codes must not come before the domain or subdomain. For a record that is not a template, the values used by the URL must be filled in.

### ComputeUrl

```js
nms.purl.ComputeUrl(purl)
```

| Parameter | Type | Description |
|---|---|---|
| `purl` | XML element | The current purl. |

**Returns:** an array with `url` (string): URL (technical), `exampleUrl` (string): URL containing fictive data (for the display).  
**Call on:** the schema (static)  
**Implemented in:** `nms:purl.js`  
**Evidence:** official documentation, schema

Returns the technical URL, which contains personalization expressions, and an example URL for display. The protocol is `http` when the `protocol` attribute is 0 or missing, and `https` otherwise.

### Publish

```js
nms.purl.Publish(fileName, where)
```

| Parameter | Type | Description |
|---|---|---|
| `fileName` | string | File name |
| `where` | XML element | Selection |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Publishes the pURLs of active web applications. The publication wizard passes only the file name `relay.xml`.

## Examples

Check a definition, then compute its URLs:

```js
var purl = <purl domain="example.com" path="offer" isModel="false" protocol="1"
                 urlTemplate="$(domain)/$(path)"/>;
nms.purl.CheckUrlFormat(purl);
var urls = nms.purl.ComputeUrl(purl);
logInfo(urls[0] + " / " + urls[1]);
```

## See also

[nms:webApp methods](nms-webApp.md)

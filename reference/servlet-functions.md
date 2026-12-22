---
id: servlet-functions
title: "Servlet functions"
kind: function
build: "7 (9421)"
summary: "Global functions of JSSP and web apps for web tracking, CAPTCHA, XML escaping and IMS calls."
documented: true
available_in: [JSSP, WebApp]
not_available_in: [Workflow, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/xsl/form/web-core.xsl:938
  - datakit/xtk/eng/xsl/form/core.xsl:756
  - datakit/xtk/eng/xsl/form/core.xsl:932
  - datakit/nl/eng/js/shared/campaignCompat.js:1586
  - nlserver JS_GenerateTrackingTag
  - nlserver JS_CaptchaValidate
  - nlserver JS_CaptchaIDGen
  - nlserver JS_EscapeXmlString
  - nlserver JS_ImsCall
---

# Servlet functions

Global functions of JSSP and web apps for web tracking, CAPTCHA, XML escaping and IMS calls.

These functions exist in JSSP and web apps.

## Where it works

| Context | Available | Note |
|---|---|---|
| Workflow | no |  |
| JSSP | yes |  |
| Web app | yes |  |
| SOAP method | no |  |
| Content management | no |  |
| Typology rule | no |  |
| Delivery properties | no |  |
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Web tracking

### generateTrackingTag

```js
generateTrackingTag(request[, tagid][, folder])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `request` | object | yes |  | The `request` object. |
| `tagid` | string | no |  | Tag name. When empty, the last part of the request URI is used. |
| `folder` | string | no |  | Internal name of the folder for the tag. |

**Returns:** string. An HTML `<img>` tag. Write it to the page without escaping (`<%==`).  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The tag is an invisible image that calls the tracking server. The host comes from the tracking server URL option.

> **Trap:** the official docs say it returns JavaScript code. According to the server binary, it returns an image tag.

## CAPTCHA

The next two functions are undocumented. Adobe's web forms use them: test before you rely on them. The image itself comes from `/nms/jsp/captcha.jsp?captchaID=...`.

### CaptchaIDGen

```js
CaptchaIDGen()
```

Returns a new encrypted CAPTCHA ID as a string. Put it in the image URL and keep it for the check.

### CaptchaValidate

```js
CaptchaValidate(captchaId, answer)
```

Returns `true` if the answer is correct and `false` if not.

- It throws when the answer has fewer than 6 or more than 25 characters. It can also throw for an ID it cannot decrypt.
- An ID that starts with `__PLAINTEXT__` always gives `false`.
- The server may send the check to another application server over HTTP on port 8080.

## XML escaping

### escapeXmlString

```js
escapeXmlString(text)
```

Returns the text with XML special characters escaped. Undocumented. In other contexts, see [escaping functions](escaping-functions.md).

## IMS calls

> **Internal, do not use.**

### ImsCall

```js
ImsCall(method, path, bodyPairs, queryPairs, headerPairs[, flag[, ignoreErrors]])
```

It sends a request to the Adobe IMS server of the instance and returns the response body as a string. `method` is `GET` or `POST`. The three lists are flat arrays of names and values. The meaning of `flag` is not confirmed. With `ignoreErrors` set to `true`, a failed call returns the body instead of throwing. It is undocumented and no call was found in Adobe's code. For your own HTTP calls, use [HttpClientRequest](HttpClientRequest.md).

## Examples

Add a tracking tag to a JSSP:

```js
var tag = generateTrackingTag(request, "cusLandingPage");
document.write(tag);
```

## See also

[HttpServletRequest](HttpServletRequest.md), [HttpServletResponse](HttpServletResponse.md)

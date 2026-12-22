---
id: HttpServletResponse
title: "HttpServletResponse"
kind: class
build: "7 (9421)"
summary: "The HTTP response of a JSSP or web app, available as the global object response."
apis: [HttpServletResponse.setContentType, HttpServletResponse.sendRedirect, HttpServletResponse.addCookie, HttpServletResponse.addHeader, HttpServletResponse.sendError]
documented: true
available_in: [JSSP, WebApp]
not_available_in: [Workflow, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/api.js:79
  - datakit/xtk/eng/js/api.js:90
  - datakit/nms/eng/js/interaction.js:5601
  - datakit/nms/eng/jssp/imslogin.jssp:107
  - nlserver JS_JSServletContext_sendRedirect
  - nlserver JSServletContext::SendError
---

# HttpServletResponse

The HTTP response of a JSSP or web app, available as the global object response.

You do not create this object. In a JSSP or web app, the global object is `response`. The incoming data is in [HttpServletRequest](HttpServletRequest.md), available as `request`.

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

## Methods

### setContentType

```js
response.setContentType(contentType)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `contentType` | string | yes |  | MIME type, with a charset if needed, for example `application/json;charset=utf-8`. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### addHeader

```js
response.addHeader(name, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Header name. |
| `value` | string | yes |  | Header value. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### addCookie

```js
response.addCookie(cookie)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `cookie` | object | yes |  | A [Cookie](Cookie.md) object. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

A `Cookie` object has no `HttpOnly` property. Adobe's logon page writes a `Set-Cookie` header with `addHeader` when it needs `HttpOnly`.

### sendRedirect

```js
response.sendRedirect(location)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `location` | string | yes |  | A full URL, or a path on this server that starts with `/`. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Sends a temporary redirect.

> **Trap:** if the text does not start with `http`, the server puts its own URL directly in front of it. A relative path such as `page.jssp` gives a broken address. Start the path with `/`.

### sendError

```js
response.sendError(errorCode[, message])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `errorCode` | number | yes |  | HTTP status code. Adobe also uses it for `304` (not modified). |
| `message` | string | no |  | Plain text for the response body. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

It clears the response that was built so far, including headers. Then it sets the status and writes the message as plain UTF-8 text. A message of up to 512 characters is padded with spaces to 512.

> **Trap:** the script does not stop. Use `return` or `else` so that no more output is written.

## Examples

Return JSON and turn off caching:

```js
response.setContentType("application/json;charset=utf-8");
response.addHeader("Cache-Control", "no-store");
document.write(JSON.stringify({status: "ok"}));
```

Redirect to another page on the same server:

```js
response.sendRedirect("/cus/thanks.jssp");
```

## See also

[HttpServletRequest](HttpServletRequest.md), [Cookie](Cookie.md)

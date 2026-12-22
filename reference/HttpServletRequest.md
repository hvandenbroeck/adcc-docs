---
id: HttpServletRequest
title: "HttpServletRequest"
kind: class
build: "7 (9421)"
summary: "The incoming HTTP request of a JSSP or web app, available as the global object request."
apis: [HttpServletRequest.getHeader, HttpServletRequest.getParameter, HttpServletRequest.getUTF8Parameter, HttpServletRequest.forward, HttpServletRequest.getAttribute, HttpServletRequest.setAttribute, HttpServletRequest.getBodyAsString, HttpServletRequest.getRemoteAddr, HttpServletRequest.parameters, HttpServletRequest.cookies, HttpServletRequest.requestURI, HttpServletRequest.requestURL, HttpServletRequest.queryString, HttpServletRequest.servletPath, HttpServletRequest.contextPath, HttpServletRequest.pathInfo, HttpServletRequest.serverName, HttpServletRequest.serverPort, HttpServletRequest.serverURL, HttpServletRequest.attributes, HttpServletRequest.method]
documented: partly
available_in: [JSSP, WebApp]
not_available_in: [Workflow, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/jsspcontext.js:50
  - datakit/xtk/eng/js/jsspcontext.js:153
  - datakit/xtk/eng/js/formbase.js:1274
  - datakit/nms/eng/jssp/facebookCallback.jssp:21
  - nlserver JS_JSServletContext_getBodyAsString
  - nlserver JS_JSServletContext_getParameter
  - nlserver RequestGetProperty
---

# HttpServletRequest

The incoming HTTP request of a JSSP or web app, available as the global object request.

You do not create this object. In a JSSP or web app, the global object is `request`. To answer the request, use [HttpServletResponse](HttpServletResponse.md), available as `response`.

The official docs also list a `scheme` property. It was not found in the server binary. To test for HTTPS, Adobe's code checks the start of `serverURL`.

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

## Parameters and headers

### getParameter

```js
request.getParameter(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Parameter name. |

**Returns:** string.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Adobe's code treats a missing parameter as an empty value. Test with `if (!value)`, which also covers `null`.

### getUTF8Parameter

```js
request.getUTF8Parameter(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Parameter name. |

**Returns:** string.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

According to the server binary, it does the same as `getParameter`.

### getHeader

```js
request.getHeader(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Header name, for example `Content-Type`. |

**Returns:** string.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Test for a missing header with `if (!value)`.

## Body and client

### getBodyAsString

```js
request.getBodyAsString()
```

**Returns:** string.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

> **Trap:** the server reads the body line by line and adds `\n` after every line. Line endings can change and the result can end with an extra `\n`. A signature computed over the original bytes may then not match.

The body is read from a stream. Read it once and keep the result: a second call may return nothing.

### getRemoteAddr

```js
request.getRemoteAddr()
```

**Returns:** string.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The IP address of the client, or of the last proxy. See [findClientIP](web-security-functions.md) for the `X-Forwarded-For` header.

## Forward and attributes

### forward

```js
request.forward(location)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `location` | string | yes |  | Page on this server, such as another JSSP or web app. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Passes the request to another page on the server. The browser does not see it. The official docs say you must not send any output before this call. Return from your page right after it.

### setAttribute

```js
request.setAttribute(name, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Attribute name. |
| `value` | string | yes |  | Text value. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Stores a value on the request, for the page you forward to. Adobe's code clears a value by setting it to an empty string.

### getAttribute

```js
request.getAttribute(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Attribute name. |

**Returns:** string.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Properties

A property can be `null` when the request has no such part, for example `queryString` without parameters.

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `parameters` | object | read-only | official, used by Adobe | All parameters by name, one value each. Use `for...in` to list them. A missing name is `undefined`. |
| `cookies` | object | read-only | official, used by Adobe | [Cookie](Cookie.md) objects by name. A missing name is `undefined`. |
| `attributes` | object | read-only | **undocumented**, used by Adobe | Server-side attributes by name. After a forward, `attributes["jakarta.servlet.forward.request_uri"]` holds the original URI and `jakarta.servlet.forward.query_string` the original query. |
| `method` | string | read-only | official, used by Adobe | HTTP method, such as `GET` or `POST`. |
| `requestURI` | string | read-only | official, used by Adobe | Path of the request, without the query string. |
| `requestURL` | string | read-only | **undocumented**, used by Adobe | Full URL of the request, without the query string. |
| `queryString` | string | read-only | official, used by Adobe | Query string without the leading `?`. |
| `pathInfo` | string | read-only | official, used by Adobe | Extra path after the page name, with a leading `/`. |
| `servletPath` | string | read-only | official | Part of the path that selects the servlet. |
| `contextPath` | string | read-only | official | Part of the path that selects the web application context. |
| `serverName` | string | read-only | official | Host name of the server in the request. |
| `serverPort` | number | read-only | official | Port of the server. |
| `serverURL` | string | read-only | official, used by Adobe | Protocol and host of the server, without a path. It uses the `NLSSLURL` header or server settings when present. It can be empty. |

> **Trap:** without that header or a matching setting, `serverURL` starts with `https` only when the server port is 443. Behind a proxy, check the value on your instance.

## Examples

Accept only `POST` with a JSON body:

```js
if (request.method != "POST") {
  response.sendError(405, "Use POST");
} else {
  var body = request.getBodyAsString();
  var data = JSON.parse(body);
  logInfo("Received id " + data.id);
}
```

List all parameters:

```js
for (var name in request.parameters)
  logInfo(name + " = " + request.parameters[name]);
```

## See also

[HttpServletResponse](HttpServletResponse.md), [Cookie](Cookie.md)

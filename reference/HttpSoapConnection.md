---
id: HttpSoapConnection
title: "HttpSoapConnection"
kind: class
build: "7 (9421)"
summary: "The HTTP connection that a SoapService uses to reach a web service."
apis: [HttpSoapConnection.dispose, HttpSoapConnection.setHeader, HttpSoapConnection.addHeader, HttpSoapConnection.addCookie, HttpSoapConnection.addTokens]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/executionInstance.js:97
  - datakit/nms/eng/package/messageCenter.xml:1101
  - nlserver JS_HttpSoapConnection_Constructor
  - nlserver JS_CHttpSoapConnection_addTokens
---

# HttpSoapConnection

The HTTP connection that a SoapService uses to reach a web service.

```js
new HttpSoapConnection(url[, charset, soapVersion, async])
```

| Argument | Meaning |
|---|---|
| `url` | Address of the service. |
| `charset` | Character set, for example `"utf-8"`. |
| `soapVersion` | Number, default 1.0. Adobe's code passes `HttpSoapConnection.SOAP_11` or `0`. |
| `async` | `true` for [asynchronous calls](SoapService.md). Default `false`. |

The server checks the URL against its allow-list (`urlPermission` in `serverConf.xml`).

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

## Methods

Headers are sent with the calls made on this connection.

### setHeader

```js
httpSoapConnection.setHeader(name, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | HTTP header name. |
| `value` | string | yes |  | Header value. It replaces the default or earlier value. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

### addHeader

```js
httpSoapConnection.addHeader(name, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | HTTP header name. |
| `value` | string | yes |  | Header value. It is added as one more header field. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

These are HTTP headers. For SOAP headers, use the `header` property of [SoapService](SoapService.md).

### addCookie

```js
httpSoapConnection.addCookie(name, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Cookie name. |
| `value` | string | yes |  | Cookie value. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Undocumented, so test before you rely on it.

### addTokens

```js
httpSoapConnection.addTokens(sessionToken, securityToken)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `sessionToken` | string | yes |  | Session token of a logon to the remote Campaign instance. |
| `securityToken` | string | yes |  | Security token of the same logon. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Undocumented, but used by Adobe. According to the server binary, it sends the session token as the cookie `__sessiontoken` and the security token as the header `X-Security-Token`. Do not log the tokens.

### dispose

```js
httpSoapConnection.dispose()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Frees the connection without waiting for the garbage collector.

## Examples

Call another Campaign instance. `url`, `account` and `storedPassword` come from your external account:

```js
var url = "https://campaign.example.com/nl/jsp/soaprouter.jsp";
var account = "apiuser";
var storedPassword = vars.storedPassword;

var cnx = new HttpSoapConnection(url, "utf-8", HttpSoapConnection.SOAP_11);
var service = new SoapService(cnx, "xtk:session");
service.addMethod("GetOption", "xtk:session#GetOption",
  ["sessiontoken", "string", "name", "string"],
  ["value", "string", "type", "byte"]);

var tokens = NLWS.nmsExtAccount.LogonToRemoteInstance(
  "https://campaign.example.com", account, storedPassword);
cnx.addTokens(tokens[0], tokens[2]);
logInfo(service.GetOption("", "XtkDatabaseId")[0]);
service.dispose();
cnx.dispose();
```

## See also

[SoapService](SoapService.md), [HttpClientRequest](HttpClientRequest.md)

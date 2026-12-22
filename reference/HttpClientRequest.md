---
id: HttpClientRequest
title: "HttpClientRequest"
kind: class
build: "7 (9421)"
summary: "Sends HTTP requests from server-side JavaScript, synchronously or asynchronously."
apis: [HttpClientRequest.execute, HttpClientRequest.connect, HttpClientRequest.disconnect, HttpClientRequest.wait]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/androidPushConnectorV2.js:262
  - datakit/nms/eng/js/androidPushConnectorV2.js:499
  - datakit/crm/eng/js/mscrmConnector.js:860
  - datakit/crm/eng/js/connectorDataMgt.js:4748
  - datakit/nms/eng/js/extAccount.js:19
  - nlserver JS_HttpClientRequest_execute
---

# HttpClientRequest

Sends HTTP requests from server-side JavaScript, synchronously or asynchronously.

```js
new HttpClientRequest([url])
```

## Before you start

- The server checks every URL against its allow-list (`urlPermission` in `serverConf.xml`). For a URL outside the list, the `action` setting decides: `deny` (default) blocks it with an exception, `warn` logs a warning, `ignore` allows it.
- A 404 or 500 response is **not** an exception. Always check `response.code`.
- A failed connection does throw an exception.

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
| Delivery message (MTA, mirror page) | yes | Not listed in the official docs |
| Import/export script | yes | Not listed in the official docs |

Availability is inferred from the server binary. See [contexts](../contexts.md).

Avoid HTTP calls in message personalisation, even though the class exists there: they would run once per recipient and slow down sending.

## Request properties

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `url` | string | read/write | official | Address to call. You can also pass it to the constructor. |
| `method` | string | read/write | official, used by Adobe | HTTP method. Converted to upper case. Set it to `POST` when you send a body. |
| `header` | object | read-only | official, used by Adobe | Request headers, for example `request.header["Content-Type"]`. Names are not case-sensitive. |
| `body` | any | read/write | official, used by Adobe | Request body. A MemoryBuffer is sent as is. Other values are converted to text and encoded according to the `Content-Type` header. |
| `response` | HttpClientResponse | read-only | official, used by Adobe | The response, after a successful `execute`. |
| `complete` | function | read/write | official, used by Adobe | Called when an asynchronous request ends: `function(request, context, status)`. The status is `success`, `error` or `timeout`. |
| `codePage` | number | read/write | **undocumented**, used by Adobe | Code page used to encode a text body. Adobe's code sets it to UTF-8. |
| `enabledAuthModes` | number | read/write | **undocumented**, used by Adobe | Allowed authentication modes. Adobe's code uses 3; the meaning of the values is unknown. |
| `isCrmAuthUrlReq` | boolean | read/write | **undocumented**, used by Adobe | Internal: marks a CRM request that is expected to fail, so that the error is not logged. |

## Response properties

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `code` | number | read-only | official, used by Adobe | HTTP status code. |
| `message` | string | read-only | official, used by Adobe | Text that follows the status code. |
| `body` | MemoryBuffer | read-only | official, used by Adobe | The response body. Use `body.toString(response.codePage)` to get text. |
| `codePage` | number | read-only | official, used by Adobe | Code page of the response. |
| `header` | object | read-only | official, used by Adobe | Response headers, one value per name. |
| `headers` | object | read-only | official, used by Adobe | Response headers, an array of values per name. Use it for `Set-Cookie`. |

## Methods

### execute

```js
request.execute([useProxy][, async][, reuseAddress][, context][, timeout])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `useProxy` | boolean | no | `false` | Official docs: use a proxy. In this build the server's own proxy configuration decides, and this value appears to have no effect on new connections. |
| `async` | boolean | no | `false` | `true` returns immediately; the result goes to `complete`. |
| `reuseAddress` | boolean | no | `false` | **Missing from the official docs.** Sets address reuse on the socket. |
| `context` | any | no | `null` | Any value. It is passed to `complete` as second argument. |
| `timeout` | number | no | `0` | Maximum waiting time in milliseconds. Official default: 5 minutes. |

**Returns:** nothing. The result is in `request.response`.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

> **Trap:** the official docs show four arguments and leave out the third. If you follow them, `context` and `timeout` end up one position too early. Use `request.execute(false, true, true, context, 5000)`, as Adobe's own code does.

### connect

```js
request.connect([useProxy][, async][, reuseAddress])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `useProxy` | boolean | no | `false` | As for `execute`. |
| `async` | boolean | no | `false` | Use the same value as in the `execute` calls that follow. |
| `reuseAddress` | boolean | no | `false` | As for `execute`. Missing from the official docs. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Opens a connection that stays open for several `execute` calls. In this mode the server creates a fresh request after each call, so set `method`, `header` and `body` again before every `execute`.

### disconnect

```js
request.disconnect()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Closes a connection opened with `connect`.

### HttpClientRequest.wait (static)

```js
HttpClientRequest.wait(requests[, waitAll])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `requests` | array | yes |  | Array of asynchronous requests. Finished requests are removed from it. |
| `waitAll` | boolean | no | `true` | **Not in the official docs.** `true` (default) waits for all requests; `false` returns as soon as at least one has finished. |

**Returns:** number. The number of requests that are still running. The official docs say it returns nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Examples

Simple GET:

```js
var request = new HttpClientRequest("https://api.example.com/status");
request.execute();

var response = request.response;
if (response.code != 200)
  throw "HTTP error " + response.code + " " + response.message;
logInfo(response.body.toString(response.codePage));
```

POST with JSON:

```js
var request = new HttpClientRequest("https://api.example.com/orders");
request.method = "POST";
request.header["Content-Type"] = "application/json; charset=utf-8";
request.body = JSON.stringify({ customer: 12345, amount: 20 });
request.execute();

if (request.response.code >= 400)
  logWarning("Order refused: " + request.response.code);
```

Several requests at the same time:

```js
var urls = ["https://api.example.com/a", "https://api.example.com/b"];
var requests = [];

for each (var url in urls) {
  var request = new HttpClientRequest(url);
  request.complete = function (req, context, status) {
    if (status == "success")
      logInfo(context.url + ": " + req.response.code);
    else
      logWarning(context.url + ": " + status);
  };
  request.execute(false, true, true, { url: url }, 10000);
  requests.push(request);
}

HttpClientRequest.wait(requests);
```

## See also

`getUrl` (one-line GET), `MemoryBuffer`

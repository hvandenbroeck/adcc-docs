---
id: http-helper-functions
title: "HTTP helper functions"
kind: function
build: "7 (9421)"
summary: "getUrl reads a page as text. The other functions serve Adobe's Analytics and monitoring integrations."
apis: [getUrl, makeRequest, postAnalytics, sendToNewRelic, isNewRelicMonitoringEnabled, getWebView2Mode]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/wsdlToolbox.js:63
  - datakit/nms/eng/js/aaservice.js:151
  - datakit/nms/eng/js/aaservice.js:1740
  - datakit/nms/eng/package/messageCenterExec.xml:400
  - datakit/xtk/eng/xsl/form/web-core.xsl:165
  - nlserver JS_getUrl
  - nlserver JS_sendToNewRelic
---

# HTTP helper functions

getUrl reads a page as text. The other functions serve Adobe's Analytics and monitoring integrations.

`getUrl` is the only documented function here. For other HTTP work, for example `POST` or your own headers, use [HttpClientRequest](HttpClientRequest.md). The other functions are undocumented: test before you rely on them.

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

## Reading a URL

### getUrl

```js
getUrl(url[, timeout])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `url` | string | yes |  | Address to read. |
| `timeout` | number | no | `30.0` | Time limit in seconds. The server multiplies it by 1000 to set the session timeout in milliseconds. |

**Returns:** string. The response body as text, decoded with the character set of the response.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

It throws in these cases:

- The URL is not allowed by the server's URL permissions.
- It is a `file` URL.
- The connection fails or times out.
- The status code is not `200`.

> **Trap:** other success codes, such as `201` or `204`, also throw. Use [HttpClientRequest](HttpClientRequest.md) when you need the status code.

## Adobe Analytics

Adobe's Analytics code uses these two. They are not a general HTTP client.

### makeRequest

```js
makeRequest(moduleId, requestJson)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `moduleId` | string | yes |  | Integration module. Adobe's code passes its Analytics constant. |
| `requestJson` | string | yes |  | The request object as a JSON string, with `url`, `method`, `payload` and `header`. |

**Returns:** string. The response as a JSON string with `code`, `message` and `body`.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's wrapper retries after status `429` (too many requests). The function itself does not.

### postAnalytics

```js
postAnalytics(logTag, url, payloadJson[, headersJson])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `logTag` | string | yes |  | Tag for the log. |
| `url` | string | yes |  | Address for the `POST` request. |
| `payloadJson` | string | yes |  | Request body as a JSON string. |
| `headersJson` | string | no |  | Headers as a JSON string. |

**Returns:** string. The response as a JSON string with `code`, `message` and `body`.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Bad JSON throws.

## New Relic monitoring

### isNewRelicMonitoringEnabled

```js
isNewRelicMonitoringEnabled()
```

**Returns:** boolean.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

`true` when New Relic monitoring is enabled. The call starts monitoring first if it is not running.

### sendToNewRelic

```js
sendToNewRelic(eventType, eventName, numericNames, numericValues, stringNames, stringValues)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `eventType` | string | yes |  | Event type. `MessageCenterStat` is handled differently from other values. |
| `eventName` | string | yes |  | Event name. |
| `numericNames` | array | yes |  | Names of the number attributes. |
| `numericValues` | array | yes |  | Their values, in the same order. They are converted to integers. |
| `stringNames` | array | yes |  | Names of the text attributes. |
| `stringValues` | array | yes |  | Their values, in the same order. |

**Returns:** boolean. Always `true`, unless the arguments are wrong.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Web form editor

### getWebView2Mode

```js
getWebView2Mode()
```

**Returns:** number. The `webView2Mode` server setting, or `0` when absent.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's web forms load the older rich text editor for `0` and TinyMCE 6 for other values.

## Examples

Read a text file from a web server:

```js
try {
  var text = getUrl("https://www.example.com/terms.txt", 10);
  logInfo("Length: " + text.length);
} catch (e) {
  logWarning("Could not read the page: " + e);
}
```

## See also

[HttpClientRequest](HttpClientRequest.md)

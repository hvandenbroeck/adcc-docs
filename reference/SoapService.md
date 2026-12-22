---
id: SoapService
title: "SoapService"
kind: class
build: "7 (9421)"
summary: "Calls a SOAP web service. You declare each operation, then call it like a JavaScript function."
apis: [SoapService.wait, SoapService.dispose, SoapService.addMethod, SoapService.start, SoapService.header, SoapService.complete, SoapService.timeout]
documented: true
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/messageCenter.xml:1095
  - datakit/crm/eng/js/sfdcConnector.js:90
  - datakit/nms/eng/js/gdpr.js:1477
  - datakit/nms/eng/js/adobeGenesisConnection.js:91
  - nlserver JS_CSoapService_addMethod
  - nlserver JSSoapServiceCallMethod
  - nlserver JS_wait
---

# SoapService

Calls a SOAP web service. You declare each operation, then call it like a JavaScript function.

```js
new SoapService(connection, namespace)
```

`connection` is an [HttpSoapConnection](HttpSoapConnection.md). `namespace` is the XML namespace of the service, for example `xtk:queryDef`.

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

## Declare and call operations

### addMethod

```js
soapService.addMethod(name, action, arguments, responses[, requestNodeName][, responseNodeName])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Name of the operation. It becomes a callable method of this object. |
| `action` | string | yes |  | Value of the SOAPAction header. |
| `arguments` | array | yes |  | Flat array of name and type pairs, in call order. |
| `responses` | array | yes |  | Flat array of name and type pairs for the returned values. Use `[]` for none. |
| `requestNodeName` | string | no |  | XML node name of the request, if it differs from `name`. |
| `responseNodeName` | string | no |  | XML node name of the response, if it differs from the name followed by `Response`. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

After `addMethod("GetStatus", ...)`, you call `service.GetStatus(...)` with one value for each declared argument. Too few values throw.

| Declared responses | Result of the call |
|---|---|
| none | no value |
| one | that value |
| several | an array in the declared order: `result[0]`, `result[1]` |

Types: `string`, `boolean`, `byte`, `short`, `long`, `float`, `double`, `date`, `time`, `datetime`, `NLDocument`, `NLElement`, `NLRawXML`, `NLCollection`.

| Type | As argument | As response |
|---|---|---|
| `NLRawXML` | copies the whole XML node in place of the argument | the first child element of the response, which must be the only one |
| `NLCollection` | copies all child elements in place of the argument | the whole response |

A SOAP fault or a failed call throws. According to the server binary, the exception can carry the fault XML in a `soapFault` property.

For Campaign services, the first declared argument is usually the session token. Adobe's code passes `""` after it adds the tokens to the connection.

### header

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `header` | string or array | read/write | official, used by Adobe | XML put into the SOAP header of the calls. |

The official docs describe a string. Adobe's code assigns an array of E4X elements.

## Asynchronous calls

The connection must be asynchronous (fourth argument of [HttpSoapConnection](HttpSoapConnection.md)). No use of these calls was found in Adobe's code.

### start

```js
soapService.start(context, name[, ...args])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `context` | any | yes |  | Any value. It is passed to `complete`. |
| `name` | string | yes |  | Name of a declared operation. |
| `args` | any, repeatable | no |  | The arguments of the operation. |

**Returns:** null or SoapRequest. A request object with no properties or methods.  
**Evidence:** official documentation, server binary

Starting a second request while one runs on the same connection throws.

### complete

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `complete` | function | read/write | official | Called when a request ends. |

The official docs say the function takes four arguments: the service, the result, the context and the status. Their example uses another order, so test it. The status is `success`, `fault`, `error` or `timeout`. For `fault`, the result has `message` and `object`.

### timeout

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `timeout` | number | read/write | official | Maximum wait in milliseconds for asynchronous requests. Default: 5 minutes. |

### SoapService.wait (static)

```js
SoapService.wait(requests[, waitAll])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `requests` | array | yes |  | Array of requests returned by `start`. |
| `waitAll` | boolean | no |  | `false` returns as soon as one request has finished. Not in the official docs. |

**Returns:** number. A number: the requests still running. The official docs say it returns nothing.  
**Evidence:** official documentation, server binary

> **Trap:** the official docs say `wait` blocks until the SOAP requests end. According to the server binary, this function only looks at `HttpClientRequest` objects. It skips SOAP requests and returns at once. This was not tested. Test it before you rely on asynchronous SOAP calls, or use normal calls.

## Free resources

### dispose

```js
soapService.dispose()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Frees the object without waiting for the garbage collector. Dispose the connection too.

## Examples

Call an external service with several results:

```js
var cnx = new HttpSoapConnection("https://api.example.com/soap", "utf-8",
  HttpSoapConnection.SOAP_11);
var service = new SoapService(cnx, "urn:example");
service.addMethod("GetOrder", "urn:example#GetOrder",
  ["orderId", "string"],
  ["status", "string", "amount", "double"]);
try {
  var result = service.GetOrder("A-100");
  logInfo(result[0] + " " + result[1]);
} finally {
  service.dispose();
  cnx.dispose();
}
```

## See also

[HttpSoapConnection](HttpSoapConnection.md), [HttpClientRequest](HttpClientRequest.md)

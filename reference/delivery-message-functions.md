---
id: delivery-message-functions
title: "Delivery message functions"
kind: function
build: "7 (9421)"
summary: "Functions on the delivery and message objects used while messages are personalized."
apis: [cancelMessage, s_dlvMessage.getPropositionView, s_dlvMessage.patchRenderingUrls, s_dlvMessage.getParameter]
documented: false
available_in: [Typology rule, Delivery properties, Delivery message]
not_available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Import]
tested_live: false
sources:
  - datakit/nms/eng/package/purl.xml:192
  - datakit/nms/eng/package/core.xml:389
  - datakit/nms/eng/js/messageCenter.js:1019
  - nlserver JSCancelMessage
---

# Delivery message functions

Functions on the delivery and message objects used while messages are personalized.

These functions work only while a delivery prepares messages. They are undocumented, so test before you rely on them.

## Where it works

| Context | Available | Note |
|---|---|---|
| Workflow | no |  |
| JSSP | no |  |
| Web app | no |  |
| SOAP method | no |  |
| Content management | no |  |
| Typology rule | yes |  |
| Delivery properties | yes |  |
| Delivery message (MTA, mirror page) | yes |  |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## delivery object

### delivery.cancelMessage

```js
delivery.cancelMessage([reason])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `reason` | string | no |  | Text recorded as the error of the message. Without it, a default text is used. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

It stops the script for the current message and records the reason as that message's error. Code after the call does not run. In Adobe's code, personalization scripts use it to drop a message that cannot be built.

## message object

### message.getPropositionView

```js
message.getPropositionView(index, functionName[, format])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `index` | number | yes |  | Number. Probably the index of the proposition in the message. |
| `functionName` | string | yes |  | Name of the offer rendering function. This meaning is inferred from the binary. |
| `format` | string | no |  | Output format. |

**Returns:** string. The rendered text.  
**Evidence:** **undocumented**, server binary

Renders an offer proposition of the current message. No use was found in Adobe's code.

### message.patchRenderingUrls

```js
message.patchRenderingUrls(index, content[, functionName][, format])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `index` | number | yes |  | Number. Probably the index of the proposition in the message. |
| `content` | string | yes |  | Rendered text to change. |
| `functionName` | string | no |  | Name of the rendering function. The default is `htmlFunction`. |
| `format` | string | no |  | Output format. The default is `html`. |

**Returns:** string. The changed text.  
**Evidence:** **undocumented**, server binary

According to its name, rewrites the URLs in the content for that proposition. No use was found in Adobe's code.

### message.getParameter

```js
message.getParameter(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Parameter name. |

**Returns:** string. An empty string if there is no such parameter.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Reads a named parameter of the current message. Adobe's tracked-URL formula uses it to add values to the URL.

## Examples

Drop a message in a personalization script:

```jsp
<% if (recipient.firstName == "") delivery.cancelMessage("No first name"); %>
```

## See also

[logInfo](logInfo.md)

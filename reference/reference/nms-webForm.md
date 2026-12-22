---
id: nms-webForm
title: "nms:webForm methods"
kind: soap
build: "7 (9421)"
summary: "Serves the old version 4 web forms."
apis: [nms:webForm#GetFormInfo, nms:webForm#ValidateForm, nms:webForm#GenerateForm, nms:webForm#CompleteURLParams, nms:webForm#GetRcpIdFromConnectionString]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/webForm.xml
---

# nms:webForm methods

Serves the old version 4 web forms.

These methods serve version 4 web forms. New projects use web applications. No call was found in Adobe's shipped code, so test before you rely on them. Some are open to anonymous callers: check the access line.

### GetFormInfo

```js
nms.webForm.GetFormInfo(formParam)
```

| Parameter | Type | Description |
|---|---|---|
| `formParam` | XML document | Parameters (at least form name) |

**Returns:** an array with `webForm` (XML document): Form parameters, `xslForm` (XML document): XSL style sheet.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, schema

Returns the form definition and its XSL style sheet.

### ValidateForm

```js
nms.webForm.ValidateForm(formName, recipient)
```

| Parameter | Type | Description |
|---|---|---|
| `formName` | string | Form name |
| `recipient` | XML document | Recipient data to submit. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, schema

Submits data to the form.

### GenerateForm

```js
nms.webForm.GenerateForm(formName, mailMode)
```

| Parameter | Type | Description |
|---|---|---|
| `formName` | string | Form name |
| `mailMode` | boolean | Generate a form of type Mail |

**Returns:** `result` (string): Result of the application of the XSL on the form.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the form rendered as a string, for email or web.

### CompleteURLParams

```js
nms.webForm.CompleteURLParams(formName, xpathParams, recipient)
```

| Parameter | Type | Description |
|---|---|---|
| `formName` | string | Form name |
| `xpathParams` | string | Comma-separated list of XPaths to return |
| `recipient` | XML element | Recipient data |

**Returns:** `result` (string): Return parameters for the URL.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, schema

Returns URL parameters for the success page, built from the listed XPaths.

### GetRcpIdFromConnectionString

> **Internal, do not use.**

```js
nms.webForm.GetRcpIdFromConnectionString(connectionString)
```

| Parameter | Type | Description |
|---|---|---|
| `connectionString` | string | Connection string |

**Returns:** an array with `id` (string): External identifier, `cryptedId` (string): Encrypted identifier.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, schema

Turns a connection string into the identifiers of a recipient, including the encrypted one. Anyone can call it, so do not build features that depend on it. To identify a visitor, use the access control of a web application.

## See also

[nms:webApp methods](nms-webApp.md)

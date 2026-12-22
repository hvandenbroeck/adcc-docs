---
id: nms-mobileApp
title: "nms:mobileApp methods"
kind: soap
build: "7 (9421)"
summary: "Methods behind the mobile application wizard (nms:mobileApp), mainly for iOS push."
apis: [nms:mobileApp#iOSGenerateCertificate, nms:mobileApp#iOSTestConnection, nms:mobileApp#iOSResetConnectionCache, nms:mobileApp#iOSCreateProductionApp, nms:mobileApp#generateRegisterHookScript, nms:mobileApp#resetServiceMobileAppsCustomHook]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/iOSUtils.js
  - datakit/nms/eng/js/mobileApp.js
  - datakit/nms/eng/form/newMobileApp.xml
---

# nms:mobileApp methods

Methods behind the mobile application wizard (nms:mobileApp), mainly for iOS push.

`nms:mobileApp` stores the mobile applications that receive push notifications.

## iOS connection

### iOSGenerateCertificate

```js
nms.mobileApp.iOSGenerateCertificate(fileName, uuid)
```

| Parameter | Type | Description |
|---|---|---|
| `fileName` | string | File name inside the instance upload folder. |
| `uuid` | string | Application UUID. The function does not use it. |

**Returns:** `return` (string): The base64 version of the certificate.  
**Call on:** the schema (static)  
**Implemented in:** `nms:iOSUtils.js`  
**Evidence:** official documentation, schema

Returns the file as a base64 string, for the certificate or key field of the application. An empty file name returns `-1`. A read error throws.

> **Trap:** the call deletes the uploaded file. The result is secret material: never log it.

### iOSTestConnection

```js
nms.mobileApp.iOSTestConnection(xmlApplication)
```

| Parameter | Type | Description |
|---|---|---|
| `xmlApplication` | XML element | The application element with its authentication settings. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:iOSUtils.js`  
**Evidence:** official documentation, schema

Tests the connection to Apple's push service (APNs) through the iOS connector. It throws if settings are missing or the test fails.

### iOSResetConnectionCache

```js
nms.mobileApp.iOSResetConnectionCache()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:iOSUtils.js`  
**Evidence:** official documentation, schema

Clears the cached APNs connections, for example after you change a certificate.

### iOSCreateProductionApp

```js
nms.mobileApp.iOSCreateProductionApp(xmlApplication)
```

| Parameter | Type | Description |
|---|---|---|
| `xmlApplication` | XML element | The current application |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:iOSUtils.js`  
**Evidence:** official documentation, schema

Writes the element you pass as an `nms:mobileApp` record. The wizard uses it to save the production copy of an application.

## Registration fields

### generateRegisterHookScript

```js
nms.mobileApp.generateRegisterHookScript(additionalXmlNodes)
```

| Parameter | Type | Description |
|---|---|---|
| `additionalXmlNodes` | XML element | Element with `additionalNode` children. Each needs `parameterName` and `associateToPath`. |

**Returns:** `JSScriptStr` (string): JS script that enables you to link additional parameters to fields in the target mapping.  
**Call on:** the schema (static)  
**Implemented in:** `nms:mobileApp.js`  
**Evidence:** official documentation, schema

Returns the text of a `registerHook` function that copies the app's extra parameters into subscription fields. It throws if a child lacks one of the two attributes. It does not save the script.

### resetServiceMobileAppsCustomHook

```js
nms.mobileApp.resetServiceMobileAppsCustomHook(serviceContent)
```

| Parameter | Type | Description |
|---|---|---|
| `serviceContent` | XML element | Content of the current service node |

**Returns:** `serviceOut` (XML element): Content of the service node after processing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:mobileApp.js`  
**Evidence:** official documentation, schema

Returns the service element with an empty hook script and no extra fields on each of its applications. It only changes the XML: save it to apply the change.

## Examples

Generate a hook that stores one parameter:

```js
var fields = <additionalRegisterFields/>;
fields.appendChild(<additionalNode parameterName="shoeSize"
                                   associateToPath="@cusShoeSize"/>);
var script = nms.mobileApp.generateRegisterHookScript(fields);
logInfo(script);
```

Reset the connections after a certificate change:

```js
nms.mobileApp.iOSResetConnectionCache();
```

## See also

[Schema entities](schema-entities.md)

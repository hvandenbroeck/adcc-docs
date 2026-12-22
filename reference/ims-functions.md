---
id: ims-functions
title: "IMS functions"
kind: function
build: "7 (9421)"
summary: "Adobe IMS logon helpers used by Adobe's logon and integration code."
apis: [getBearerToken, IMSLoggedIn, useVault, getIMSAccessToken, getCampaignioUrlForImsLogin]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - datakit/nms/eng/js/macIntegration.js:189
  - datakit/nms/eng/js/macIntegration.js:276
  - datakit/nms/eng/jssp/imslogin.jssp:79
  - datakit/nms/eng/jssp/imslogin.jssp:91
  - nlserver JS_getIMSAccessToken
  - nlserver JS_getBearerToken
---

# IMS functions

Adobe IMS logon helpers used by Adobe's logon and integration code.

IMS is Adobe's identity service. These functions serve Adobe's own logon pages and integrations. All are undocumented: test before you rely on them.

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

## Functions

### IMSLoggedIn

```js
IMSLoggedIn()
```

**Returns:** boolean.  
**Evidence:** **undocumented**, server binary

`true` when the current session carries IMS information. No use was found in Adobe's code.

### useVault

```js
useVault()
```

**Returns:** boolean.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

`true` when the instance uses a secrets vault. Adobe's code then accepts an empty IMS client secret in the external account.

### getCampaignioUrlForImsLogin

```js
getCampaignioUrlForImsLogin()
```

**Returns:** string. A URL prefix from the server settings. It can be empty.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's IMS logon page puts it in front of the redirect server to build the redirect address.

### getBearerToken

> **Internal, do not use.** It returns the access token of the current session. Whoever has that token can act as the user. Never log it or send it to another service.

```js
getBearerToken()
```

**Returns:** string. The token, or an empty string when the session has none.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

To call your own external service, use credentials made for that service.

### getIMSAccessToken

> **Internal, do not use.** It exchanges an IMS authorization code for an access token, with the client secret of the instance. Only Adobe's logon page needs it.

```js
getIMSAccessToken(imsServer, clientId, authorizationCode, useVault)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `imsServer` | string | yes |  | IMS server. |
| `clientId` | string | yes |  | IMS client ID. |
| `authorizationCode` | string | yes |  | Code received on the logon callback. |
| `useVault` | boolean | yes |  | `true` takes the client secret from the vault. |

**Returns:** string. The access token. Errors throw.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## See also

[logon functions](logon-functions.md), [web security functions](web-security-functions.md)

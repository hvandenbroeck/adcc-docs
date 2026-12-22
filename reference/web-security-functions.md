---
id: web-security-functions
title: "Web security functions"
kind: function
build: "7 (9421)"
summary: "Checks used by Adobe's page framework for HTTP access, security tokens, error details and named rights."
apis: [findClientIP, checkHTTPAllowed, canShowErrors, useSecurityToken, httpOnlySessionCookie, getNewSecurityToken, secureIMSTokenInURL, canIgnoreSecurityTokenInFileRefURL, urlsWithoutSecurityToken, checkRight, encryptedTrackingPasswordChecker]
available_in: see each entry
tested_live: false
sources:
  - datakit/xtk/eng/js/jsspcontext.js:47
  - datakit/xtk/eng/js/jsspcontext.js:177
  - datakit/nms/eng/jssp/imslogin.jssp:139
  - datakit/crm/eng/jssp/sc.jssp:133
  - datakit/nl/eng/postupgrade.xml:6729
  - nlserver JS_checkHTTPAllowed
  - nlserver JS_findClientIP
  - nlserver JS_JSTDocument_checkRight
---

# Web security functions

Checks used by Adobe's page framework for HTTP access, security tokens, error details and named rights.

All these functions are undocumented. Most are plumbing for Adobe's JSSP and web app framework: test before you rely on them. The ones you are most likely to need are `canShowErrors` and `checkRight`.

## Client address and HTTP access

### findClientIP

```js
findClientIP(requestUrl, xForwardedFor, remoteAddr)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `requestUrl` | string | yes |  | Read but not used, according to the server binary. |
| `xForwardedFor` | string | yes |  | Value of the `X-Forwarded-For` header. When empty, the result is `remoteAddr`. |
| `remoteAddr` | string | yes |  | Address of the connection. |

**Returns:** string. The client IP address.  
**Available in:** every context  
**Evidence:** **undocumented**, server binary

If `xForwardedFor` holds one address and `remoteAddr` is `127.0.0.1` or `::1`, the result is that address. In other cases with a header value, the server picks the address from the header, according to the instance settings.

### checkHTTPAllowed

```js
checkHTTPAllowed(requestUrl, xForwardedFor, remoteAddr)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `requestUrl` | string | yes |  | URL of the request. |
| `xForwardedFor` | string | yes |  | Value of the `X-Forwarded-For` header. |
| `remoteAddr` | string | yes |  | Address of the connection. |

**Returns:** nothing. Throws when access is not allowed.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

It finds the client address as above, loads the security settings for that address, and checks whether this URL may be used. It also sets the values that `canShowErrors`, `useSecurityToken` and `httpOnlySessionCookie` read.

## Security settings of the current request

These values come from the security settings of the client address.

### canShowErrors

```js
canShowErrors()
```

**Returns:** boolean.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

`true` means you may show detailed error messages to this user. Otherwise show a general message.

### useSecurityToken

```js
useSecurityToken()
```

**Returns:** boolean.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

`true` means a security token must be used.

### httpOnlySessionCookie

```js
httpOnlySessionCookie()
```

**Returns:** boolean.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

`true` means the session token cookie is `HttpOnly`. Adobe's code then reads the token from the `__sessiontoken` cookie only. In the server binary it reads the same setting as `useSecurityToken`.

### getNewSecurityToken

> **Internal, do not use.** It returns a security token. Adobe's page framework uses it to refresh the token in a page.

```js
getNewSecurityToken(sessionToken, securityToken, canIgnoreSecurityToken)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `sessionToken` | string | yes |  | Current session token. |
| `securityToken` | string | yes |  | Current security token. |
| `canIgnoreSecurityToken` | boolean | yes |  | Skips the token check. |

**Returns:** string. A new security token, or an empty string when there is nothing to write. An invalid token can throw.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### secureIMSTokenInURL

```js
secureIMSTokenInURL()
```

**Returns:** boolean.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Reads the `secureIMSTokenInURL` setting of the IMS configuration on the server. It is `true` when the setting is absent. Adobe's IMS logon page then converts the token on the server.

### canIgnoreSecurityTokenInFileRefURL

```js
canIgnoreSecurityTokenInFileRefURL(requestURI)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `requestURI` | string | yes |  | URI of the request. |

**Returns:** boolean. `true` if the URI is in the server's list.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's code asks this only for `GET` requests.

### urlsWithoutSecurityToken

```js
urlsWithoutSecurityToken()
```

**Returns:** array of strings. The paths that need no security token.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Rights and upgrade checks

### checkRight

```js
checkRight(right)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `right` | string | yes |  | Name of the right, for example `admin`. |

**Returns:** nothing. Throws when the operator does not have the right.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, server binary

According to the server binary, it runs the same access check that protects restricted SOAP methods. No use was found in Adobe's code.

> **Trap:** it does not return `true` or `false`. Use `try` and `catch` to test a right.

### encryptedTrackingPasswordChecker

```js
encryptedTrackingPasswordChecker(message)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | Warning text to write to the log. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

It writes the message as a warning when the instance has a database ID but no tracking password. Adobe calls it from a post-upgrade script.

## Examples

Show error details only when allowed (JSSP):

```js
try {
  checkRight("admin");
  document.write("Welcome");
} catch (e) {
  document.write(canShowErrors() ? e.toString() : "An error occurred.");
}
```

## See also

[logon functions](logon-functions.md), [HttpServletRequest](HttpServletRequest.md)

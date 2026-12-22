---
id: visitor-functions
title: "Visitor functions"
kind: function
build: "7 (9421)"
summary: "Get the name of the visitor tracking cookie and create a new visitor ID."
apis: [visitorCookieName, genNewVisitorId]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - datakit/crm/eng/package/lead.xml:5911
  - datakit/nms/eng/js/interaction.js:5582
  - datakit/xtk/eng/js/shared/cookie.js:75
  - nlserver JS_JSTDocument_visitorCookieName
  - nlserver JS_JSTDocument_genNewVisitorId
---

# Visitor functions

Get the name of the visitor tracking cookie and create a new visitor ID.

Both functions are undocumented: test before you rely on them.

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
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Functions

### visitorCookieName

```js
visitorCookieName()
```

**Returns:** string. The cookie name from the instance settings. It is an empty string when none is configured.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Test the result before you use it as a key in `request.cookies`. Adobe's code falls back to the `uuid230` cookie. The cookie value can contain more than the ID. Adobe extracts the ID with `NL.Cookie.extractVisitorId`, defined in `xtk/js/shared/cookie.js`.

### genNewVisitorId

```js
genNewVisitorId()
```

**Returns:** string. A new visitor ID.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's code uses it only when a visitor cookie name is configured, and `getUUID` otherwise. The result is not a standard UUID.

## Examples

Read the visitor cookie (JSSP or web app):

```js
var cookieName = visitorCookieName();
if (cookieName && request.cookies[cookieName])
  logInfo("Visitor cookie found");
else
  logInfo("No visitor cookie");
```

## See also

[HttpServletRequest](HttpServletRequest.md), [Cookie](Cookie.md)

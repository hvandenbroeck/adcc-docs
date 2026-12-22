---
id: Cookie
title: "Cookie"
kind: class
build: "7 (9421)"
summary: "A browser cookie, read from request.cookies or sent with response.addCookie."
apis: [Cookie.name, Cookie.comment, Cookie.domain, Cookie.maxAge, Cookie.path, Cookie.secure, Cookie.value, Cookie.version]
documented: true
available_in: [JSSP, WebApp]
not_available_in: [Workflow, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/dashboardNavigation.js:95
  - datakit/nms/eng/js/interaction.js:5596
  - datakit/crm/eng/js/landingPageToolbox.js:534
  - nlserver JS_JSCookie_Constructor
  - nlserver CookieGetProperty
  - nlserver CookieSetProperty
---

# Cookie

A browser cookie, read from request.cookies or sent with response.addCookie.

```js
new Cookie(name, value)
```

Both arguments are strings. Creating the object does not send it. Call `response.addCookie(cookie)`.

To read the cookies of a request, use `request.cookies`. A browser sends only names and values, so do not expect the other properties on a received cookie.

## Where it works

| Context | Available | Note |
|---|---|---|
| Workflow | no |  |
| JSSP | yes |  |
| Web app | yes |  |
| SOAP method | no |  |
| Content management | no |  |
| Typology rule | no |  |
| Delivery properties | no |  |
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Properties

Pass text to the text properties. A text property without a value reads as `null`.

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `name` | string | read-only | official, used by Adobe | Cookie name. You set it in the constructor. |
| `value` | string | read/write | official, used by Adobe | Cookie value. Adobe's code applies `encodeURIComponent` when the value contains `|`. |
| `maxAge` | number | read/write | official, used by Adobe | Lifetime in seconds. `0` removes the cookie from the browser. |
| `path` | string | read/write | official, used by Adobe | URL path for which the browser sends the cookie. |
| `domain` | string | read/write | official | Domain for which the browser sends the cookie. |
| `secure` | boolean | read/write | official | `true` sends the cookie only over a secure connection. |
| `comment` | string | read/write | official | Description of the cookie. |
| `version` | number | read/write | official | Version of the cookie protocol. |

The class has no `HttpOnly` property. See [addCookie](HttpServletResponse.md).

## Examples

Set a cookie for 30 days:

```js
var cookie = new Cookie("cusLanguage", "en");
cookie.maxAge = 30 * 24 * 3600;
cookie.path = "/";
cookie.secure = true;
response.addCookie(cookie);
```

Read it on the next request:

```js
var language = "fr";
if (request.cookies.cusLanguage)
  language = request.cookies.cusLanguage.value;
```

Remove it:

```js
var oldCookie = new Cookie("cusLanguage", "");
oldCookie.maxAge = 0;
oldCookie.path = "/";
response.addCookie(oldCookie);
```

## See also

[HttpServletRequest](HttpServletRequest.md), [HttpServletResponse](HttpServletResponse.md)

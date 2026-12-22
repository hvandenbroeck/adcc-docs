---
id: logon-functions
title: "Logon functions"
kind: function
build: "7 (9421)"
summary: "Switch the operator that a server-side script runs as, and switch back."
apis: [logon, logonEscalation, logonWithUser, logonWithToken, logonWithContext]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/jsspcontext.js:187
  - datakit/nl/eng/postupgrade.xml:6895
  - datakit/nms/eng/jssp/facebookCallback.jssp:48
  - nlserver JS_logon
  - nlserver JS_logonEscalation
  - nlserver JS_logonWithToken
---

# Logon functions

Switch the operator that a server-side script runs as, and switch back.

A script runs with the rights of one operator. These functions change that operator while the script runs. Each switch function except `logonWithToken` returns an object for the previous operator. Keep it and pass it back to restore that operator.

Only `logon` is documented. The others are undocumented: test before you rely on them.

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

### logon

```js
logon(login[, password][, unused])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `login` | string | yes |  | A session token, an operator login, or an object returned by an earlier switch. |
| `password` | string | no |  | Password of the login. The official docs say it can be empty if the current operator has administrator rights. |
| `unused` | (ignored) | no |  | Read by no code. Leave it out. |

**Returns:** null or UserContext. An object for the previous operator. Errors throw.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The function acts on what you pass:

- A returned object restores that operator.
- Two strings are a login and a password.
- One string is handled as a session token, according to the server binary. Old Adobe code passes a login name in this form.

Every call to `logon` writes a warning to the log. Adobe's post-upgrade check also warns about scripts that contain ` logon(`. In Adobe's code, only deprecated files use it.

### logonEscalation

> **Internal, do not use.** It runs the rest of the script with the rights of another identity, so it gets around the access checks of the current operator. Adobe's own code uses it for server-side tasks.

```js
logonEscalation(login)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `login` | string | yes |  | Name of the identity, for example an operator login. |

**Returns:** null or UserContext. An object for the previous operator. Errors throw.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's code restores the previous operator with `logonWithContext`. The supported way to give a script more rights is to give them to the operator who runs it, for example with a group or a named right.

### logonWithUser

> **Trap:** this needs a password in the script. Do not store passwords in scripts. In Adobe's code, only a test page calls it.

```js
logonWithUser(login[, password])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `login` | string | yes |  | Operator login. |
| `password` | string | no |  | Password of the operator. |

**Returns:** null or UserContext. An object for the previous operator. A failed logon throws.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### logonWithToken

> **Internal, do not use.** It opens a session from security tokens. Adobe's page framework calls it to authenticate a web request.

```js
logonWithToken(sessionToken[, securityToken][, canIgnoreSecurityToken][, imsAccessToken])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `sessionToken` | string | yes |  | Session token. |
| `securityToken` | string | no |  | Security token that belongs to the session. |
| `canIgnoreSecurityToken` | boolean | no | `false` | Skips the security token check. |
| `imsAccessToken` | string | no |  | Adobe IMS access token. |

**Returns:** boolean. `false` means success. `true` means the session is not valid. Other errors throw.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

> **Trap:** the result is inverted. A truthy value means failure.

In a JSSP or web app, use Adobe's `NL.JSSPContext` authentication check instead of calling this.

### logonWithContext

```js
logonWithContext(context)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `context` | (ignored) | yes |  | The object returned by `logon`, `logonEscalation` or `logonWithUser`. |

**Returns:** null or UserContext. An object for the operator that was active before this call.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Pass only an object that one of those functions returned. The server does not check the type of the argument.

## Examples

Switch with a login and password given by the caller of your function, then restore:

```js
function runAsOperator(login, password, work) {
  var previous = logon(login, password);
  try {
    work();
  } finally {
    logonWithContext(previous);
  }
}
```

## See also

[web security functions](web-security-functions.md), [contexts](../contexts.md)

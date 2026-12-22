---
id: CurrentOperator
title: "Current operator"
kind: class
build: "7 (9421)"
summary: "Information and rights of the operator who runs the script, reached through application.operator."
apis: [CurrentOperator.hasRight, CurrentOperator.hasReportRight, CurrentOperator.login, CurrentOperator.id, CurrentOperator.computeString, CurrentOperator.groups, CurrentOperator.rights, CurrentOperator.timezone, CurrentOperator.locale, CurrentOperator.home]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/jssp/gdpr.jssp:25
  - datakit/xtk/eng/xsl/form/core.xsl:467
  - datakit/xtk/eng/js/folder.js:38
  - nlserver LoginGetProperty
---

# Current operator

Information and rights of the operator who runs the script, reached through application.operator.

You reach this object as `application.operator`.

In a workflow or another background job, the operator is the one the process runs as, which may not be you.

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

## Properties

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `login` | string | read-only | official, used by Adobe | Login name. |
| `id` | number | read-only | official, used by Adobe | Internal identifier. |
| `computeString` | string | read-only | official, used by Adobe | Display name, by default the name followed by the login. |
| `groups` | array of numbers | read-only | official | Identifiers of the operator's groups. |
| `rights` | array of strings | read-only | official | Names of the operator's rights. |
| `timezone` | string | read-only | official, used by Adobe | Time zone name. |
| `locale` | string | read-only | **undocumented** | Locale name. |
| `home` | string | read-only | official, used by Adobe | Full name of the operator's home folder. It may be empty. |

## Rights

### hasRight

```js
application.operator.hasRight(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Right name, such as `"admin"` or `"sql"`. |

**Returns:** boolean.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### hasReportRight

```js
application.operator.hasReportRight(internalName)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `internalName` | string | yes |  | Internal name of the report. |

**Returns:** boolean. `true` if a report with this name exists and the operator may open it.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Undocumented. It runs a query on each call.

## Examples

Refuse a page to operators without a right (JSSP):

```js
var operator = application.operator;
if (!operator.hasRight("admin")) {
  logWarning("Access refused for " + operator.login);
  response.sendError(401);
}
```

Fall back to the root folder:

```js
var home = application.operator.home || "/";
logInfo("Home folder: " + home);
```

## See also

[Application](Application.md)

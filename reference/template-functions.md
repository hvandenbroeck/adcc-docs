---
id: template-functions
title: "JavaScript template functions"
kind: function
build: "7 (9421)"
summary: "Evaluate and convert JavaScript templates (JST), the syntax used in personalized content."
apis: [expandJst, convertJst, digitalContentToJST, evaluateTemplate]
available_in: see each entry
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/js/interaction.js:5076
  - datakit/nms/eng/js/messageCenter.js:1195
  - datakit/crm/eng/js/connectorDataMgt.js:744
  - nlserver JS_EvaluateTemplate
  - nlserver JS_ConvertJst
  - nlserver JS_JSTDocument_expandJst
  - nlserver JS_digitalContentToJST
---

# JavaScript template functions

Evaluate and convert JavaScript templates (JST), the syntax used in personalized content.

A JavaScript template is text with `<%= expression %>` and `<% code %>` tags. In a workflow, `evaluateTemplate` runs one. The other functions prepare template source; they are undocumented, so test before you rely on them.

## Where it works

`evaluateTemplate` works in workflows only:

| Context | Available | Note |
|---|---|---|
| Workflow | yes |  |
| JSSP | no |  |
| Web app | no |  |
| SOAP method | no |  |
| Content management | no |  |
| Typology rule | no |  |
| Delivery properties | no |  |
| Delivery message (MTA, mirror page) | no |  |
| Import/export script | no |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

`digitalContentToJST` works in every context. `expandJst` and `convertJst` work in all contexts except message sending and import scripts.

## Functions

### evaluateTemplate

```js
evaluateTemplate(template)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `template` | string | yes |  | The template source. |

**Returns:** string. The text with the tags replaced.  
**Available in:** workflow only  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

It takes exactly one argument. The code runs in the current workflow activity, so it can read the activity variables. A script error in the template throws an exception.

### expandJst

```js
expandJst(source[, format])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `source` | string | yes |  | Template source. |
| `format` | string | no |  | Format of the content. Default `"html"`. Other values are not confirmed. |

**Returns:** string. The expanded template source.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Adobe's code calls it before `convertJst`, to expand the content that the template includes.

### convertJst

```js
convertJst(source[, startTag])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `source` | string | yes |  | Template source. |
| `startTag` | string | no |  | Default `"<script>"`. Its effect is not confirmed. |

**Returns:** string. JavaScript source code.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

It does not run the template. It returns code that writes the output with `document.write` and `document.writeraw`. Adobe's code replaces those calls with its own functions and then evaluates the code.

> **Trap:** Evaluating the result runs every script tag of the template. Do not do this with content from untrusted users.

### digitalContentToJST

```js
digitalContentToJST(html)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `html` | string | yes |  | HTML made with the Digital Content Editor. |

**Returns:** string. HTML with standard template tags.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

It turns the tags of the Digital Content Editor into `<% include %>` tags. Adobe's code does this only when the content editing mode of the template is DCE.

## Examples

Build a file name in a workflow script:

```js
var fileName = evaluateTemplate("export_<%= new Date().getFullYear() %>.csv");
vars.filename = fileName;
logInfo(fileName);
```

Look at the code made from a template:

```js
var code = convertJst("Hello <%= name %>");
logInfo(code);
```

## See also

[XSLT functions](xslt-functions.md), [Delivery content functions](delivery-content-functions.md)

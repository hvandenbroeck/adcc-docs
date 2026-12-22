---
id: expression-functions
title: "Expression analysis functions"
kind: function
build: "7 (9421)"
summary: "Parse query expressions against a schema and check which fields they use."
apis: [analyzeExprAccessibility, analyzeExpr, analyzeExprEx, parseExprToAST, parseExprToASTEx]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - datakit/nms/eng/js/interaction.js:3833
  - datakit/nms/eng/js/interaction.js:5976
  - datakit/xtk/eng/js/xtkexpr.js:11
  - nlserver JS_JSTDocument_analyzeExpr
---

# Expression analysis functions

Parse query expressions against a schema and check which fields they use.

These functions take a query expression (such as `@firstName + ' ' + @lastName`) and a schema. They are undocumented, so test before you rely on them. An expression that cannot be parsed throws an exception.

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

## Entries

### analyzeExprAccessibility

```js
analyzeExprAccessibility(expr, schemaId, unused[, login])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `expr` | string | yes |  | Expression to check. |
| `schemaId` | string | yes |  | Schema of the expression. |
| `unused` | string | yes |  | Required string. The server binary reads it but does not appear to use it. Adobe's code passes `""`. |
| `login` | string | no |  | Operator whose access is checked. If omitted or empty, the result is always empty. |

**Returns:** string. An empty string if no replacement is needed.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Checks whether the operator may see the fields of the expression. If not, it returns a masked value, written as a literal, to use instead of the expression.

### analyzeExpr

```js
analyzeExpr(expr, schemaId[, contextPath][, relocatePath])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `expr` | string | yes |  | Expression to analyze. |
| `schemaId` | string | yes |  | Schema of the expression. |
| `contextPath` | string | no |  | Path passed to the parser as the starting point. Adobe's code passes `""`. |
| `relocatePath` | string | no |  | Path that the expression is rewritten against. |

**Returns:** XML element. An `expr` element.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

The result has one `<xpath value="..."/>` child for each field used. Its `serialized` attribute holds the expression written back as text, with the rewrite applied.

### analyzeExprEx

```js
analyzeExprEx(expr, schemaId[, contextPath][, relocatePath])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `expr` | string | yes |  | Expression to analyze. |
| `schemaId` | string | yes |  | Schema of the expression. |
| `contextPath` | string | no |  | As for `analyzeExpr`. |
| `relocatePath` | string | no |  | As for `analyzeExpr`. |

**Returns:** DOMDocument. Same content as `analyzeExpr`, as a DOM document.  
**Evidence:** **undocumented**, server binary

### parseExprToAST

```js
parseExprToAST(expr, schemaId[, contextPath])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `expr` | string | yes |  | Expression to parse. |
| `schemaId` | string | yes |  | Schema of the expression. |
| `contextPath` | string | no |  | Parent path or object that the expression is relative to. |

**Returns:** XML element. An `expr` element holding the syntax tree.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

The tree has elements such as `operator`, `function`, `xpath` and `string`, each with a `value` attribute. Adobe's code walks it to translate expressions to JavaScript (`xtk:xtkexpr.js`).

### parseExprToASTEx

```js
parseExprToASTEx(expr, schemaId[, contextPath])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `expr` | string | yes |  | Expression to parse. |
| `schemaId` | string | yes |  | Schema of the expression. |
| `contextPath` | string | no |  | As for `parseExprToAST`. |

**Returns:** DOMDocument. Same tree, as a DOM document.  
**Evidence:** **undocumented**, server binary

## Examples

List the fields that an expression uses:

```js
var result = analyzeExpr("@firstName + ' ' + @lastName", "nms:recipient");
for each (var path in result.xpath.@value)
  logInfo(String(path));
```

## See also

[xtk.queryDef ExecuteQuery](xtk-queryDef-ExecuteQuery.md)

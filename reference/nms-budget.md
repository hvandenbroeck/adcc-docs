---
id: nms-budget
title: "nms:budget"
kind: soap
build: "7 (9421)"
summary: "Methods that calculate and update campaign budgets, expense lines and invoices."
apis: [nms:budget#CalcCostVentilationTotal, nms:budget#CalcBudgetCategoryTotal, nms:budget#UpdateRealCostFromExpenseLine, nms:budget#ComputationExpenseLine, nms:budget#ForceBudgetCalculation, nms:budget#UpdateInvoice]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/budget.xml
  - datakit/nms/eng/js/budget.js
  - datakit/nms/eng/js/operation.js:855
---

# nms:budget

Methods that calculate and update campaign budgets, expense lines and invoices.

These methods support budgets in campaigns.

## Totals

These two methods only add numbers in the XML that you pass. They do not read the database.

### CalcCostVentilationTotal

```js
nms.budget.CalcCostVentilationTotal(budgetParameters, costXPath)
```

| Parameter | Type | Description |
|---|---|---|
| `budgetParameters` | XML element | XML element that holds the cost lines. |
| `costXPath` | string | Name of the child elements to add up. The code uses it as a direct child name. |

**Returns:** `result` (number): Result.  
**Call on:** the schema (static)  
**Implemented in:** `nms:budget.js`  
**Evidence:** official documentation, schema

Adds the `amount` attributes of those children.

### CalcBudgetCategoryTotal

```js
nms.budget.CalcBudgetCategoryTotal(budget)
```

| Parameter | Type | Description |
|---|---|---|
| `budget` | XML element | Budget item |

**Returns:** `result` (number): Result.  
**Call on:** the schema (static)  
**Implemented in:** `nms:budget.js`  
**Evidence:** official documentation, schema

Adds the `amount` attributes of the `budgetCategory` children.

## Update records

### UpdateRealCostFromExpenseLine

```js
nms.budget.UpdateRealCostFromExpenseLine(id, schema, budgetParameters)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | number | Delivery/Task identifier |
| `schema` | string | `nms:delivery` or `nms:task`. Other values do nothing. |
| `budgetParameters` | XML element | Budget item on the entity |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:budget.js`  
**Evidence:** official documentation, schema

Writes the budget parameters on the record and marks the calculation as waiting. It deletes cost lines of the record that are missing from `budgetParameters`.

> **Trap:** pass every `realCostVentilation` line that you want to keep.

### ComputationExpenseLine

```js
nms.budget.ComputationExpenseLine(id, schema)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | number | Entity ID |
| `schema` | string | Entity schema |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:budget.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Calculates the expense lines of a delivery or task. Adobe calls it when a delivery with a budget, created outside a workflow, is approved by hand.

### ForceBudgetCalculation

```js
nms.budget.ForceBudgetCalculation(id, schema)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | number | Entity ID |
| `schema` | string | Entity schema |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:budget.js`  
**Evidence:** official documentation, schema

Requests a new calculation for the deliveries of a campaign, and for its tasks if the MRM package is installed.

> **Trap:** it acts only when `schema` is `nms:operation`. Other schemas do nothing and raise no error.

### UpdateInvoice

```js
nms.budget.UpdateInvoice(invoiceId)
```

| Parameter | Type | Description |
|---|---|---|
| `invoiceId` | number | Invoice ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:budget.js`  
**Evidence:** official documentation, schema

Recalculates the invoice from its lines: `amount` from lines not yet settled, `settledAmount` from settled lines. It then updates the invoiced total of the budget.

## Examples

```js
nms.budget.ComputationExpenseLine(1234, "nms:delivery");
```

```js
var campaignId = 5678;
nms.budget.ForceBudgetCalculation(campaignId, "nms:operation");
```

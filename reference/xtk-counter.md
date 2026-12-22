---
id: xtk-counter
title: "xtk:counter#IncreaseValue"
kind: soap
build: "7 (9421)"
summary: "Increases a named counter and returns the new value."
apis: [xtk:counter#IncreaseValue]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/counter.xml
---

# xtk:counter#IncreaseValue

Increases a named counter and returns the new value.

A counter (`xtk:counter`) holds a number with a unique internal name. Schema default values use counters to build readable identifiers.

### IncreaseValue

```js
xtk.counter.IncreaseValue(name)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Counter name |

**Returns:** `value` (number): New value of counter.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Adds to the counter and returns the new value. What happens when no counter has this name is not confirmed. Create the counter in the console first.

The number is used up even if your script fails later, so gaps are possible.

## Examples

Build an order reference:

```js
var number = xtk.counter.IncreaseValue("cusOrder");
logInfo("ORDER-" + number);
```

## See also

[ID and date functions](id-and-date-functions.md)

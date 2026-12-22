---
id: nms-typologyRule
title: "nms:typologyRule#GenerateVolumeLines"
kind: soap
build: "7 (9421)"
summary: "Creates availability lines for a capacity rule over a repeated schedule."
apis: [nms:typologyRule#GenerateVolumeLines]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/typologyRule.xml
  - datakit/nms/eng/form/volumeLineScheduler.xml:31
---

# nms:typologyRule#GenerateVolumeLines

Creates availability lines for a capacity rule over a repeated schedule.

Capacity rules limit how many messages or contacts can be processed in a period. Their availability lines state the capacity per period.

### GenerateVolumeLines

```js
nms.typologyRule.GenerateVolumeLines(ruleId, lineDuration, quantity, scheduling, subChannel)
```

| Parameter | Type | Description |
|---|---|---|
| `ruleId` | number | Rule ID |
| `lineDuration` | timespan | Availability time per line |
| `quantity` | number | Quantity available |
| `scheduling` | string | Generation parameters |
| `subChannel` | string | Logical sub-channel ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Generates the lines. The console wizard builds the `scheduling` value, and its format is not confirmed. Use the wizard unless you have a tested value.

## See also

[nms:stock#Calculate](nms-stock.md)

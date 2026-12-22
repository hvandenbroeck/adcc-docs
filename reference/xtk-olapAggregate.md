---
id: xtk-olapAggregate
title: "xtk:olapAggregate (cube aggregates)"
kind: soap
build: "7 (9421)"
summary: "Server methods that prepare the workflow of a cube aggregate and update an aggregate."
apis: [xtk:olapAggregate#FillWorkflow, xtk:olapAggregate#InvalidAggregate]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/olapAggregate.xml
  - datakit/xtk/eng/form/newWorkflowAgg.xml:20
---

# xtk:olapAggregate (cube aggregates)

Server methods that prepare the workflow of a cube aggregate and update an aggregate.

The `xtk:olapAggregate` schema stores the aggregates of cubes. An aggregate holds precomputed data. To compute one, use `ComputeAggregate` in [xtk:olapCube](xtk-olapCube.md).

### FillWorkflow
Completes a workflow document for an aggregate and returns it. Adobe's form for a new aggregate workflow calls it.

```js
xtk.olapAggregate.FillWorkflow(workflow, aggregate)
```

| Parameter | Type | Description |
|---|---|---|
| `workflow` | XML element | The workflow |
| `aggregate` | XML element | The aggregate |

**Returns:** `result` (XML element): The finished workflow.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### InvalidAggregate
Returns a modified copy of the aggregate. Its name suggests that it marks the aggregate as out of date (not confirmed).

```js
xtk.olapAggregate.InvalidAggregate(aggregate)
```

| Parameter | Type | Description |
|---|---|---|
| `aggregate` | XML element | The aggregate |

**Returns:** `result` (XML element): The modified aggregate.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## See also

[xtk:olapCube](xtk-olapCube.md)

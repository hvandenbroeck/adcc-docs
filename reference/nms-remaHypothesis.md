---
id: nms-remaHypothesis
title: "nms:remaHypothesis methods"
kind: soap
build: "7 (9421)"
summary: "Schedules, calculates and stops response hypotheses, which measure the reactions to a delivery."
apis: [nms:remaHypothesis#Schedule, nms:remaHypothesis#RunHypothesis, nms:remaHypothesis#Start, nms:remaHypothesis#Stop]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/remaHypothesis.xml
  - datakit/nms/eng/package/campaign.xml:2798
  - datakit/nms/eng/js/operation.js:106
  - datakit/nms/eng/navtree/response.xml:46
---

# nms:remaHypothesis methods

Schedules, calculates and stops response hypotheses, which measure the reactions to a delivery.

These methods need the response manager package (`nms:response`).

### Schedule

```js
nms.remaHypothesis.Schedule(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Hypothesis ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Plans the calculation. The Start button of the console calls this method. The campaign jobs workflow starts the job later.

### Start

```js
nms.remaHypothesis.Start(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Hypothesis ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Starts the calculation now. The campaign jobs workflow calls it for each pending job, within a limit of running jobs. To respect that limit, use `Schedule` in your own code.

### Stop

```js
nms.remaHypothesis.Stop(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Hypothesis ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Stops a hypothesis. Adobe's code calls it for each hypothesis when it cancels a delivery.

### RunHypothesis

```js
remaHypothesis.RunHypothesis()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

Calculates the hypothesis on a record. No call was found in Adobe's shipped code, so test before you rely on it.

## Examples

Schedule one hypothesis:

```js
nms.remaHypothesis.Schedule("4521");
```

## See also

[nms:simulation methods](nms-simulation.md)

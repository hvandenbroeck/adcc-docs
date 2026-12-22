---
id: nms-simulation
title: "nms:simulation methods"
kind: soap
build: "7 (9421)"
summary: "Schedules, runs and stops delivery and offer simulations, and builds their scope."
apis: [nms:simulation#Schedule, nms:simulation#Start, nms:simulation#Stop, nms:simulation#SimulateDeliveries, nms:simulation#AddDeliveries, nms:simulation#AddOperations, nms:simulation#AddPrograms, nms:simulation#AddPlans, nms:simulation#SimulateOffers]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/simulation.xml
  - datakit/nms/eng/js/simulation.js:327
  - datakit/nms/eng/js/interaction.js:6571
  - datakit/nms/eng/package/campaign.xml:2804
  - datakit/nms/eng/navtree/campaign.xml:240
---

# nms:simulation methods

Schedules, runs and stops delivery and offer simulations, and builds their scope.

A simulation estimates the result of a set of deliveries, or of offers, before anything is sent.

## Running

### Schedule

```js
nms.simulation.Schedule(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Simulation ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Plans the simulation. The Start button of the console calls this method.

### Start

```js
nms.simulation.Start(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Simulation ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Starts the simulation now. The campaign jobs workflow calls it for each pending job. In your own code, prefer `Schedule`.

### Stop

```js
nms.simulation.Stop(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Simulation ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Ends a running simulation. The console warns that it cannot be resumed.

### SimulateDeliveries

```js
simulation.SimulateDeliveries()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Implemented in:** `nms:simulation.js`  
**Evidence:** official documentation, schema

Runs the delivery simulation of a record. It does nothing when the record has no ID or is not a delivery simulation (type 0). It needs a login in the execution settings of the record, and runs as that operator.

### SimulateOffers

```js
simulation.SimulateOffers()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Implemented in:** `nms:interaction.js`  
**Evidence:** official documentation, schema

Runs an offer simulation. It needs the Interaction package.

## Building the scope

These four methods serve the simulation form. Each takes a `selection` and the current `entity`, and returns the entity with new `simulationItem` rows. They remove the last row of the entity first (the form's empty row). Nothing is saved.

### AddDeliveries

```js
nms.simulation.AddDeliveries(type, selection, entity)
```

| Parameter | Type | Description |
|---|---|---|
| `type` | number | What the selection contains: 0 deliveries, 1 campaigns, 2 programs, 3 plans. |
| `selection` | XML element | Element containing the selected identifiers |
| `entity` | XML element | Input entity |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Implemented in:** `nms:simulation.js`  
**Evidence:** official documentation, schema

Adds deliveries, found directly or through the selected campaigns, programs or plans.

### AddOperations

```js
nms.simulation.AddOperations(type, selection, entity)
```

| Parameter | Type | Description |
|---|---|---|
| `type` | number | Selection type |
| `selection` | XML element | Element containing the selected identifiers |
| `entity` | XML element | Input entity |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Implemented in:** `nms:simulation.js`  
**Evidence:** official documentation, schema

Adds campaigns. The method does not use the `type` argument.

### AddPrograms

```js
nms.simulation.AddPrograms(selection, entity)
```

| Parameter | Type | Description |
|---|---|---|
| `selection` | XML element | Element containing the selected identifiers |
| `entity` | XML element | Input entity |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Implemented in:** `nms:simulation.js`  
**Evidence:** official documentation, schema

Adds programs.

### AddPlans

```js
nms.simulation.AddPlans(selection, entity)
```

| Parameter | Type | Description |
|---|---|---|
| `selection` | XML element | Element containing the selected identifiers |
| `entity` | XML element | Input entity |

**Returns:** `result` (XML element): Result.  
**Call on:** the schema (static)  
**Implemented in:** `nms:simulation.js`  
**Evidence:** official documentation, schema

Adds plans.

## Examples

Schedule a saved simulation:

```js
nms.simulation.Schedule("2310");
```

## See also

[nms:remaHypothesis methods](nms-remaHypothesis.md)

---
id: nms-replicationStrategy
title: "nms:replicationStrategy methods"
kind: soap
build: "7 (9421)"
summary: "Sets up and runs the copy of staging table data to the Full FDA cloud database."
apis: [nms:replicationStrategy#CreateReplicationStrategy, nms:replicationStrategy#StartReplicateStagingData]
tested_live: false
sources:
  - datakit/nms/eng/schema/replicationStrategy.xml
---

# nms:replicationStrategy methods

Sets up and runs the copy of staging table data to the Full FDA cloud database.

With Full FDA, single-record writes can go to a local staging table first. These methods copy that data to the cloud database. They are **undocumented** and no call was found in Adobe's shipped code. Test before you rely on them.

### CreateReplicationStrategy

```js
nms.replicationStrategy.CreateReplicationStrategy(stagingSchema, updateFields, reconciliationFields)
```

| Parameter | Type | Description |
|---|---|---|
| `stagingSchema` | string | Staging schema ID |
| `updateFields` | string | Fields updated by unitary calls |
| `reconciliationFields` | string | Reconciliation fields used to determine insert or update operation |

**Returns:** `id` (number): ID of replication strategy.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Creates the replication strategy for a staging schema and returns its ID. If one exists, you get the existing ID.

### StartReplicateStagingData

```js
nms.replicationStrategy.StartReplicateStagingData(sourceSchema)
```

| Parameter | Type | Description |
|---|---|---|
| `sourceSchema` | string | Staging schema ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Copies the data of the staging table to the cloud table.

## Examples

```js
nms.replicationStrategy.StartReplicateStagingData("cus:orderStaging");
```

## See also

[FFDA functions](ffda-functions.md)

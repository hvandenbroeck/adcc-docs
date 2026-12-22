---
id: xtk-sql
title: "xtk:sql"
kind: soap
build: "7 (9421)"
summary: "Runs a SQL script that is stored in Campaign as an xtk:sql record."
apis: [xtk:sql#Execute]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/sql.xml
  - datakit/xtk/eng/navtree/core.xml:375
---

# xtk:sql

Runs a SQL script that is stored in Campaign as an xtk:sql record.

The `xtk:sql` schema stores SQL scripts, identified by namespace and name. Its definition of `Execute` is the same as in [xtk:sqlDM](xtk-sqlDM.md). A difference in behaviour between the two is not confirmed.

### Execute

Runs a stored script. The caller needs SQL rights.

```js
xtk.sql.Execute(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Script ID as `namespace:name`. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `sql`  
**Evidence:** official documentation, schema

Adobe's shipped scripts do not call this method. To run a SQL string from a script, see [sqlExec](sqlExec.md).

> **Trap:** a SQL script can change the database for good, and it skips the Campaign schema logic. Review the script before you run it.

## Examples

```js
xtk.sql.Execute("cus:purgeStoreStaging");
```

## See also

[sqlExec](sqlExec.md), [xtk:sqlDM](xtk-sqlDM.md)

---
id: xtk-sqlDM
title: "xtk:sqlDM"
kind: soap
build: "7 (9421)"
summary: "Runs a SQL script that is stored in Campaign as an xtk:sqlDM record."
apis: [xtk:sqlDM#Execute]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/sqlDM.xml
  - datakit/xtk/eng/navtree/core.xml:375
---

# xtk:sqlDM

Runs a SQL script that is stored in Campaign as an xtk:sqlDM record.

The `xtk:sqlDM` schema stores SQL scripts, identified by namespace and name. Its definition of `Execute` is the same as in [xtk:sql](xtk-sql.md). A difference in behaviour between the two is not confirmed.

### Execute

Runs a stored script. The caller needs SQL rights.

```js
xtk.sqlDM.Execute(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Script ID as `namespace:name`. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `sql`  
**Evidence:** **undocumented**, schema

Adobe's shipped scripts do not call this method. To run a SQL string from a script, see [sqlExec](sqlExec.md).

> **Trap:** a SQL script can change the database for good, and it skips the Campaign schema logic. Review the script before you run it.

## Examples

```js
xtk.sqlDM.Execute("cus:purgeStoreStaging");
```

## See also

[sqlExec](sqlExec.md), [xtk:sql](xtk-sql.md)

---
id: ffda-functions
title: "Full FDA (FFDA) functions"
kind: function
build: "7 (9421)"
summary: "Internal helpers for instances that store data in a cloud database with Full FDA."
apis: [getFFDAReplicationConfig, getXXLSchemaId, IsFfda, createFullFDAReportContext, releaseFullFDAReportContext]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - datakit/xxl/eng/js/fullfda.js:201
  - datakit/xxl/eng/js/fullfda.js:671
  - datakit/nms/eng/js/messageCenter.js:2365
  - datakit/nms/eng/package/report.xml:2573
  - nlserver CFFDAToolbox, GetFFDAReplicationConfig
---

# Full FDA (FFDA) functions

Internal helpers for instances that store data in a cloud database with Full FDA.

With Full FDA (FFDA), the data lives in an external cloud database. Some schemas then have a second version, called the XXL schema, that points to that database. These functions support that setup.

None of them is in the official docs. Adobe uses them in its own FFDA code. Test before you rely on them. The server binary shows no right check in these functions.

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

## Checks and schema names

### IsFfda

Tells whether a data source is a Full FDA database. Note the capital `I`.

```js
IsFfda(dataSource)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `dataSource` | string | yes |  | Data source of a schema, such as `"nms:extAccount:cusCloud"`. |

**Returns:** number. `1` for an FFDA data source, `0` otherwise.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

According to the server binary, an empty value, `default` and `file` return `0`. For other values it reads the external database account with that name. A missing or inactive account throws an exception.

### getXXLSchemaId

Returns the name of the XXL schema that matches a schema.

```js
getXXLSchemaId(schemaId)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Schema name, such as `"nms:offer"`. |

**Returns:** string. Schema name of the XXL version.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

According to the server binary, a name that is already an XXL schema is returned unchanged. The function needs exactly one FFDA external account. Otherwise it throws. Adobe's code calls it only when FFDA is in use.

## Reports

### createFullFDAReportContext

Makes the queries of a report use the XXL schemas. Adobe calls it in report scripts.

```js
createFullFDAReportContext(schemaId)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `schemaId` | string | yes |  | Main schema of the report. An empty string applies the context without this check. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

According to the server binary, it does nothing if the package `xxl:fullfdaMkt` is not installed, or if the schema has no XXL version and is not on the FFDA data source.

### releaseFullFDAReportContext

Removes the context that `createFullFDAReportContext` added. Without such a context it does nothing.

```js
releaseFullFDAReportContext()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

> **Trap:** While the context is active, a query on a schema can read the XXL data. Release it in a `finally` block. Adobe's reports also release it before a query on a schema that must stay local, then create it again.

## Replication setup

### getFFDAReplicationConfig

Builds the list of schemas to replicate for one FFDA external account. It is a step of Adobe's FFDA deployment and is not meant for other code.

```js
getFFDAReplicationConfig(extAccount[, install])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `extAccount` | XML or DOMDocument | yes |  | XML of the external account. The function reads its `name`, `xxlSchemaSuffix` and `replicationWarehouse` attributes. |
| `install` | boolean | no | `true` | Value written to the `install` attribute. Default: `true`. |

**Returns:** XML element. A `<params>` element with `dataSource`, `policy` and `install` attributes and one `srcSchema` child per schema.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## Examples

Use the XXL schema only on an FFDA instance (workflow):

```js
var offerSchema = "nms:offer";
if (application.hasPackage("xxl:fullfdaMkt"))
  offerSchema = getXXLSchemaId(offerSchema);
logInfo("Schema: " + offerSchema);
```

Check a data source:

```js
var dataSource = "nms:extAccount:cusCloud";
if (IsFfda(dataSource))
  logInfo("Data is in the cloud database");
```

## See also

[SQL table functions](sql-table-functions.md), [sqlExecOnDataSource](sqlExecOnDataSource.md)

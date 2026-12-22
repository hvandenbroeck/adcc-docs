---
id: id-and-date-functions
title: "ID and date functions"
kind: function
build: "7 (9421)"
summary: "getNewIdRange reserves identifiers for bulk inserts and getCurrentDate returns the date of the database server."
apis: [getNewIdRange, getCurrentDate]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Import]
not_available_in: [Delivery message]
tested_live: false
sources:
  - official 2017 reference
  - datakit/crm/eng/js/scoringAndDistribution.js:537
  - datakit/nms/eng/package/campaign.xml:1354
  - nlserver JS_getNewIdRange, JS_getCurrentDate
---

# ID and date functions

getNewIdRange reserves identifiers for bulk inserts and getCurrentDate returns the date of the database server.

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
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

## Identifiers

### getNewIdRange

Reserves a block of identifiers from a database sequence. Use it when you insert many rows with SQL and each row needs a primary key. This function is not in the official docs; test before you rely on it.

```js
getNewIdRange(count[, sequence][, dataSource])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `count` | number | yes |  | Number of identifiers to reserve. |
| `sequence` | string | no |  | Name of the sequence. Default: `XtkNewId`. |
| `dataSource` | string | no |  | Data source of the sequence. According to the server binary, it can be ignored when the script already has a database connection. |

**Returns:** number. The first identifier of the block.  
**Needs right:** SQL (or admin)  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

The operator needs the SQL right. Otherwise the call throws an exception.

Use the identifiers from the returned value up to the returned value plus `count - 1`. For a single row in an SQL statement, you can use the `$(id)` placeholder of [sqlExec](sqlExec.md) instead.

## Date

### getCurrentDate

Returns the current date and time of the database server. Use it when dates must be compared with dates stored in the database. `new Date()` uses the clock of the application server instead.

```js
getCurrentDate()
```

**Returns:** date. Date and time of the database server.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Examples

Reserve three identifiers (workflow):

```js
var firstId = getNewIdRange(3);
var names = ["red", "green", "blue"];
for (var i = 0; i < names.length; i++)
  sqlExec("INSERT INTO CusColor (iColorId, sName) VALUES ($(l), $(sz))",
    firstId + i, names[i]);
```

Get the time one hour from now:

```js
var next = getCurrentDate();
next.setTime(next.getTime() + 60 * 60 * 1000);
logInfo("Next run: " + next);
```

## See also

[sqlExec](sqlExec.md), [sqlGet functions](sqlGet-functions.md)

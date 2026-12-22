---
id: Application
title: "application object"
kind: class
build: "7 (9421)"
summary: "Gives information about the instance and the current session, and access to schemas, database keys and connections."
apis: [Application.hasPackage, Application.getSchema, Application.getDBMSType, Application.getNewId, Application.getNewIds, Application.getConnection, Application.getTimezoneJson, Application.getServerTimezone, Application.getCurrentTimezone, Application.setTimezone, Application.onLog, Application.onTrace, Application.IsMacUser, Application.IsAudienceUser, Application.buildNumber, Application.buildVersion, Application.instanceName, Application.instanceVarDir, Application.instanceConfDir, Application.instanceUploadDir, Application.operator, Application.arg, Application.lang, Application.locale, Application.isTrace, Application.isOOOInstalled, Application.hostName, Application.isMtaUsesMomentum]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/jssp/delivery.jssp:30
  - datakit/xtk/eng/js/package.js:797
  - datakit/nms/eng/package/optimizeCleanup.xml:33
  - nlserver ApplicationGetProperty
  - nlserver s_ApplicationMethods
---

# application object

Gives information about the instance and the current session, and access to schemas, database keys and connections.

Use the global object `application`. Some Adobe scripts also write `Application`.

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

## Properties

All properties are read-only.

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `buildNumber` | number | read-only | official, used by Adobe | Build number of the server. |
| `buildVersion` | string | read-only | **undocumented**, used by Adobe | Version of the server, as `major.minor`. |
| `instanceName` | string | read-only | official, used by Adobe | Name of the instance. |
| `instanceVarDir` | string | read-only | official, used by Adobe | Path of the instance `var` folder. |
| `instanceConfDir` | string | read-only | **undocumented** | Path of a configuration folder. The binary returns the base folder without adding the instance name. Check the value on your server. |
| `instanceUploadDir` | string | read-only | official, used by Adobe | Path of the upload folder, including a change made in the server configuration. |
| `operator` | CurrentOperator | read-only | official, used by Adobe | The current operator. See [CurrentOperator](CurrentOperator.md). |
| `arg` | string | read-only | **undocumented**, used by Adobe | Value of the `-arg:` option of `nlserver javascript`. Empty otherwise. |
| `lang` | string | read-only | **undocumented**, used by Adobe | Instance language as three letters, such as `eng` or `fra`. |
| `locale` | string | read-only | official, used by Adobe | Instance locale, such as `en-US`. |
| `isTrace` | boolean | read-only | **undocumented** | `true` if tracing is on. |
| `isOOOInstalled` | boolean | read-only | **undocumented**, used by Adobe | `true` if the OpenOffice program file `soffice.bin` is found on the server. |
| `hostName` | string | read-only | **undocumented** | Host name of the server. |
| `isMtaUsesMomentum` | boolean | read-only | **undocumented**, used by Adobe | `true` if the server configuration sets `useMomentum`. |

## Schemas and packages

### hasPackage

```js
application.hasPackage(name)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Package name, such as `"nms:interaction"`. |

**Returns:** boolean.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### getSchema

```js
application.getSchema(name[, checkIfUpdated])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Schema name, such as `"nms:recipient"`. |
| `checkIfUpdated` | boolean | no | `true` | Check the cache for a newer version. |

**Returns:** Schema. A schema object.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The official docs say a missing schema throws an exception. Adobe's code also tests the result for null, so handle both.

### getDBMSType

```js
application.getDBMSType([dataSource])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `dataSource` | string | no |  | External account, such as `"nms:extAccount:cusData"`. Default: the main database. |

**Returns:** string. Values such as `postgresql`, `oracle` or `mssql`.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Database

### getConnection

```js
application.getConnection([dataSource])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `dataSource` | string | no |  | Data source name. Default: the main database. |

**Returns:** DBEngine. A new connection.  
**Needs right:** SQL (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Needs the SQL right. Call `dispose()` when you finish.

### getNewId

```js
application.getNewId([sequence])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `sequence` | string | no |  | Sequence name. The default is `XtkNewId`. |

**Returns:** number.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Reserves one new primary key value.

### getNewIds

```js
application.getNewIds([count][, sequence])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `count` | number | no | `0` | How many values. The default is `0`. |
| `sequence` | string | no |  | Sequence name. The default is `XtkNewId`. |

**Returns:** array or null or number. An array of numbers.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

## Time zones

### getTimezoneJson

```js
application.getTimezoneJson([timezone])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `timezone` | string | no |  | Time zone name. Default: the operator's time zone. |

**Returns:** string. JSON text.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The JSON is a list of `{startDate, offset}` entries. Both are in milliseconds, and `offset` is the difference from UTC.

### getServerTimezone

```js
application.getServerTimezone()
```

**Returns:** string. Time zone name of the server.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### getCurrentTimezone

```js
application.getCurrentTimezone()
```

**Returns:** string. Time zone name in effect for the session.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

A comment in Adobe's code warns that without a logged-on user this may not be the zone you expect.

### setTimezone

```js
application.setTimezone([timezone])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `timezone` | string | no |  | Time zone name. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Sets the time zone of the current script.

## Log interception

### onLog

```js
application.onLog([handler])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `handler` | any | no | `null` | Function to add. Call without it to remove the last one added. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

The handler receives an object with `type` (0 error, 1 warning, 2 info, 3 status, 4 verbose), `code` and `message`. The newest handler runs first. Return `true` to stop older handlers from receiving the message. Messages written inside the handler are not intercepted.

### onTrace

```js
application.onTrace([handler])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `handler` | any | no | `null` | Function to add. Call without it to remove the last one added. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

The same idea for trace messages. The object has `gravity`, `type` and `message`.

## User checks

These are undocumented. Note the capital `I`.

### IsMacUser

```js
application.IsMacUser()
```

**Returns:** boolean.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

According to the server binary, `true` only if the `nms:macIntegration` package is installed and a value of the session, which was not identified, is not empty. "Mac" means Adobe Marketing Cloud here, not an Apple computer.

### IsAudienceUser

```js
application.IsAudienceUser()
```

**Returns:** boolean.  
**Evidence:** **undocumented**, server binary

The same check for the `nms:aamIntegration` package.

## Examples

Use a feature only if its package is installed:

```js
if (application.hasPackage("nms:interaction"))
  logInfo("Interaction is installed on " + application.instanceName);
```

Run SQL and free the connection:

```js
var cnx = application.getConnection();
try {
  cnx.execute("UPDATE CusTable SET iStatus = 0 WHERE iStatus IS NULL");
}
finally {
  cnx.dispose();
}
```

## See also

[CurrentOperator](CurrentOperator.md), [sqlExec](sqlExec.md)

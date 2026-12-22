---
id: nms-remoteTracking
title: "nms:remoteTracking methods"
kind: soap
build: "7 (9421)"
summary: "The protocol between the marketing instance and its tracking and redirection servers."
apis: [nms:remoteTracking#GetTrackingLogs4, nms:remoteTracking#GetTrackingLogs, nms:remoteTracking#PushTrackingLogsFFDA, nms:remoteTracking#PushTrackingInfo, nms:remoteTracking#GetTrackingInfo, nms:remoteTracking#RegisterInstance, nms:remoteTracking#CreateInstance, nms:remoteTracking#CreateInstanceEx, nms:remoteTracking#PushRelayInfo]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/remoteTracking.xml
---

# nms:remoteTracking methods

The protocol between the marketing instance and its tracking and redirection servers.

Campaign calls these methods itself, mostly from technical workflows, to exchange data with the redirection servers. No use in scripts was found in Adobe's shipped JavaScript. Do not call them in your own code: reading logs this way or pushing data can disturb tracking. To read tracking results, query the tracking logs with [`xtk:queryDef#ExecuteQuery`](xtk-queryDef-ExecuteQuery.md).

## Read tracking logs

`pointer` marks the position in the log. Pass the returned value to the next call. A `logCount` of 0 means the default batch size.

### GetTrackingLogs

```js
nms.remoteTracking.GetTrackingLogs(instance, dbId, version, pointer, logCount)
```

| Parameter | Type | Description |
|---|---|---|
| `instance` | string | Short identifier |
| `dbId` | string | Database identifier for customer performing a delivery |
| `version` | number | Tracking log version |
| `pointer` | string (also returned) | Identifier (serialized int64) of log from which logs should be retrieved. |
| `logCount` | number (also returned) | Number of logs to retrieve for the request (0 means default value), number of logs returned by response. |

**Returns:** an array with `pointer` (string): Identifier (serialized int64) of log from which logs should be retrieved, `logCount` (number): Number of logs to retrieve for the request (0 means default value), number of logs returned by response, `logs` (string): Logs retrieved, `srvDate` (Date): GMT time of server at the moment of log retrieval request.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Collects logs from the tracking server, with a log format version.

### GetTrackingLogs4

```js
nms.remoteTracking.GetTrackingLogs4(instance, dbId, pointer, logCount)
```

| Parameter | Type | Description |
|---|---|---|
| `instance` | string | Short identifier |
| `dbId` | string | Database identifier for customer performing a delivery |
| `pointer` | string (also returned) | Identifier (serialized int64) of log from which logs should be retrieved. |
| `logCount` | number (also returned) | Number of logs to retrieve for the request (0 means default value), number of logs returned by response. |

**Returns:** an array with `pointer` (string): Identifier (serialized int64) of log from which logs should be retrieved, `logCount` (number): Number of logs to retrieve for the request (0 means default value), number of logs returned by response, `logs` (string): Logs retrieved, `srvDate` (Date): GMT time of server at the moment of log retrieval request.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

The same, in a format introduced after version 4.00.

### PushTrackingLogsFFDA

```js
nms.remoteTracking.PushTrackingLogsFFDA(instance, dbId, version, logCount, pointer)
```

| Parameter | Type | Description |
|---|---|---|
| `instance` | string | Short identifier |
| `dbId` | string | Database identifier for customer performing a delivery |
| `version` | number | Tracking log version |
| `logCount` | number | Number of logs to retrieve from tracking servers in a batch (0 means default value). |
| `pointer` | string (also returned) | Identifier (serialized int64) of log from which logs should be retrieved. |

**Returns:** `pointer` (string): Identifier (serialized int64) of log from which logs should be retrieved.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Pushes tracking logs to the Full FDA cloud database.

## Delivery information

### PushTrackingInfo

```js
nms.remoteTracking.PushTrackingInfo(instance, dbId, jobId, document)
```

| Parameter | Type | Description |
|---|---|---|
| `instance` | string | Instance name |
| `dbId` | string | Database identifier for customer performing a delivery |
| `jobId` | string | Delivery ID. |
| `document` | XML document | Document containing the tracking information for this delivery |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Uploads the information of a delivery (such as its links) to the tracking server.

### GetTrackingInfo

```js
nms.remoteTracking.GetTrackingInfo(instance, dbId, deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `instance` | string | Instance name |
| `dbId` | string | Database identifier for customer performing a delivery |
| `deliveryId` | string | Delivery ID. |

**Returns:** `document` (XML document): Document containing the tracking information for this delivery.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Lets a redirection server download the information of a delivery.

### PushRelayInfo

```js
nms.remoteTracking.PushRelayInfo(instance, dbId, document)
```

| Parameter | Type | Description |
|---|---|---|
| `instance` | string | Instance name |
| `dbId` | string | Customer database identifier |
| `document` | XML document | Document containing data |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Uploads delivery data to the tracking servers.

## Tracking instances

These methods set up an instance on a tracking server. Use the deployment tools for this task.

### RegisterInstance

```js
nms.remoteTracking.RegisterInstance(instanceName, dbId, lang)
```

| Parameter | Type | Description |
|---|---|---|
| `instanceName` | string | Name of the instance to approve |
| `dbId` | string | Database identifier for customer performing a delivery |
| `lang` | string | Instance language |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Approves a tracking instance.

### CreateInstance

```js
nms.remoteTracking.CreateInstance(instanceName, hosts, dbId, cryptedPwd, lang)
```

| Parameter | Type | Description |
|---|---|---|
| `instanceName` | string | Name of the instance to create |
| `hosts` | string | DNS masks associated with the instance |
| `dbId` | string | Database identifier for customer performing a delivery |
| `cryptedPwd` | string | Encrypted password used for tracking |
| `lang` | string | Instance language |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Creates a tracking instance. It takes an encrypted password; never write that value in code or logs.

### CreateInstanceEx

```js
nms.remoteTracking.CreateInstanceEx(instanceName, hosts, dbId, cryptedPwd, lang, imsOrgId)
```

| Parameter | Type | Description |
|---|---|---|
| `instanceName` | string | Name of the instance to create |
| `hosts` | string | DNS masks associated with the instance |
| `dbId` | string | Database identifier for customer performing a delivery |
| `cryptedPwd` | string | Encrypted password used for tracking |
| `lang` | string | Instance language |
| `imsOrgId` | string | IMS organization ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Like `CreateInstance`, with an IMS organization ID.

## See also

[xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md)

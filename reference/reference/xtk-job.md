---
id: xtk-job
title: "xtk:job methods"
kind: soap
build: "7 (9421)"
summary: "Submit long operations as jobs, follow their progress, and pause or cancel them."
apis: [xtk:job#Execute, xtk:job#Submit, xtk:job#SubmitSoapCall, xtk:job#SubmitFromModel, xtk:job#Cancel, xtk:job#WaitJobCancelled, xtk:job#Pause, xtk:job#CheckIfJobInProcess, xtk:job#GetJobsInProcess, xtk:job#GetStatus, xtk:job#GetResult, xtk:job#HasWarning, xtk:job#FilesExist, xtk:job#GetServerDiskSpace]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/srcSchema/job.xml:11
  - datakit/xtk/eng/navtree/core.xml
  - web/core/widgets/jobProgressIndicatorInDialog.js:269
---

# xtk:job methods

Submit long operations as jobs, follow their progress, and pause or cancel them.

The `xtk:job` schema stores batch jobs that run on the application server, such as imports and exports.

## The job interface

These methods belong to an interface named `xtk:jobInterface`. A schema gets them when it declares `implements="xtk:jobInterface"`. In Adobe's shipped schemas these are `xtk:job`, `xtk:enum`, `xtk:abstractForm` and `nms:includeView`. A job runs one method of such an entity, with progress and logs.

Adobe's web interface shows how the calls look:

- To start, it calls `SubmitSoapCall` for the service `xtk:jobInterface|<schema>`. It sends a `job` element with the schema of the entity in `@xtkschema`, and the SOAP call to run.
- To follow and stop the job, it calls `GetStatus` and `Cancel` on `xtk:jobInterface` with the job ID.

The call examples on this page use `xtk.job`. No server script in Adobe's code calls these methods, so test before you rely on them.

Deliveries use their own method, `nms.delivery.SubmitJob`, not the methods on this page.

## Start a job

`Execute`, `Submit` and `SubmitSoapCall` are called on a job object. They return the job ID.

### Execute
Runs the method and waits until it ends. There is no progress information and you cannot cancel. The ID can be returned even if the job failed.

```js
job.Execute(methodName)
```

| Parameter | Type | Description |
|---|---|---|
| `methodName` | string | Name of the method to call on entity |

**Returns:** `id` (string): Identifier of the job created (returned even of the job has failed if created in the database).  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### Submit
Queues the method and returns without waiting.

```js
job.Submit(methodName)
```

| Parameter | Type | Description |
|---|---|---|
| `methodName` | string | Name of the method to call on entity |

**Returns:** `id` (string): Identifier of job just created.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### SubmitSoapCall
Like `Submit`, but you give the call as XML, so it can have parameters.

```js
job.SubmitSoapCall(soapCall)
```

| Parameter | Type | Description |
|---|---|---|
| `soapCall` | XML element | Method to call for the entity |

**Returns:** `id` (string): Identifier of job just created.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### SubmitFromModel
Creates a job from a job template and runs a method on it.

```js
xtk.job.SubmitFromModel(schema, where, methodName, diff, async)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Schema of the job template. |
| `where` | string | Expression that selects the template. |
| `methodName` | string | Method to run. |
| `diff` | XML element | XML content added to the template. |
| `async` | boolean | `true` to return without waiting. |

**Returns:** `jobId` (number): Identifier of job just created.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Follow a job

### GetStatus
Returns the job status, new log entries and progress properties. Pass the ID of the last log entry that you received in `lastLogId`, and 0 the first time. The same entry can come back twice, so compare the IDs.

```js
xtk.job.GetStatus(id, lastLogId, maxLogCount)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Job identifier |
| `lastLogId` | number | Identifier of the last log entry returned in the previous call |
| `maxLogCount` | number | Maximum number of log entries to send |

**Returns:** an array with `status` (number): Job status, `returnLogs` (XML element): Log messages, `properties` (XML element): Properties (progress...).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Job status values: 0 being edited, 2 running, 3 cancel in progress, 4 canceled, 5 finished, 6 finished with errors, 7 pause in progress, 8 paused, 9 server shutdown in progress.

### GetResult
Returns the result of a finished job as SOAP XML. It raises an error if the job has not finished, is persisted, or does not have `keepResult` set to `true`. **Undocumented** in Adobe's official reference.

```js
xtk.job.GetResult(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Job identifier |

**Returns:** `response` (string): Job result as SOAP XML.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### HasWarning
Tells whether the job logged a warning or an error.

```js
xtk.job.HasWarning(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Job identifier |

**Returns:** `hasWarning` (boolean): Returns 'true' if there has been at least one warning or error message.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetJobsInProcess
Returns the running jobs, except external ones.

```js
xtk.job.GetJobsInProcess()
```

**Returns:** `jobInfo` (XML document): Returned document.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### CheckIfJobInProcess
Tells whether a job process still runs on a computer. `pid` is the process ID stored in the job (`@pid`), although Adobe's label says "job identifier".

```js
xtk.job.CheckIfJobInProcess(pid, hostName)
```

| Parameter | Type | Description |
|---|---|---|
| `pid` | number | Process ID, see `@pid` of the job. |
| `hostName` | string | Computer where the job was started. |

**Returns:** `result` (boolean): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Pause and cancel

### Pause
Asks a running job to pause. The status goes through "pause in progress". The console offers this for imports.

```js
xtk.job.Pause(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Job identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Cancel
Asks a running job to stop. The status goes through "cancel in progress", so the job can still run when the call returns.

```js
xtk.job.Cancel(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Job identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### WaitJobCancelled
Waits until the job is canceled, for at most `timeout` seconds. What happens on timeout is not confirmed.

```js
xtk.job.WaitJobCancelled(id, timeout)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Job identifier |
| `timeout` | number | Maximum wait (in seconds) |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Upload helpers

### FilesExist
Checks which files are already on the server, by name and MD5 key.

```js
xtk.job.FilesExist(files)
```

| Parameter | Type | Description |
|---|---|---|
| `files` | XML document | List of files (@name) and their MD5 keys (@md5) and Boolean indicating if it can be a resource (@checkResource). |

**Returns:** `exist` (XML document): List of results (@md5 and @exists).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetServerDiskSpace
Returns the disk space of the upload folder, or 0 on error. **Undocumented** in Adobe's official reference.

```js
xtk.job.GetServerDiskSpace()
```

**Returns:** `serverDiskSpace` (number): Returns 0 if there is any error.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

## Examples

Read the status and logs of a job. `GetStatus` returns an array.

```js
var res = xtk.job.GetStatus("12345", 0, 100);
var status = res[0];
var logs = res[1];
logInfo("Job status: " + status);
```

Cancel a job and wait up to 60 seconds:

```js
xtk.job.Cancel("12345");
xtk.job.WaitJobCancelled("12345", 60);
```

## See also

[xtk:workflow methods](xtk-workflow.md), [xtk:queryDef methods](xtk-queryDef.md)

---
id: nms-delivery
title: "nms:delivery methods"
kind: soap
build: "7 (9421)"
summary: "SOAP methods that prepare, send, control, preview and monitor deliveries, including the mid-sourcing and transactional message methods."
apis: [nms:delivery#PrepareTargetImpl, nms:delivery#PrepareMessageImpl, nms:delivery#PrepareTarget, nms:delivery#PrioritizeTarget, nms:delivery#PrepareMessage, nms:delivery#Prepare, nms:delivery#PrepareAndStart, nms:delivery#PrepareNotification, nms:delivery#PrepareProof, nms:delivery#PrepareFromId, nms:delivery#HtmlToText, nms:delivery#DiagnoseHTML, nms:delivery#Play, nms:delivery#Pause, nms:delivery#Stop, nms:delivery#LaunchFCP, nms:delivery#LoadExpandedContents, nms:delivery#BuildPreviewFromId, nms:delivery#BuildPreview, nms:delivery#SaveUrlInfo, nms:delivery#GetFilesToDownload, nms:delivery#UpdateImageConfig, nms:delivery#GetDlStatusAndLogs, nms:delivery#CollectLogs, nms:delivery#PrioritizeLogs, nms:delivery#ExecuteJob, nms:delivery#SubmitJob, nms:delivery#SubmitDelivery, nms:delivery#SubmitNotification, nms:delivery#CreateFromModel, nms:delivery#SubmitDeliveryById, nms:delivery#QueueNotification, nms:delivery#BuildMirror, nms:delivery#BuildMirrorEx, nms:delivery#GetMirrorURL, nms:delivery#BuildForward, nms:delivery#UpdateBroadLogs, nms:delivery#RecomputeStats, nms:delivery#ExecCommand, nms:delivery#ValidateWavesDefinition, nms:delivery#SubmitMidSourcing, nms:delivery#FinalizeMidPreparation, nms:delivery#PullDeliveryParts, nms:delivery#AppendDeliveryPart, nms:delivery#StoreMirrorPageInfoEx, nms:delivery#StoreMirrorPageInfo, nms:delivery#UpdateCachedDelivery, nms:delivery#InvalidateDeliveryCache, nms:delivery#GetMidBroadLogs, nms:delivery#GetMidDeliveries, nms:delivery#GetMidDeliveryStats, nms:delivery#CleanupDeliveries, nms:delivery#DispatchImages, nms:delivery#ImagePublishing, nms:delivery#PrepareMultipartRelated, nms:delivery#PreviewExtraction, nms:delivery#DeployTriggerMessages, nms:delivery#DeployTriggerMessageSingle, nms:delivery#RecallTriggerMessages, nms:delivery#InstallTransactionalMessage, nms:delivery#UninstallTransactionalMessage, nms:delivery#GetMidXtkKey, nms:delivery#aemListContent, nms:delivery#aemLinkContent, nms:delivery#aemUnlinkContent, nms:delivery#aemGetContent, nms:delivery#BuildTargetDataSchema, nms:delivery#GetSeedList, nms:delivery#GetDeviceList, nms:delivery#IsFfda, nms:delivery#CheckSMSConnector, nms:delivery#Cancel]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/delivery.xml
  - datakit/nms/eng/js/delivery.js:29
  - datakit/nms/eng/js/operation.js:55
  - datakit/nms/eng/js/messageCenter.js:573
  - datakit/nms/eng/js/amcIntegration.js:1565
  - datakit/nms/eng/package/core.xml:4132
  - datakit/nms/eng/form/recomputeStats.xml
  - binary/clean/f7daf0.c
---

# nms:delivery methods

SOAP methods that prepare, send, control, preview and monitor deliveries, including the mid-sourcing and transactional message methods.

The schema `nms:delivery` stores delivery actions and delivery templates.

> **Trap:** many of these methods have real effects. A call can send messages to real people, stop a delivery for good, or rewrite data. Test on a test instance, and check the delivery ID and state before you call.

| Effect | Methods |
|---|---|
| Sends messages, or can start a send | `Play`, `ExecCommand` (play), `PrepareAndStart`, `PrepareProof`, `LaunchFCP`, `SubmitDelivery`, `SubmitDeliveryById`, `SubmitNotification`, `QueueNotification` |
| Changes the state of a delivery | `Pause`, `Stop`, `Cancel`, `ExecCommand`, the `Prepare...` methods, `ExecuteJob`, `SubmitJob` |
| Changes templates, logs, statistics or files | `SaveUrlInfo`, `UpdateBroadLogs`, `RecomputeStats`, `CleanupDeliveries`, the transactional message methods, the image methods, `aemLinkContent`, `aemUnlinkContent` |

Methods marked "not static" run on a delivery object, for example one from `nms.delivery.load(id)`. The official docs do not state the rights that most methods need.

## Preparation (analysis)

Preparation computes the target and personalizes the messages. Adobe's schema says that the instance methods in this group, up to `PrepareProof`, must be called through the job mechanism. From a script, use `SubmitJob` or `ExecuteJob` rather than a direct call.

### ExecuteJob
Runs a preparation method on a delivery and waits for the end. Adobe uses it to run `PrioritizeTarget`, and expects the error `ERR_BUSY` when the delivery is already being processed.

```js
nms.delivery.ExecuteJob(methodName, id)
```

| Parameter | Type | Description |
|---|---|---|
| `methodName` | string | Name of the delivery method to run, for example `PrioritizeTarget`. |
| `id` | number | Delivery identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### SubmitJob
Queues a preparation method and does not wait. Adobe uses it with `PrepareMessage` and `PrioritizeTarget`.

```js
nms.delivery.SubmitJob(methodName, id)
```

| Parameter | Type | Description |
|---|---|---|
| `methodName` | string | Name of the delivery method to run, for example `PrepareMessage`. |
| `id` | number | Delivery identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Prepare
Runs the full analysis: targeting, then personalization. In Adobe's library, a delivery set to send proofs first gets `PrepareProof` instead.

```js
delivery.Prepare()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Implemented in:** `nms:delivery.js`  
**Evidence:** official documentation, schema

### PrepareAndStart
Analyzes the delivery and, if there is no error, starts it at once.

> **Trap:** this sends. You get no chance to check the target count first.

```js
delivery.PrepareAndStart()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### PrepareFromId
Analyzes the delivery with this ID. Whether the call waits for the end is not confirmed.

```js
nms.delivery.PrepareFromId(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | string | Delivery ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### PrepareTarget
Counts the target and applies arbitration (typology rules that filter the target).

```js
delivery.PrepareTarget()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Implemented in:** `nms:delivery.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### PrepareTargetImpl
The built-in method behind `PrepareTarget`. Call `PrepareTarget` instead.

```js
delivery.PrepareTargetImpl()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### PrioritizeTarget
Runs arbitration on the target only.

```js
delivery.PrioritizeTarget()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### PrepareMessage
Personalizes the messages. Adobe's library also runs pre and post hooks, updates the delivery, posts budget events and can wake workflows. It skips the personalization for most linked deliveries. For external deliveries with no validation, it wakes the campaign scheduler, which can then start them.

```js
delivery.PrepareMessage()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### PrepareMessageImpl
The built-in personalization step only, without the extra logic of `PrepareMessage`. Adobe calls it from its own library code.

```js
delivery.PrepareMessageImpl()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### PrepareNotification
Analyzes a notification that is being added to an existing delivery.

```js
delivery.PrepareNotification()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### PrepareProof
Prepares a proof of the delivery. With `bStart` set to `true`, the proof is sent at once.

```js
delivery.PrepareProof(bStart)
```

| Parameter | Type | Description |
|---|---|---|
| `bStart` | boolean | Execute the created proof straightaway. |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Sending and lifecycle

The console asks for confirmation and requires the `deliveryValidate` right for `Play`, `Pause` and `Stop`.

### Play
Starts a delivery, or resumes a paused one.

```js
nms.delivery.Play(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | string | Delivery ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Pause
Suspends a delivery. You can resume it with `Play`.

```js
nms.delivery.Pause(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | string | Delivery ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Stop
Stops a delivery in progress. According to the console, you cannot resume it.

```js
nms.delivery.Stop(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | string | Delivery ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### ExecCommand
Runs `play`, `pause` or `stop` and returns the new state.

```js
nms.delivery.ExecCommand(deliveryId, command)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | string | Delivery identifier |
| `command` | string | Command name ('play', 'pause' or 'stop') |

**Returns:** `newState` (number): State after the command. See the list of states below.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Common state values: 0 being edited, 45 ready to be delivered, 51 start pending, 55 in progress, 75 paused, 85 stopped, 87 failed, 95 finished.

### Cancel
Cancels a delivery and what depends on it. Adobe's code calls `Stop` when the state allows it, or sets the state to "Stopped" by SQL. It also stops response hypotheses, cancels the budget and recomputes stock. For a finished external delivery of a campaign, it sets the state to "Stop requested" so that its logs get deleted.

> **Trap:** part of this code runs with a higher internal account than the caller's. Do not expose it to users who should not cancel deliveries.

```js
nms.delivery.Cancel(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | string | Delivery ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:operation.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

### SubmitDelivery
Creates a delivery from a template and submits it. Treat it as a send.

```js
nms.delivery.SubmitDelivery(scenarioName, content)
```

| Parameter | Type | Description |
|---|---|---|
| `scenarioName` | string | Internal name of the delivery template |
| `content` | XML element | XML that is added to the template, for example the text of the message. |

**Returns:** `deliveryId` (number): Identifier of the new delivery. You get it even if the analysis fails.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### SubmitDeliveryById
Same as `SubmitDelivery`, but you give the numeric ID of the template. The official description says "internal name", which does not match the parameter.

```js
nms.delivery.SubmitDeliveryById(scenarioId, content)
```

| Parameter | Type | Description |
|---|---|---|
| `scenarioId` | number | Template identifier |
| `content` | XML element | XML that is added to the template. |

**Returns:** `deliveryId` (number): Identifier of the new delivery.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### SubmitNotification
Creates a delivery from a template, replaces its target and submits it. The call blocks during analysis, which can take several seconds. Adobe says it is made for a few calls per minute at most, not for large volumes or real time.

Adobe's code also passes a numeric delivery ID as the first argument. To keep the target of the template, the official docs give `<delivery><targets _keepScenarioTarget="true"/></delivery>`.

```js
nms.delivery.SubmitNotification(scenarioName, target)
```

| Parameter | Type | Description |
|---|---|---|
| `scenarioName` | string | Internal name of the template |
| `target` | XML element | Delivery target population replacing the one in the scenario |

**Returns:** `notificationId` (number): Notification identifier.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### QueueNotification
Like `SubmitNotification`, but queues the request and returns nothing. A separate thread handles the queue. The official docs say it works only in web applications and surveys.

```js
nms.delivery.QueueNotification(scenarioName, target)
```

| Parameter | Type | Description |
|---|---|---|
| `scenarioName` | string | Internal name of the template |
| `target` | XML element | Delivery target population |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### CreateFromModel
Creates a delivery document from a template and returns it. The name does not promise a send. Whether the delivery is saved in the database is not confirmed.

```js
nms.delivery.CreateFromModel(scenarioName, content)
```

| Parameter | Type | Description |
|---|---|---|
| `scenarioName` | string | Internal name of the delivery template |
| `content` | XML element | XML content to add to the template |

**Returns:** `delivery` (XML document): Returns the delivery document created.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Targeting and proofs

### LaunchFCP
Sends a proof of the delivery. Adobe's code wraps it in `try`/`catch`.

```js
nms.delivery.LaunchFCP(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery ID. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### ValidateWavesDefinition
Checks a wave definition (`scheduling/waves`) and returns it. The console saves the result back into the delivery form.

```js
nms.delivery.ValidateWavesDefinition(definition)
```

| Parameter | Type | Description |
|---|---|---|
| `definition` | XML element | Definition to approve. |

**Returns:** `validation` (XML element): Definition approved.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### BuildTargetDataSchema
Returns a schema element that describes the target data of a delivery. It can be empty.

```js
nms.delivery.BuildTargetDataSchema(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | string | Delivery identifier |

**Returns:** `schema` (XML element): 'targetData' schema.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetSeedList
Asks the deliverability server (inbox rendering) for seed addresses for a list of devices. It calls an external server. It fails if the deliverability account is not active.

```js
nms.delivery.GetSeedList(did, cuid, deviceList)
```

| Parameter | Type | Description |
|---|---|---|
| `did` | number | Delivery ID. |
| `cuid` | string | Account ID on the deliverability server. |
| `deviceList` | XML element | XML with `device` elements, as returned by `GetDeviceList`. |

**Returns:** `data` (XML element): One `seedList` element per device.  
**Call on:** the schema (static)  
**Implemented in:** `nms:delivery.js`  
**Evidence:** official documentation, schema

### GetDeviceList
Returns the devices that the deliverability server offers for inbox rendering.

```js
nms.delivery.GetDeviceList(cuid)
```

| Parameter | Type | Description |
|---|---|---|
| `cuid` | string | Account ID on the deliverability server. |

**Returns:** `data` (XML element): One `device` element per device.  
**Call on:** the schema (static)  
**Implemented in:** `nms:delivery.js`  
**Evidence:** official documentation, schema

### CollectLogs
Copies the delivery logs of several deliveries into one work table. Adobe uses it for delivery simulations.

```js
nms.delivery.CollectLogs(id, deliveries, logTable)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | number | ID of the simulation or arbitration run. |
| `deliveries` | XML element | A `delivery-collection` element with the deliveries. |
| `logTable` | string | table to create to contain all the log messages |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### PrioritizeLogs
Applies filtering and pressure rules to the table that `CollectLogs` filled. Run it right after `CollectLogs`.

```js
nms.delivery.PrioritizeLogs(id, deliveries, logTable)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | number | ID of the simulation or arbitration run. |
| `deliveries` | XML element | list of deliveries to take into account |
| `logTable` | string | table containing all the log messages |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Content and preview

### BuildPreviewFromId
Builds the content that one target would receive. It sends nothing. The result is an array: the preview, then the data that was loaded for it. The preview has the content and sizes such as `@htmlSize`.

```js
nms.delivery.BuildPreviewFromId(deliveryId, params)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery ID. |
| `params` | XML document | Element with `content` (for example `html` or `text`), `filter` (which recipient) and optionally `targetPart`. |

**Returns:** an array with `preview` (XML document): Returns all the parameters of the generated preview, `queryResult` (XML document): Returns the data loaded to compute the preview.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### BuildPreview
Same, on a delivery object. Adobe's code also passes `schema` (target schema) and `hotclicks` in `params`.

```js
delivery.BuildPreview(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML document | Recipient filtering condition (@filter = '@id = 5673'), content identifier (@content = 'html', 'text', 'sms', 'webContent1', 'outputFile'...), @targetPart = 1345686... |

**Returns:** an array with `preview` (XML document): Returns all the parameters of the generated preview, `queryResult` (XML document): Returns the data loaded to compute the preview.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### HtmlToText
Converts HTML into plain text.

```js
nms.delivery.HtmlToText(htmlContent)
```

| Parameter | Type | Description |
|---|---|---|
| `htmlContent` | string | HTML content to convert |

**Returns:** `textContent` (string): Returns converted text.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### DiagnoseHTML
Checks HTML. The result has one element per finding, with `@type` and `@message`.

```js
nms.delivery.DiagnoseHTML(htmlContent, format)
```

| Parameter | Type | Description |
|---|---|---|
| `htmlContent` | string | HTML content to be checked |
| `format` | number | Mail format. Adobe's code passes `3`. |

**Returns:** `diagnostic` (XML document): Returns the diagnostic.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### LoadExpandedContents
Loads components such as personalization blocks and options, with what they depend on.

```js
delivery.LoadExpandedContents(ids)
```

| Parameter | Type | Description |
|---|---|---|
| `ids` | string | List of component identifiers separated by commas (e.g. 'option/NmsServer_URL/text,includeView/UnsubscriptionLink/html'). |

**Returns:** `material` (XML document): Returns the contents as a 'material' element.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### GetMirrorURL
Returns the mirror page URL of one sent message. Adobe's code notes that it also works with mid-sourcing.

```js
nms.delivery.GetMirrorURL(deliveryId, message)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `message` | string | ID of the delivery log entry (`broadLog`). |

**Returns:** `url` (string): Mirror page URL.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### BuildMirror
Builds the mirror page from the encrypted ID in the link. The server calls it for visitors, so it needs no login. You rarely call it yourself. Use `GetMirrorURL` to get a link.

```js
nms.delivery.BuildMirror(crypted)
```

| Parameter | Type | Description |
|---|---|---|
| `crypted` | string | Reversible crypt for message and delivery part identifiers |

**Returns:** an array with `content` (string): Content of the mirror page, `responseCode` (number): HTTP response in case of error.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, schema

### BuildMirrorEx
Same as `BuildMirror`, with extra parameters.

```js
nms.delivery.BuildMirrorEx(crypted, parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `crypted` | string | Reversible crypt for message and delivery part identifiers |
| `parameters` | XML element | Parameters |

**Returns:** an array with `content` (string): Content of the mirror page, `responseCode` (number): HTTP response in case of error.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, schema

### BuildForward
Builds the "forward to a friend" page from the encrypted ID. It also needs no login.

```js
nms.delivery.BuildForward(crypted, parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `crypted` | string | Reversible crypt for message and delivery part identifiers |
| `parameters` | XML element | URL parameters |

**Returns:** an array with `content` (string): Page content, `responseCode` (number): HTTP response in case of error.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, schema

### SaveUrlInfo
Saves URLs as URL templates: it adds new ones and updates existing ones.

```js
nms.delivery.SaveUrlInfo(insUrlList, updUrlList)
```

| Parameter | Type | Description |
|---|---|---|
| `insUrlList` | XML document | List of new URLs (not associated with an URL template) |
| `updUrlList` | XML document | List of URL templates to update |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### UpdateImageConfig
Updates an image configuration to take into account the images already on the server.

```js
nms.delivery.UpdateImageConfig(imageConfig)
```

| Parameter | Type | Description |
|---|---|---|
| `imageConfig` | XML document (also returned) | Configuration of image handling |

**Returns:** `imageConfig` (XML document): Configuration of image handling.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### PrepareMultipartRelated
Saves the images of an email in the database, so that they can be included in the message.

```js
nms.delivery.PrepareMultipartRelated(imageList, embedImages)
```

| Parameter | Type | Description |
|---|---|---|
| `imageList` | XML element | List of images |
| `embedImages` | boolean | Forces image inclusion |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### DispatchImages
Asks the server to copy images to the mid-sourcing server.

```js
nms.delivery.DispatchImages(images, providerId, providerName)
```

| Parameter | Type | Description |
|---|---|---|
| `images` | string | List of images to upload to the mid-sourcing server. |
| `providerId` | number | Identifier of the delivery router. |
| `providerName` | string | Name of the delivery router. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### ImagePublishing
Moves uploaded images to their folder and makes them available online.

```js
nms.delivery.ImagePublishing(imageList)
```

| Parameter | Type | Description |
|---|---|---|
| `imageList` | string | List of images. The format is not documented. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### PreviewExtraction
Returns the first lines of the output file of a file (extraction) delivery. Adobe's code returns an empty string when the file name is empty.

```js
nms.delivery.PreviewExtraction(fileName, nbLines)
```

| Parameter | Type | Description |
|---|---|---|
| `fileName` | string | File name |
| `nbLines` | number | Number of lines |

**Returns:** `result` (string): Result.  
**Call on:** the schema (static)  
**Implemented in:** `nms:delivery.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetFilesToDownload
Lists the server files of a delivery: those you can download and those you cannot.

```js
nms.delivery.GetFilesToDownload(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |

**Returns:** an array with `filesToDownload` (XML document): Returns the list of files which can be downloaded as element [properties/filesToDownload], `filesNotToDownload` (XML document): Returns the list of files which cannot be downloaded as element [properties/filesNotToDownload].  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### aemListContent
Lists content of an Adobe Experience Manager (AEM) account. Hidden, so test before you rely on it. All `aem...` methods call the AEM server and fail if the account is inactive.

```js
nms.delivery.aemListContent(deliveryName, cmsAccountId, searchLabel, status, linking, sort, count, offset)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryName` | string | Internal name of the delivery |
| `cmsAccountId` | number | AEM external account ID |
| `searchLabel` | string | Search in the label |
| `status` | string | Filter by status |
| `linking` | string | Filter by links |
| `sort` | string | Sort type |
| `count` | number | Number of elements to return |
| `offset` | number | Position of first element |

**Returns:** `list` (XML element): One `content` element per page, with label, path and approval.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:amcIntegration.js`  
**Evidence:** **undocumented**, schema

### aemGetContent
Gets the subject, HTML and text of the AEM content linked to a delivery. Check `@approved` before you use it. Hidden: test before you rely on it.

```js
nms.delivery.aemGetContent(delivery)
```

| Parameter | Type | Description |
|---|---|---|
| `delivery` | XML element | Delivery |

**Returns:** `content` (XML element): Contents.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:amcIntegration.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

### aemLinkContent
Links a delivery to AEM content. It registers the link on the AEM server and returns the content. Hidden: test before you rely on it.

```js
nms.delivery.aemLinkContent(delivery, path)
```

| Parameter | Type | Description |
|---|---|---|
| `delivery` | XML element | Delivery |
| `path` | string | Content path |

**Returns:** `content` (XML element): Contents.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:amcIntegration.js`  
**Evidence:** **undocumented**, schema

### aemUnlinkContent
Removes that link on the AEM server. Hidden: test before you rely on it.

```js
nms.delivery.aemUnlinkContent(delivery)
```

| Parameter | Type | Description |
|---|---|---|
| `delivery` | XML element | Delivery |

**Returns:** `success` (boolean): Desynchronization successful.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:amcIntegration.js`  
**Evidence:** **undocumented**, schema

## Transactional messages (Message Center)

These change what the execution instances can send.

### DeployTriggerMessages
Publishes the selected transactional messages on the execution instances. The console runs it as a job with a log.

```js
nms.delivery.DeployTriggerMessages(deliveries, localPublish)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveries` | XML element | A `where` element that selects the messages. |
| `localPublish` | boolean | Publish on the control instance only? |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### DeployTriggerMessageSingle
Publishes one message and returns `true` on success. With AEM content, it first reloads the content, saves the template and fails if the content is not approved.

```js
nms.delivery.DeployTriggerMessageSingle(deliveryId, localPublish)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | ID of the delivery to deploy |
| `localPublish` | boolean | Publish on the control instance only? |

**Returns:** `isSuccess` (boolean): Publication complete.  
**Call on:** the schema (static)  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** official documentation, schema

### RecallTriggerMessages
Unpublishes a message and returns `true` if this works on all enabled execution instances. It fails if the message is not published.

```js
nms.delivery.RecallTriggerMessages(deliveryId, localPublish)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | ID of the delivery to recall |
| `localPublish` | boolean | Unpublish on the control instance only? |

**Returns:** `isSuccess` (boolean): Unpublication complete.  
**Call on:** the schema (static)  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** **undocumented**, schema

### InstallTransactionalMessage
Runs on an execution instance. It imports the package of a message template, with names prefixed by the operator name. The operator needs a home folder. The control instance calls it during publication, so do not call it yourself.

```js
nms.delivery.InstallTransactionalMessage(parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | XML element containing the package to be imported. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### UninstallTransactionalMessage
Runs on an execution instance. It deletes the published real-time and batch templates of a message. If they are absent, it only logs a warning.

```js
nms.delivery.UninstallTransactionalMessage(internalName)
```

| Parameter | Type | Description |
|---|---|---|
| `internalName` | string | Internal name of the template on the control instance. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

## Statistics and logs

### GetDlStatusAndLogs
Returns the delivery state and the journal entries that are new since `lastLogId`.

```js
nms.delivery.GetDlStatusAndLogs(deliveryId, lastLogId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `lastLogId` | number | Identifier of the last journal entry returned in the previous call |

**Returns:** an array with `deliveryState` (number): Delivery status, `returnLogs` (XML element): Log messages.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### RecomputeStats
Recomputes the indicators of a delivery. Add up the values of `dirtyFlags`: 1 new tracking logs, 2 errors, 4 reset tracking, 8 message counters. The console uses 1 for new tracking logs, 4 to recompute all tracking, and adds 8 for message counters.

```js
nms.delivery.RecomputeStats(deliveryId, dirtyFlags)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `dirtyFlags` | number | Bit field describing what to recompute (see the 'nms:delivery:dirtyFlags' enumeration). |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### UpdateBroadLogs
Sets the status of delivery logs, handles errors and updates the counters. Adobe uses it to process a return file from a provider.

```js
nms.delivery.UpdateBroadLogs(deliveryId, logs, deliveryMustExist)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `logs` | XML document | Collection containing the nms:broadLog records to update (@id, @status, @eventDate and @lastModified must be specified) |
| `deliveryMustExist` | boolean | Specifies whether to raise an error for an invalid delivery identifier. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Mid-sourcing

These are the exchange between the marketing server and the mid-sourcing server. Do not call them from your own scripts: the platform does.

### SubmitMidSourcing
Receives a delivery on the mid-sourcing server.

```js
nms.delivery.SubmitMidSourcing(delivery, routingMatch, folderName)
```

| Parameter | Type | Description |
|---|---|---|
| `delivery` | XML document | Document representing the delivery. |
| `routingMatch` | XML document | No longer used |
| `folderName` | string | Full folder name (in the sender database). |

**Returns:** an array with `remoteId` (number): Identifier of the delivery in the receiver database, `remoteMatchId` (number): No longer used.  
**Call on:** the schema (static)  
**Access:** `midSourcingSubmit`  
**Evidence:** official documentation, schema

### FinalizeMidPreparation
Ends the analysis of a mid-sourced delivery. A non-zero `fatalError` tells the caller not to retry.

```js
nms.delivery.FinalizeMidPreparation(deliveryId, errorCode, properties, retry)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `errorCode` | number | Error code returned by the analysis on the marketing database (method-level error code is not used for this) |
| `properties` | XML document | Delivery properties to update |
| `retry` | boolean | Specifies if this is a retry for the method call. |

**Returns:** an array with `fatalError` (number): Returns an error code preventing the caller to perform retires. Otherwise, the error can be temporary, `fatalErrorMsg` (string): Error message associated with the 'fatalError' error code.  
**Call on:** the schema (static)  
**Access:** `midSourcingSubmit`  
**Evidence:** official documentation, schema

### AppendDeliveryPart
Adds one part (a batch of messages), or a collection of parts, to a delivery in preparation.

```js
nms.delivery.AppendDeliveryPart(deliveryPart, retry)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryPart` | XML document | Document representing the delivery part (or a collection of delivery parts). |
| `retry` | boolean | Specifies if this is a new try to submit this delivery part. |

**Returns:** an array with `deliveryPartId` (number): Delivery part identifier in the database (when it is not a collection), `fatalError` (number): Returns an error code preventing the caller to perform retires. Otherwise, the error can be temporary, `fatalErrorMsg` (string): Error message associated with the 'fatalError' error code.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### PullDeliveryParts
For a Full FDA delivery, copies the delivery parts from the cloud database into the mid-sourcing database. Undocumented: test before you rely on it.

```js
nms.delivery.PullDeliveryParts(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Mid-sourcing delivery identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### StoreMirrorPageInfo
Stores what is needed to build mirror pages for a range of delivery parts.

```js
nms.delivery.StoreMirrorPageInfo(deliveryId, partsCount, firstPartId, lastPartId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `partsCount` | number | Number of parts |
| `firstPartId` | number | First part identifier |
| `lastPartId` | number | Last part identifier |

**Returns:** an array with `fatalError` (number): Returns an error code preventing the caller to perform retires. Otherwise, the error can be temporary, `fatalErrorMsg` (string): Error message associated with the 'fatalError' error code.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### StoreMirrorPageInfoEx
Same, with a notification flag.

```js
nms.delivery.StoreMirrorPageInfoEx(deliveryId, notification, partsCount, firstPartId, notificationId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |
| `notification` | boolean | Is it a notification? |
| `partsCount` | number | Number of parts |
| `firstPartId` | number | First part identifier |
| `notificationId` | number | Notification identifier |

**Returns:** an array with `fatalError` (number): Returns an error code preventing the caller to perform retires. Otherwise, the error can be temporary, `fatalErrorMsg` (string): Error message associated with the 'fatalError' error code.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetMidBroadLogs
Returns the delivery logs changed since a date. Use `nextDate` to continue.

```js
nms.delivery.GetMidBroadLogs(startDate, logCount, emitterDate)
```

| Parameter | Type | Description |
|---|---|---|
| `startDate` | Date | Retrieve logs modified since this date (on the mid-sourcing server). |
| `logCount` | number | Maximum number of logs to retrieve, as long as they have not been updated within the same second. |
| `emitterDate` | Date | Reference date from the issuing server. Used to adjust the delivery log dates. |

**Returns:** an array with `result` (XML document): Output document, list of delivery logs, `nextDate` (Date): Date of the first log retrieved (greater than startDate).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetMidDeliveries
Returns the status of deliveries changed since a date.

```js
nms.delivery.GetMidDeliveries(startDate, maxCount, emitterDate)
```

| Parameter | Type | Description |
|---|---|---|
| `startDate` | Date | Retrieve modifications since this date (on the mid-sourcing server). |
| `maxCount` | number | Maximum number of deliveries to retrieve, provided they were not updated during the same second. |
| `emitterDate` | Date | Reference date of the issuing server. Used to adjust dates of deliveries. |

**Returns:** an array with `result` (XML document): Output document, list of deliveries updated, `nextDate` (Date): Start date for the next call.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetMidDeliveryStats
Returns the delivery statistics changed since a date. Undocumented: test before you rely on it.

```js
nms.delivery.GetMidDeliveryStats(startDate, maxDlvStatCount, emitterDate)
```

| Parameter | Type | Description |
|---|---|---|
| `startDate` | Date | Retrieve modifications since this date (on the mid-sourcing server). |
| `maxDlvStatCount` | number | Maximum number of deliveryStat entries to retrieve, provided they were not updated during the same second. |
| `emitterDate` | Date | Reference date of the issuing server. Used to synchronize dates between servers. |

**Returns:** an array with `result` (XML document): Output document, list of the updated deliveryStat entries, `nextDate` (Date): Start date for the next call.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### CleanupDeliveries
Tells the mid-sourcing server to delete deliveries.

> **Trap:** this deletes data on the mid-sourcing server.

```js
nms.delivery.CleanupDeliveries(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | string | List of delivery identifiers in the sending database (comma separated) |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetMidXtkKey
> **Internal, do not use.**

Returns the encryption key of the mid server. It is a secret: never log it, store it or show it. Set up mid-sourcing through the external account instead.

```js
nms.delivery.GetMidXtkKey()
```

**Returns:** `key` (string): Key.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### CheckSMSConnector
Checks that the SMS external account of the mid server is set up correctly. With `IsFfda`, it also requires the extended generic SMPP connector. Undocumented: test before you rely on it.

```js
nms.delivery.CheckSMSConnector(name, IsFfda)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Name of the external account to check |
| `IsFfda` | boolean | Are we in the context of FFDA ? |

**Returns:** `IsValid` (boolean): Is it correctly configured ?.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

## Internal

### UpdateCachedDelivery
Refreshes the cached copy that other server threads read. Adobe marks it as private.

```js
delivery.UpdateCachedDelivery()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### InvalidateDeliveryCache
Drops the cached copy of a delivery after message preparation. Adobe marks it as private.

```js
nms.delivery.InvalidateDeliveryCache(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### IsFfda
Says whether a delivery runs in Full FDA mode. Undocumented: test before you rely on it.

```js
nms.delivery.IsFfda(deliveryId)
```

| Parameter | Type | Description |
|---|---|---|
| `deliveryId` | number | Delivery identifier |

**Returns:** `IsFfda` (boolean): Is Full FDA delivery.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

## Examples

Preview the HTML for one recipient. Nothing is sent:

```js
var result = nms.delivery.BuildPreviewFromId(12345,
  <params content="html" filter="@email = 'test@example.com'"/>);
var preview = result[0];
logInfo("HTML size: " + preview.@htmlSize);
```

Start a delivery only if it is ready. This sends real messages:

```js
var deliveryId = "12345";
var delivery = xtk.queryDef.create(
  <queryDef schema="nms:delivery" operation="get">
    <select><node expr="@state"/></select>
    <where><condition expr={"@id = " + parseInt(deliveryId, 10)}/></where>
  </queryDef>).ExecuteQuery();

if (delivery.@state == 45)
  nms.delivery.Play(deliveryId);
else
  logWarning("Not ready, state " + delivery.@state);
```

Send a confirmation from a template to one recipient:

```js
var recipientId = 5673;
var deliveryId = NLWS.nmsDelivery.SubmitNotification("cusConfirmation", {
  delivery: {
    targets: {
      deliveryTarget: {
        targetPart: {
          type: "query",
          where: { condition: [ { expr: "@id = " + recipientId } ] }
        }
      }
    }
  }
});
logInfo("Created delivery " + deliveryId);
```

Read the state and the new journal entries:

```js
var result = nms.delivery.GetDlStatusAndLogs(12345, 0);
var state = result[0];
var logs = result[1];
logInfo("State: " + state);
logInfo(logs.toXMLString());
```

## See also

[Tracking URL methods](nms-trackingUrl.md), [Job methods](xtk-job.md), [Simulation methods](nms-simulation.md), [Operation methods](nms-operation.md)

---
id: nms-trackingUrl
title: "nms:trackingUrl methods"
kind: soap
build: "7 (9421)"
summary: "SOAP methods that generate web tracking tags and set up tracking server instances."
apis: [nms:trackingUrl#GenerateTag, nms:trackingUrl#CreateTrackingInstance, nms:trackingUrl#CreateTrackingInstanceEx, nms:trackingUrl#RegisterTrackingInstance, nms:trackingUrl#CreateTrackingInstanceShell, nms:trackingUrl#RegisterExternalInstance, nms:trackingUrl#UpdateTrackingFormulasFFDA]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/trackingUrl.xml
  - datakit/nms/eng/form/webTrackingUrl.xml
  - datakit/nms/eng/form/extAccount.xml
  - datakit/xtk/eng/form/operator.xml:194
  - datakit/xxl/eng/js/fullfda.js:452
---

# nms:trackingUrl methods

SOAP methods that generate web tracking tags and set up tracking server instances.

The schema `nms:trackingUrl` stores the tracked URLs of deliveries, including web tracking tags.

> **Trap:** except for `GenerateTag`, these methods change the configuration of tracking servers or of the platform. A mistake can break link tracking for every delivery.

## Web tracking tag

### GenerateTag
Returns the HTML code to paste into a web page so that visits are tracked. Call it on a web tracking tag record. The console does not offer it with Full FDA, where web tracking is not supported.

```js
trackingUrl.GenerateTag()
```

**Returns:** `tag` (string): Tag HTML code.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

## Tracking server setup

These are administration methods. The console runs some of them from the deployment wizard and the external account form. They take passwords: never write one into a script or a log. Prefer the wizard.

### CreateTrackingInstance
Creates or configures a tracking instance on a redirection (tracking) server.

```js
nms.trackingUrl.CreateTrackingInstance(internalPwd, serverUrl, secureServerUrl, serverUrlList, instanceName, cryptedPassword, host)
```

| Parameter | Type | Description |
|---|---|---|
| `internalPwd` | string | Internal password |
| `serverUrl` | string | External URL of the tracking server |
| `secureServerUrl` | string | External secure URL of the tracking server |
| `serverUrlList` | string | Internal URLs of the tracking servers |
| `instanceName` | string | Name of the instance to create |
| `cryptedPassword` | string | Encrypted password |
| `host` | string | DNS masks associated with the instance |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### CreateTrackingInstanceEx
Same as `CreateTrackingInstance`, with an IMS organization ID.

```js
nms.trackingUrl.CreateTrackingInstanceEx(internalPwd, serverUrl, secureServerUrl, serverUrlList, instanceName, cryptedPassword, host, imsOrgId)
```

| Parameter | Type | Description |
|---|---|---|
| `internalPwd` | string | Internal password |
| `serverUrl` | string | External URL of the tracking server |
| `secureServerUrl` | string | External secure URL of the tracking server |
| `serverUrlList` | string | Internal URLs of the tracking servers |
| `instanceName` | string | Name of the instance to create |
| `cryptedPassword` | string | Encrypted password |
| `host` | string | DNS masks associated with the instance |
| `imsOrgId` | string | IMS organization ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### CreateTrackingInstanceShell
Same, without the public server URLs. The console's deployment wizard uses it. To use an instance that already exists, the wizard says to leave the DNS mask empty.

```js
nms.trackingUrl.CreateTrackingInstanceShell(internalPwd, serverUrlList, instanceName, cryptedPassword, host)
```

| Parameter | Type | Description |
|---|---|---|
| `internalPwd` | string | Internal password |
| `serverUrlList` | string | Internal URLs of the tracking servers |
| `instanceName` | string | Name of the instance to create |
| `cryptedPassword` | string | Encrypted password |
| `host` | string | DNS masks associated with the instance |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### RegisterTrackingInstance
Approves a tracking instance on a redirection server by setting its database identifier.

```js
nms.trackingUrl.RegisterTrackingInstance(serverUrl, secureServerUrl, serverUrlList, instanceName, cryptedPassword)
```

| Parameter | Type | Description |
|---|---|---|
| `serverUrl` | string | External URL of the tracking server |
| `secureServerUrl` | string | External secure URL of the tracking server |
| `serverUrlList` | string | Internal URLs of the tracking servers |
| `instanceName` | string | Name of the instance to approve |
| `cryptedPassword` | string | Encrypted password |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### RegisterExternalInstance
Approves a tracking instance through a relay server, such as a mid-sourcing server. The console uses it to reach tracking servers through an external account.

```js
nms.trackingUrl.RegisterExternalInstance(login, instanceName, dbId, saveParams)
```

| Parameter | Type | Description |
|---|---|---|
| `login` | string | The console passes the name of the external account. |
| `instanceName` | string | Name of the instance to approve |
| `dbId` | string | The console passes an empty string. |
| `saveParams` | boolean | Save options if successful |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Full FDA

### UpdateTrackingFormulasFFDA
Updates the options `NmsTracking_ClickFormula` and `NmsTracking_OpenFormula` for Full FDA, and delivery templates that use old formulas. Adobe runs it during upgrades. Values that were customized are not changed: they are reported in `strConflict`. It reads at most 5000 templates. Undocumented: test before you rely on it.

> **Trap:** run it with `bDryRun` set to `true` first. With `false`, it rewrites options and templates.

```js
nms.trackingUrl.UpdateTrackingFormulasFFDA(bDryRun)
```

| Parameter | Type | Description |
|---|---|---|
| `bDryRun` | boolean | If true, the tracking formulas are not updated but only conflicts are returned, if any |

**Returns:** `strConflict` (string): Details of the conflicts found. Empty value indicates no conflicts.  
**Call on:** the schema (static)  
**Implemented in:** `xxl:fullfda.js`  
**Evidence:** **undocumented**, schema

## Examples

Get the tag of one web tracking record:

```js
var trackingUrl = nms.trackingUrl.load(12345);
var tag = trackingUrl.GenerateTag();
logInfo(tag);
```

Check for conflicts without changing anything:

```js
var conflicts = nms.trackingUrl.UpdateTrackingFormulasFFDA(true);
if (conflicts == "")
  logInfo("No conflicts");
else
  logWarning(conflicts);
```

## See also

[nms:delivery methods](nms-delivery.md), [External account methods](nms-extAccount.md)

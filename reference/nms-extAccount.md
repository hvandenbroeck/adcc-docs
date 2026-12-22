---
id: nms-extAccount
title: "nms:extAccount"
kind: soap
build: "7 (9421)"
summary: "Methods on external accounts for connection tests, CRM setup, Federated Data Access, web analytics and social channels."
apis: [nms:extAccount#crmSelectAll, nms:extAccount#crmEnumerationList, nms:extAccount#crmCopyToDbEnum, nms:extAccount#mscrmTableList, nms:extAccount#mscrmDeploy, nms:extAccount#sfdcTableList, nms:extAccount#sfdcDeploy, nms:extAccount#sfdcRemoteWebLinkList, nms:extAccount#sfdcUpsertWebLinks, nms:extAccount#TestAccount, nms:extAccount#TestSftpAccount, nms:extAccount#CreateFDASchema, nms:extAccount#InitializeExecutionInstanceAccount, nms:extAccount#DeploySQLFunctions, nms:extAccount#DeclareTableSpaces, nms:extAccount#GetIntegrationDetails, nms:extAccount#CopySegmentsInOption, nms:extAccount#InitAppendClickFormula, nms:extAccount#GetSegments, nms:extAccount#SetRemarketingParams, nms:extAccount#GetRemarketingParams, nms:extAccount#SubscribeToRealTimeUpdates, nms:extAccount#GetFacebookToken, nms:extAccount#UnsubscribeToRealTimeUpdates, nms:extAccount#GetDeliverabilityServerDetails, nms:extAccount#UpdateMCSynchWkf, nms:extAccount#getAccessTokenFirstTime, nms:extAccount#UpdateLINESyncWkfForMC, nms:extAccount#LogonToRemoteInstance, nms:extAccount#CleanupWorkTables, nms:extAccount#CleanupAllWorkTables, nms:extAccount#doSave, nms:extAccount#saveSegmentSelection, nms:extAccount#CopySegmentsInOptionV2]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/extAccount.xml
  - datakit/nms/eng/js/extAccount.js
  - datakit/crm/eng/js/common.js:533
  - datakit/nms/eng/js/federatedDataAccess.js
  - datakit/nms/eng/js/webAnalyticsIntegration.js
  - datakit/nms/eng/form/extAccount.xml
---

# nms:extAccount

Methods on external accounts for connection tests, CRM setup, Federated Data Access, web analytics and social channels.

`nms:extAccount` stores the connection settings of external systems, including passwords, keys and tokens. Most of these methods serve the external account screen. Many are hidden or undocumented: test before you rely on them.

## Security notes

- Passwords and keys are stored encrypted. Do not write them to logs, variables or pages, even encrypted.
- Do not type secrets into scripts. Keep them in the external account.
- Methods marked **Internal, do not use** return secrets or tokens, or act with them. Call them only from Adobe's screens and workflows.
- A connection test sends the credentials to the server address that you give. Never test against an address that an untrusted user chose.
- Restrict who can read and change external accounts.

## Connection tests and databases

### TestAccount

```js
nms.extAccount.TestAccount(type, server, account, password, port, options, name, oauth, azureTenant, clientId, clientSecret, redirectUrl)
```

| Parameter | Type | Description |
|---|---|---|
| `type` | number | Account type |
| `server` | string (also returned) | Server address |
| `account` | string | Name (or login) of account |
| `password` | string | Password associated with account |
| `port` | string | Server port |
| `options` | string | Connection options |
| `name` | string | Account name |
| `oauth` | boolean | OAUth 2.0 activation |
| `azureTenant` | string | Azure tenant |
| `clientId` | string | Azure client Id |
| `clientSecret` | string | Azure client secret |
| `redirectUrl` | string | Azure redirect url |

**Returns:** an array with `server` (string): Server address, `dbmsVer` (string): DBMS Version, `warehouse` (string): Warehouse name, `testDuration` (string): Formatted string displaying connection time in ms.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Tests a connection. Adobe's forms pass the fields of the account as stored. For some account types, the form passes the encryption type in the `options` position.

### TestSftpAccount

```js
nms.extAccount.TestSftpAccount(extAccountId, active, server, sftpAuthType, account, password, passphrase, port, name, privateKey, publicKey)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | number | External account identifier |
| `active` | boolean | Is account active |
| `server` | string (also returned) | Server address |
| `sftpAuthType` | number | Sftp authentication type |
| `account` | string | Name (or login) of account |
| `password` | string | Password associated with account |
| `passphrase` | string | Passphrase associated with account |
| `port` | string | Server port |
| `name` | string | Account name |
| `privateKey` | string | Private key |
| `publicKey` | string | Public key |

**Returns:** `server` (string): Server address.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Tests an SFTP connection.

### CreateFDASchema

```js
nms.extAccount.CreateFDASchema(server, account, password, port, options, schema, name)
```

| Parameter | Type | Description |
|---|---|---|
| `server` | string | Server address |
| `account` | string | Name (or login) of account |
| `password` | string | Password associated with account |
| `port` | string | Server port |
| `options` | string | Connection options |
| `schema` | string | Schema name |
| `name` | string | Account name |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Creates the working schema in the external database.

### DeploySQLFunctions

```js
nms.extAccount.DeploySQLFunctions(extAccountId)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | string | Id or internal name of the account. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:federatedDataAccess.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Runs Adobe's SQL function scripts, including geomarketing, on the remote database.

### DeclareTableSpaces

```js
nms.extAccount.DeclareTableSpaces(extAccountId, tableSpace, tableSpaceIndex)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | string | Internal name or primary key of the external Account |
| `tableSpace` | string | Name of the tablespace to use for remote work tables |
| `tableSpaceIndex` | string | Name of the tablespace to use for indexes |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:federatedDataAccess.js`  
**Evidence:** official documentation, schema

Saves, as options, the tablespaces to use for work tables and indexes of that account. It does not create them.

### CleanupWorkTables

```js
nms.extAccount.CleanupWorkTables(extAccountId)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | string | Internal Name or PrimaryKey of the external Account |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, schema

Cleans up the work tables of one account.

### CleanupAllWorkTables

```js
nms.extAccount.CleanupAllWorkTables()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, schema

Cleans up the work tables of all accounts.

> **Trap:** do not run a cleanup while workflows that use these tables may be running. The exact selection of tables is not confirmed.

## CRM connectors

The methods below take the account element and connection values from the form. The password arguments are the encrypted values: the library decrypts them.

### mscrmTableList

```js
nms.extAccount.mscrmTableList(extAccount, login, password, server, company, accountName, crmVersion, crmDeploymentType, crmGrantType, privateKey, x5t, jwtId)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccount` | XML element | Object definition |
| `login` | string | Account |
| `password` | string | Password |
| `server` | string | Server base URL |
| `company` | string | Company name |
| `accountName` | string | Internal name of the external account |
| `crmVersion` | string | CRM version |
| `crmDeploymentType` | string | CRM deployment type |
| `crmGrantType` | number | O-Auth Grant Type |
| `privateKey` | string | Private Key |
| `x5t` | string | Custom Key identifier |
| `jwtId` | string | Key ID |

**Returns:** `remote` (XML element): List of remote tables.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/mscrmConnector.js`  
**Evidence:** **undocumented**, schema

Lists the tables of Microsoft Dynamics CRM. Only the `webapi` deployment type is supported in the code.

### mscrmDeploy

```js
nms.extAccount.mscrmDeploy(extAccount, login, password, server, company, accountName, crmDeploymentType, crmVersion, crmGrantType, privateKey, x5t, jwtId)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccount` | XML element | Object definition |
| `login` | string | Account |
| `password` | string | Password |
| `server` | string | Server base URL |
| `company` | string | Company name |
| `accountName` | string | Internal name of the external account |
| `crmDeploymentType` | string | CRM deployment type |
| `crmVersion` | string | CRM version |
| `crmGrantType` | number | O-Auth Grant Type |
| `privateKey` | string | Private Key |
| `x5t` | string | Custom Key identifier |
| `jwtId` | string | Key ID |

**Returns:** `deployed` (boolean): Deployed.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/mscrmConnector.js`  
**Evidence:** **undocumented**, schema

Imports the table definitions into a schema, builds it and marks the account as deployed.

### sfdcTableList

```js
nms.extAccount.sfdcTableList(extAccount, login, password, clientId, securityToken, sandboxMode, apiVersion, accountName)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccount` | XML element | Current element description. |
| `login` | string | Account |
| `password` | string | Password |
| `clientId` | string | Client identifier |
| `securityToken` | string | Security token |
| `sandboxMode` | boolean | Sandbox mode |
| `apiVersion` | string | API version |
| `accountName` | string | Internal name of the external account |

**Returns:** `remote` (XML element): Current element enriched with the list of remote tables.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/sfdcConnector.js`  
**Evidence:** **undocumented**, schema

Lists the Salesforce tables.

### sfdcDeploy

```js
nms.extAccount.sfdcDeploy(extAccount, login, password, clientId, securityToken, sandboxMode, apiVersion, accountName)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccount` | XML element | Current element description. |
| `login` | string | Account |
| `password` | string | Password |
| `clientId` | string | Customer identifier |
| `securityToken` | string | Security token |
| `sandboxMode` | boolean | Sandbox mode |
| `apiVersion` | string | API version |
| `accountName` | string | Internal name of the external account |

**Returns:** `deployed` (boolean): Deployed.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/sfdcConnector.js`  
**Evidence:** **undocumented**, schema

Imports the selected Salesforce tables into a schema, builds it and marks the account as deployed.

### sfdcRemoteWebLinkList

```js
nms.extAccount.sfdcRemoteWebLinkList(extAccount, login, password, clientId, securityToken, sandboxMode, apiVersion, accountName)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccount` | XML element | Current element description. |
| `login` | string | Account |
| `password` | string | Password |
| `clientId` | string | Customer identifier |
| `securityToken` | string | Security token |
| `sandboxMode` | boolean | Sandbox mode |
| `apiVersion` | string | API version |
| `accountName` | string | Internal name of the external account |

**Returns:** an array with `webLinks` (XML element): Web links, `error` (string): Error description.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/sfdcConnector.js`  
**Evidence:** **undocumented**, schema

Lists web links for contacts and leads. On failure it does not throw: it returns default links and the error text in `error`.

### sfdcUpsertWebLinks

```js
nms.extAccount.sfdcUpsertWebLinks(webLinks, login, password, clientId, securityToken, sandboxMode, apiVersion, accountName)
```

| Parameter | Type | Description |
|---|---|---|
| `webLinks` | XML element | Web links |
| `login` | string | Account |
| `password` | string | Password |
| `clientId` | string | Customer identifier |
| `securityToken` | string | Security token |
| `sandboxMode` | boolean | Sandbox mode |
| `apiVersion` | string | API version |
| `accountName` | string | Internal name of the external account |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/sfdcConnector.js`  
**Evidence:** **undocumented**, schema

Creates or updates web links in Salesforce. This changes the remote system.

### crmSelectAll

```js
nms.extAccount.crmSelectAll(input, value, crmName)
```

| Parameter | Type | Description |
|---|---|---|
| `input` | XML element | List of remote tables |
| `value` | boolean | Selected |
| `crmName` | string | `mscrm`, `ood` or `sfdc`. |

**Returns:** `output` (XML element): List of remote tables.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/common.js`  
**Evidence:** **undocumented**, schema

Selects or clears every remote table in the list. The mandatory tables stay selected.

### crmEnumerationList

```js
nms.extAccount.crmEnumerationList(xmlExtAccount)
```

| Parameter | Type | Description |
|---|---|---|
| `xmlExtAccount` | XML element | XML body of the entity |

**Returns:** `output` (XML element): List of this external accounts' schema enumerations.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/common.js`  
**Evidence:** **undocumented**, schema

Returns the account element with the enumerations of its CRM schema and the local enumerations mapped to them.

### crmCopyToDbEnum

```js
nms.extAccount.crmCopyToDbEnum(xmlExtAccount)
```

| Parameter | Type | Description |
|---|---|---|
| `xmlExtAccount` | XML element | XML body of the entity |

**Returns:** `output` (XML element): XML body of the entity.  
**Call on:** the schema (static)  
**Implemented in:** `/crm/common.js`  
**Evidence:** **undocumented**, schema

Copies the remote enumerations of the CRM schema into database enumerations.

## Web analytics

### GetIntegrationDetails

```js
nms.extAccount.GetIntegrationDetails(partner, integrationName, integrationValue, username, password)
```

| Parameter | Type | Description |
|---|---|---|
| `partner` | number | Partner |
| `integrationName` | string | Integration name |
| `integrationValue` | string | Integration value |
| `username` | string | Login account |
| `password` | string | Password |

**Returns:** `output` (XML element): Integration details.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:webAnalyticsIntegration.js`  
**Evidence:** **undocumented**, schema

Reads the integration details from the partner. The `password` argument is the encrypted value.

### GetSegments

```js
nms.extAccount.GetSegments(extAccountId)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | number | External account ID |

**Returns:** `output` (XML element): List of segments.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:webAnalyticsIntegration.js`  
**Evidence:** **undocumented**, schema

Returns the segments of the integration.

### saveSegmentSelection

```js
nms.extAccount.saveSegmentSelection(data)
```

| Parameter | Type | Description |
|---|---|---|
| `data` | XML document | Not described by Adobe. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:aauimanager.js`  
**Evidence:** **undocumented**, schema

Saves the selected segments on the account.

### CopySegmentsInOption

```js
nms.extAccount.CopySegmentsInOption(name, newName)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Account name |
| `newName` | string | New account name |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:webAnalyticsIntegration.js`  
**Evidence:** **undocumented**, schema

Copies the segments into the option read by the web event recovery workflow.

### CopySegmentsInOptionV2

```js
nms.extAccount.CopySegmentsInOptionV2(oldName, newName)
```

| Parameter | Type | Description |
|---|---|---|
| `oldName` | string | Old account name |
| `newName` | string | New account name |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:aauimanager.js`  
**Evidence:** **undocumented**, schema

The newer form of the same copy.

### SetRemarketingParams

```js
nms.extAccount.SetRemarketingParams(operationId, extAccountId, segmentName, dlvTemplateId)
```

| Parameter | Type | Description |
|---|---|---|
| `operationId` | number | Campaign ID |
| `extAccountId` | number | External account ID |
| `segmentName` | string | Segment name |
| `dlvTemplateId` | number | Delivery template ID |

**Returns:** `workflowName` (string): Name of the new workflow which will process the segment.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:webAnalyticsIntegration.js`  
**Evidence:** **undocumented**, schema

Sets how a campaign processes a segment. It raises an error if the campaign has more than one workflow.

### GetRemarketingParams

```js
nms.extAccount.GetRemarketingParams(operationId, extAccountId)
```

| Parameter | Type | Description |
|---|---|---|
| `operationId` | number | Campaign ID |
| `extAccountId` | number | External account ID |

**Returns:** `segment` (XML element): Matching segment.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:webAnalyticsIntegration.js`  
**Evidence:** **undocumented**, schema

Returns the segment that matches the campaign.

### InitAppendClickFormula

```js
nms.extAccount.InitAppendClickFormula(partner, mask)
```

| Parameter | Type | Description |
|---|---|---|
| `partner` | number | Partner |
| `mask` | string | Comma-separated list of domains. |

**Returns:** `output` (string): Formula.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:webAnalyticsIntegration.js`  
**Evidence:** **undocumented**, schema

Builds the tracking formula that adds partner parameters to URLs of those domains.

### doSave

```js
nms.extAccount.doSave(data)
```

| Parameter | Type | Description |
|---|---|---|
| `data` | XML document | Not described by Adobe. |

**Returns:** `id` (string).  
**Call on:** the schema (static)  
**Implemented in:** `nms:aauimanager.js`  
**Evidence:** **undocumented**, schema

Creates or updates a web analytics integration from a form document. It needs `internalName`, `id` and `email`, and `folderid` for a new account.

## Social and LINE channels

### SubscribeToRealTimeUpdates

```js
nms.extAccount.SubscribeToRealTimeUpdates(name, appId, appSecret)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Internal name of the Facebook Connect type external account |
| `appId` | string | ID of the Facebook application |
| `appSecret` | string | Facebook application secret |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:extAccount.js`  
**Evidence:** **undocumented**, schema

Subscribes a Facebook application to update notifications.

### UnsubscribeToRealTimeUpdates

```js
nms.extAccount.UnsubscribeToRealTimeUpdates(internalName, appId, appSecret)
```

| Parameter | Type | Description |
|---|---|---|
| `internalName` | string | Internal name of the Facebook Connect type external account |
| `appId` | string | ID of the Facebook application |
| `appSecret` | string | Facebook application secret |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:extAccount.js`  
**Evidence:** **undocumented**, schema

Removes that subscription.

### GetFacebookToken

```js
nms.extAccount.GetFacebookToken(graphTokenUrl, clientKey, appURL, clientSecret, appCode)
```

| Parameter | Type | Description |
|---|---|---|
| `graphTokenUrl` | string | Facebook graph token Url |
| `clientKey` | string | APP Client key |
| `appURL` | string | Campaign delegation app url |
| `clientSecret` | string | Client secret |
| `appCode` | string | App code |

**Returns:** `respStr` (string): Session token.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:extAccount.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

> **Internal, do not use.** It exchanges an OAuth code for an access token and returns the raw answer, token included. The client secret argument is the encrypted value. Adobe's Facebook connector calls it.

### getAccessTokenFirstTime

```js
nms.extAccount.getAccessTokenFirstTime(channelId)
```

| Parameter | Type | Description |
|---|---|---|
| `channelId` | string | Channel ID for the Line Account |

**Returns:** `accessToken` (string): Access token for Line Account.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:lineConnector-v2.js`  
**Evidence:** **undocumented**, schema

> **Internal, do not use.** It requests a new LINE access token for the account and returns it. The LINE connector manages tokens for you.

### UpdateLINESyncWkfForMC

```js
nms.extAccount.UpdateLINESyncWkfForMC(extAccountId)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | number | Message Center external account identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:lineConnector-v2.js`  
**Evidence:** **undocumented**, schema

Creates the LINE data synchronization workflow for a Message Center account. It raises an error if an old workflow is still running.

## Instances and services

### LogonToRemoteInstance

```js
nms.extAccount.LogonToRemoteInstance(remoteInstanceUrl, login, password)
```

| Parameter | Type | Description |
|---|---|---|
| `remoteInstanceUrl` | string | Remote instance Url |
| `login` | string | User account |
| `password` | string | The encrypted password stored on the external account. |

**Returns:** an array with `sessionToken` (string): Session token, `sessionInfo` (XML element): Session parameters, `securityToken` (string): Security token.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:extAccount.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

> **Internal, do not use.** It decrypts the password, logs on to another instance and returns session and security tokens. Anyone who holds them can act as that user. Adobe's Message Center code uses it. For your own integrations, ask your administrator which way of logging on is supported.

### InitializeExecutionInstanceAccount

```js
nms.extAccount.InitializeExecutionInstanceAccount(extAccountId)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | number | Account ID |

**Returns:** `executionInstanceId` (number): Execution instance identifier.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:extAccount.js`  
**Evidence:** **undocumented**, schema

Returns the execution instance id of an account.

### UpdateMCSynchWkf

```js
nms.extAccount.UpdateMCSynchWkf(extAccountId)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | number | Message Center external account identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:messageCenter.js`  
**Evidence:** **undocumented**, schema

Creates the Message Center archiving workflow. It raises an error if an old workflow is still running.

### GetDeliverabilityServerDetails

```js
nms.extAccount.GetDeliverabilityServerDetails(sname)
```

| Parameter | Type | Description |
|---|---|---|
| `sname` | string | Name of the external account |

**Returns:** `serverDetails` (XML element): URL of the deliverability server.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:delivery.js`  
**Evidence:** **undocumented**, schema

> **Internal, do not use.** It returns the server, account and stored password of the deliverability account. The library function ignores the `sname` argument and always reads the account `deliverabilityInstance`.

## Examples

```js
nms.extAccount.DeploySQLFunctions("cusWarehouse");
```

Here `cusWarehouse` is the internal name of an external database account.

## See also

[decryptPassword](decryptPassword.md), [HttpClientRequest](HttpClientRequest.md)

---
id: xtk-session
title: "xtk:session"
kind: soap
build: "7 (9421)"
summary: "Logon, writing and deleting records, identifiers, options, caches and server information. Includes xtk.session.Write, the standard way to save data."
apis: [xtk:session#Logon, xtk:session#BearerTokenLogon, xtk:session#GetUserInfo, xtk:session#Logoff, xtk:session#KillSession, xtk:session#ClearUserContextCache, xtk:session#TestCnx, xtk:session#ChangePassword, xtk:session#GetServerTime, xtk:session#ServerShutdown, xtk:session#GetOption, xtk:session#GetNewIds, xtk:session#GetNewIdsEx, xtk:session#GetCnxInfo, xtk:session#FormatDataPolicy, xtk:session#Encrypt, xtk:session#EncryptString, xtk:session#ReEncryptPassword, xtk:session#EncryptPassword, xtk:session#EncryptSensitiveString, xtk:session#EncryptServerPassword, xtk:session#EncryptStringWithServerPassword, xtk:session#HashPassword, xtk:session#Diff, xtk:session#GetTAClientId, xtk:session#SaveMarketingBuildNumber, xtk:session#NewInstance, xtk:session#Duplicate, xtk:session#DuplicateWithMappingId, xtk:session#DuplicateTo, xtk:session#ApplyDuplicateRules, xtk:session#SetDefaults, xtk:session#SetDefaultValues, xtk:session#Load, xtk:session#LoadIfExists, xtk:session#LoadAsText, xtk:session#Store, xtk:session#Remove, xtk:session#GetPkList, xtk:session#Write, xtk:session#Ingest, xtk:session#IngestExt, xtk:session#WriteCollection, xtk:session#DeleteCollection, xtk:session#ImportCollection, xtk:session#GetImages, xtk:session#GetEntityIfMoreRecent, xtk:session#GetDirtyCacheEntities, xtk:session#InvalidateSchemaInCache, xtk:session#InvalidateSchemasInCache, xtk:session#GetActiveApplicationMenus, xtk:session#GetDefaultEntity]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/session.xml
  - datakit/xtk/eng/schema/srcSchema.xml:46
  - datakit/nms/eng/js/extAccount.js:107
  - datakit/nms/eng/jssp/imslogin.jssp:101
  - datakit/nl/eng/postupgrade.xml:1760
  - datakit/crm/eng/js/connector.js:1511
  - datakit/nms/eng/js/lineAccountConfig.js:64
---

# xtk:session

Logon, writing and deleting records, identifiers, options, caches and server information. Includes xtk.session.Write, the standard way to save data.

The `xtk:session` schema holds general server methods. It has two kinds of method:

- **Static methods.** Call them on the schema: `xtk.session.Write(...)`.
- **Record methods** (`NewInstance`, `Duplicate`, `Load` and others). Call them on a record of your own schema, for example `var operator = xtk.operator.create(); operator.Duplicate(...)`. The signature blocks below show them as `session.`.

A method with several results returns an array, in the order listed.

## Writing data

`Write`, `WriteCollection` and `DeleteCollection` cover most needs. To read data, use [xtk:queryDef](xtk-queryDef-ExecuteQuery.md).

### Attributes that control a write

The document describes the change. Its `xtkschema` attribute names the schema.

| Attribute | Meaning |
|---|---|
| `xtkschema` | Schema of the element, for example `cus:store`. |
| `_operation` | What to do with the element. See the table below. |
| `_key` | XPaths that identify the existing record, separated by commas, for example `@id` or `@name,@namespace`. A linked value is allowed, for example `@name,enum/@id`; then add the `enum` child element with its `id`. |

| `_operation` | Effect (from the `xtk:srcSchema:operation` enumeration) |
|---|---|
| `insertOrUpdate` | Updates the record, or creates it if it does not exist. |
| `insert` | Creates a record without checking for an existing one. |
| `update` | Updates the record. Error if it does not exist. |
| `delete` | Finds the record and deletes it. |
| `none` | Only finds the record, to link to it. Error if it does not exist. |

> **Trap:** set `_operation` and `_key` yourself. What `Write` does when they are missing is not confirmed. Adobe deletes options by `name` without `_key`, so the schema's own key can identify a record.

### Write

Saves one entity: creates, updates or deletes it. The document only needs the key and the values to change. You can pass an E4X literal, a DOM element, or a plain object with `NLWS.xtkSession.Write`.

```js
xtk.session.Write(doc)
```

| Parameter | Type | Description |
|---|---|---|
| `doc` | XML document | The change to apply. See the attributes above. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

A child element with `_operation="none"` links to an existing record without changing it. In Adobe's code, an access right refers to its operator this way: `<operator _operation="none" name="delivery"/>`.

### WriteCollection

Writes several entities in one call.

```js
xtk.session.WriteCollection(doc)
```

| Parameter | Type | Description |
|---|---|---|
| `doc` | XML document | A collection element with `xtkschema`, and one child element per record. Each child can have its own `_operation` and `_key`. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

In Adobe's code, the root element is named `<schema name>-collection` or `collection`.

### DeleteCollection

Deletes all records of a schema that match a condition.

```js
xtk.session.DeleteCollection(schema, where, ignoreDeleteStatus)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Schema ID, for example `cus:store`. |
| `where` | XML element | A `where` element with `condition` children, as in a query. A plain object also works with `NLWS.xtkSession`. |
| `ignoreDeleteStatus` | boolean | Adobe's label is all that is known. Adobe's code passes `true`, `false`, or nothing. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

> **Trap:** this deletes every matching record. Check the condition with a count query first.

### ImportCollection

Updates a list of entities through an import. How it differs from `WriteCollection` is not confirmed.

```js
xtk.session.ImportCollection(doc)
```

| Parameter | Type | Description |
|---|---|---|
| `doc` | XML document | Data document |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Ingest

Inserts a record in a staging schema and returns the UUID keys. The schema example uses `nms:recipientStg`. Adobe's shipped code does not call it, so test before you rely on it.

```js
xtk.session.Ingest(doc)
```

| Parameter | Type | Description |
|---|---|---|
| `doc` | XML document | New document to be inserted. |

**Returns:** `sUuids` (string): UUID values result.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### IngestExt

Inserts or updates a record in a staging schema. Adobe's shipped code does not call it either, so test before you rely on it.

```js
xtk.session.IngestExt(doc)
```

| Parameter | Type | Description |
|---|---|---|
| `doc` | XML document | Document to be inserted or updated. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### GetNewIds

Reserves primary keys, so you know the ID before the insert. In Adobe's code, the call asks for 1 and uses the result directly as the ID.

```js
xtk.session.GetNewIds(count)
```

| Parameter | Type | Description |
|---|---|---|
| `count` | number | Number of identifiers that this method should return |

**Returns:** `idList` (string): Comma separated list of identifiers.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetNewIdsEx

Same, for a named sequence. Adobe's web app code uses the entity's key sequence, or `autouuid_seq` for UUID keys on a full FDA instance. See also [ID and date functions](id-and-date-functions.md).

```js
xtk.session.GetNewIdsEx(count, sequence)
```

| Parameter | Type | Description |
|---|---|---|
| `count` | number | Number of identifiers that this method should return |
| `sequence` | string | Name of the sequence to increment |

**Returns:** `idList` (string): Comma separated list of identifiers.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### FormatDataPolicy

Applies a data policy (a cleaning rule of a schema field) to a string. On failure it returns the string unchanged.

```js
xtk.session.FormatDataPolicy(dataPolicy, value)
```

| Parameter | Type | Description |
|---|---|---|
| `dataPolicy` | string | Name of the data policy. |
| `value` | string | String to transform. |

**Returns:** `result` (string).  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, schema

## Working with one record

These are persistence methods. Schema objects get them from `xtk:session`. A primary key has the form `namespace:schema|value`, for example `xtk:operator|12345`.

### NewInstance

Fills a new object with default values. Nothing is saved.

```js
session.NewInstance()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Duplicate

Fills the object with a copy of an existing record. Change the values, then call `save()`.

```js
session.Duplicate(pk)
```

| Parameter | Type | Description |
|---|---|---|
| `pk` | primarykey | Primary key of the source document |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### DuplicateWithMappingId

Same as `Duplicate`, and also returns how the old IDs map to the new ones.

```js
session.DuplicateWithMappingId(pk)
```

| Parameter | Type | Description |
|---|---|---|
| `pk` | primarykey | Primary key of the source document |

**Returns:** `mapping` (XML element): ID mapping.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### DuplicateTo

Duplicates a record into a folder.

```js
session.DuplicateTo(pk, folder)
```

| Parameter | Type | Description |
|---|---|---|
| `pk` | primarykey | Primary key of the source document |
| `folder` | primarykey | Primary key of the destination folder |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### ApplyDuplicateRules

Applies the duplication settings and default values to the object.

```js
session.ApplyDuplicateRules()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### SetDefaults

Sets default values on the object.

```js
session.SetDefaults()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### SetDefaultValues

Sets default values for an XPath.

```js
session.SetDefaultValues(xpath)
```

| Parameter | Type | Description |
|---|---|---|
| `xpath` | string | XPath |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### GetDefaultEntity

Returns an empty entity of a schema, with its default values.

```js
xtk.session.GetDefaultEntity(schema)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Schema ID, for example `cus:store`. |

**Returns:** `doc` (XML document): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Load

Loads a record into the object.

```js
session.Load(pk)
```

| Parameter | Type | Description |
|---|---|---|
| `pk` | primarykey | Primary key |

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### LoadIfExists

Same, but tells you whether the record exists.

```js
session.LoadIfExists(pk)
```

| Parameter | Type | Description |
|---|---|---|
| `pk` | primarykey | Primary key |

**Returns:** `Exists` (boolean): Shows if entity exists.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### LoadAsText

Returns the content of a record as text.

```js
xtk.session.LoadAsText(pk)
```

| Parameter | Type | Description |
|---|---|---|
| `pk` | primarykey | Primary key |

**Returns:** `Content` (string): Entity content.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### Store

Saves the object. Adobe hides this method, and a schema comment calls it inefficient. Use `save()` or `Write`.

```js
session.Store()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Evidence:** **undocumented**, schema

### Remove

Deletes the record.

```js
session.Remove()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### GetPkList

Returns the primary keys of the object.

```js
session.GetPkList()
```

**Returns:** `pkList` (primarykeylist): Primary keys.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

### Diff

Returns the original and the current version of a document.

```js
xtk.session.Diff(pk)
```

| Parameter | Type | Description |
|---|---|---|
| `pk` | primarykey | Primary key of the document |

**Returns:** an array with `original` (string), `current` (string).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Logon and tokens

> **Security:** session tokens and security tokens give the same access as the operator. Never log them, put them in a URL, or store them in a workflow variable or a page.

A script that runs inside Campaign already has a session. You need these methods to reach another instance, or in logon pages.

### Logon

Opens a session with a login and a password.

```js
xtk.session.Logon(login, password, parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `login` | string | Operator login. |
| `password` | string | Password in clear text. Never write it in the script. |
| `parameters` | XML element | Connection settings. Adobe's code passes an empty `<parameters/>`. |

**Returns:** an array with `sessionToken` (string): Session token, `sessionInfo` (sessionInfo): Session parameters, `securityToken` (string): Security token. Adobe's code reads item 0 (session token) and item 2 (security token).  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

To log on to a remote instance, Adobe's code calls the method through a [SoapService](SoapService.md) on an [HttpSoapConnection](HttpSoapConnection.md) to `/nl/jsp/soaprouter.jsp`, then adds the two tokens to the connection with `addTokens`. Through this proxy, pass `""` as an extra first argument (the token). No example here: it needs a clear-text password. Prefer the platform features that use an external account.

### BearerTokenLogon

Opens a session with an Adobe IMS bearer token. Adobe's IMS login page calls it and puts the session token in a cookie.

```js
xtk.session.BearerTokenLogon(bearerToken)
```

| Parameter | Type | Description |
|---|---|---|
| `bearerToken` | string | IMS token. Treat it like a password. |

**Returns:** an array with `sessionToken` (string): Session token, `sessionInfo` (sessionInfo): Session parameters, `securityToken` (string): Security token.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### Logoff

Closes the current session. Adobe's code also expires the `__sessiontoken` cookie.

```js
xtk.session.Logoff()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### KillSession

Closes another session. Adobe's operator form calls it with the login, to force a logout after connection settings change.

```js
xtk.session.KillSession(Id)
```

| Parameter | Type | Description |
|---|---|---|
| `Id` | string | Login or session ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, schema

### GetUserInfo

Returns information about the current operator: login, time zone, locale, groups, rights and installed packages.

```js
xtk.session.GetUserInfo()
```

**Returns:** `userInfo` (sessionUserInfo): User parameters.  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### ChangePassword

Changes the password of the current operator. To set the password of another operator, see [ResetPassword](xtk-operator.md).

> **Security:** both values are clear text. Take them from a password field, never from the script, and never log them.

```js
xtk.session.ChangePassword(oldPassword, newPassword)
```

| Parameter | Type | Description |
|---|---|---|
| `oldPassword` | string | Old password |
| `newPassword` | string | New password |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Encrypting secrets

These methods encrypt a string so that it can be stored. They differ by key and by algorithm.

| Method | Key (schema text) | Algorithm |
|---|---|---|
| `Encrypt` | instance key | not stated |
| `EncryptString` | instance key | AES, GCM mode |
| `EncryptPassword` | secret key | not stated |
| `EncryptSensitiveString` | secret key | AES, GCM mode |
| `EncryptServerPassword` | server key | not stated |
| `EncryptStringWithServerPassword` | server key | AES, GCM mode |
| `HashPassword` | server key | hash |

> **Security:** never write a clear-text secret in a script or a log. Take it from a protected input. Use the method that matches the feature that will read the value: an account field expects one specific format.

In Adobe's code, `EncryptPassword` fills the password and secret fields of external accounts, and `EncryptServerPassword` protects a CAPTCHA key stored in an option. The other methods are not used there. Related native functions: [encryption functions](encryption-functions.md).

### Encrypt
```js
xtk.session.Encrypt(decrypted)
```

| Parameter | Type | Description |
|---|---|---|
| `decrypted` | string | Text to encrypt. |

**Returns:** `encrypted` (string).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### EncryptString
```js
xtk.session.EncryptString(decrypted)
```

| Parameter | Type | Description |
|---|---|---|
| `decrypted` | string | Text to encrypt. |

**Returns:** `encrypted` (string).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### EncryptPassword
```js
xtk.session.EncryptPassword(decrypted)
```

| Parameter | Type | Description |
|---|---|---|
| `decrypted` | string | Password or secret in clear text. |

**Returns:** `encrypted` (string).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

### EncryptSensitiveString
```js
xtk.session.EncryptSensitiveString(decrypted)
```

| Parameter | Type | Description |
|---|---|---|
| `decrypted` | string | Text to encrypt. |

**Returns:** `encrypted` (string).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### EncryptServerPassword
```js
xtk.session.EncryptServerPassword(decrypted)
```

| Parameter | Type | Description |
|---|---|---|
| `decrypted` | string | Text to encrypt. |

**Returns:** `encrypted` (string).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### EncryptStringWithServerPassword
```js
xtk.session.EncryptStringWithServerPassword(decrypted)
```

| Parameter | Type | Description |
|---|---|---|
| `decrypted` | string | Text to encrypt. |

**Returns:** `encrypted` (string).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### HashPassword
```js
xtk.session.HashPassword(decrypted)
```

| Parameter | Type | Description |
|---|---|---|
| `decrypted` | string | Password in clear text. |

**Returns:** `encrypted` (string).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Options and cache

### GetOption

Returns the value of an option as a string, with its data type. In Adobe's code, type `0` means the option is not set. The native [getOption](getOption.md) function returns a typed value and is shorter. To write an option, see [setOption](setOption.md).

```js
xtk.session.GetOption(name)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Internal name of the option. |

**Returns:** an array with `value` (string): Option value as a string, `type` (number).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Through a remote `SoapService` proxy, pass `""` as an extra first argument.

### ClearUserContextCache

Clears the cached user context of sessions.

```js
xtk.session.ClearUserContextCache()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, schema

### InvalidateSchemaInCache

Removes one schema from the instance cache.

```js
xtk.session.InvalidateSchemaInCache(schemaId)
```

| Parameter | Type | Description |
|---|---|---|
| `schemaId` | string | Schema ID, for example `cus:store`. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### InvalidateSchemasInCache

Same for several schemas. The separator between IDs is not confirmed.

```js
xtk.session.InvalidateSchemasInCache(schemaIds)
```

| Parameter | Type | Description |
|---|---|---|
| `schemaIds` | string | The ID of the schemas, name and namespace |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### GetEntityIfMoreRecent

Returns an entity only if its MD5 differs from the one you pass. Use it to refresh a cached copy.

```js
xtk.session.GetEntityIfMoreRecent(pk, md5, mustExist)
```

| Parameter | Type | Description |
|---|---|---|
| `pk` | string | Primary key |
| `md5` | string | MD5 key |
| `mustExist` | boolean | Not described by Adobe. |

**Returns:** `doc` (XML document): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetDirtyCacheEntities

Takes a list of cached entities and returns those that are out of date. The document format is not confirmed.

```js
xtk.session.GetDirtyCacheEntities(cacheEntities)
```

| Parameter | Type | Description |
|---|---|---|
| `cacheEntities` | XML document | List of cached entities |

**Returns:** `dirtyEntities` (XML document): List of dirty entities.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Server information

### TestCnx

Tests the connection.

```js
xtk.session.TestCnx()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetServerTime

Returns the date and time of the server.

```js
xtk.session.GetServerTime()
```

**Returns:** `serverTime` (Date).  
**Call on:** the schema (static)  
**Access:** `anonymous`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetCnxInfo

Returns information about current connections.

```js
xtk.session.GetCnxInfo()
```

**Returns:** `cnxInfo` (XML document): Returned document.  
**Call on:** the schema (static)  
**Access:** `conditionalAdmin`  
**Evidence:** official documentation, schema

### GetActiveApplicationMenus

Returns the menus of the applications enabled for the current login. In Adobe's code, callers pick a menu by `name` and loop over its `command` elements.

```js
xtk.session.GetActiveApplicationMenus()
```

**Returns:** `doc` (XML document): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetImages

Loads images. Adobe's report export reads the base64 content from `image.data` in the result.

```js
xtk.session.GetImages(pkList)
```

| Parameter | Type | Description |
|---|---|---|
| `pkList` | string | Primary keys of the images. Adobe's code passes one. |

**Returns:** `doc` (XML document): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### ServerShutdown

Asks the server to shut down. It affects all users. Do not call it from a script.

```js
xtk.session.ServerShutdown()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, schema

## Internal methods

> **Internal, do not use.** These methods serve the console and the platform. Do not call them from custom code.

### ReEncryptPassword

Converts a password encrypted with the old key to the secret key. Adobe's account forms call it for older console versions. In your own code, encrypt the new value with `EncryptPassword` instead.

```js
xtk.session.ReEncryptPassword(oldPassword)
```

| Parameter | Type | Description |
|---|---|---|
| `oldPassword` | string | Value encrypted with the old key. |

**Returns:** `newPassword` (string).  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

### GetTAClientId

Returns the client ID of the Adobe IO technical account. Undocumented.

```js
xtk.session.GetTAClientId()
```

**Returns:** `clientId` (string).  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, schema

### SaveMarketingBuildNumber

Lets the marketing instance record its build number on a mid-sourcing or execution instance. Undocumented.

```js
xtk.session.SaveMarketingBuildNumber(hostName, buildNum)
```

| Parameter | Type | Description |
|---|---|---|
| `hostName` | string | Hostname of the marketing server |
| `buildNum` | number | Build number of the marketing instance |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

## Examples

Create or update, then only update, then delete one record:

```js
xtk.session.Write(<store xtkschema="cus:store" _operation="insertOrUpdate" _key="@code"
                         code="PAR01" label="Paris"/>);

xtk.session.Write(<store xtkschema="cus:store" _operation="update" _key="@code"
                         code="PAR01" label="Paris Opera"/>);

xtk.session.Write(<store xtkschema="cus:store" _operation="delete" _key="@code"
                         code="PAR01"/>);
```

The same write with a plain object, keyed on two fields:

```js
NLWS.xtkSession.Write({ recipient: {
  xtkschema: "nms:recipient",
  _operation: "insertOrUpdate",
  _key: "@email,@lastName",
  email: "ann@example.com",
  lastName: "Martin",
  firstName: "Ann"
}});
```

Write several records in one call:

```js
var stores = <store-collection xtkschema="cus:store"/>;
var codes = ["PAR01", "LYO01"];
for (var i = 0; i < codes.length; i++)
  stores.appendChild(<store _operation="insertOrUpdate" _key="@code"
                            code={codes[i]} isOpen="1"/>);
xtk.session.WriteCollection(stores);
```

Delete by condition:

```js
var where = { where: { condition: [
  { expr: "@isOpen = 0" },
  { expr: "@lastModified < AddDays(GetDate(), -365)" }
] } };
NLWS.xtkSession.DeleteCollection("cus:store", where);
```

## See also

[xtk:queryDef](xtk-queryDef-ExecuteQuery.md), [setOption](setOption.md), [xtk:operator](xtk-operator.md), [xtk:serverOptions](xtk-serverOptions.md)

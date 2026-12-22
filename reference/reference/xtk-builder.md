---
id: xtk-builder
title: "xtk:builder (database, schemas and packages)"
kind: soap
build: "7 (9421)"
summary: "Server methods that create and update the database, generate schemas, install packages, run SQL or JavaScript and manage Full FDA data."
apis: [xtk:builder#GetDbParams, xtk:builder#GetDbCnxSettings, xtk:builder#GenCreateDbDDL, xtk:builder#CreateDb, xtk:builder#GenUpdateDbDDL, xtk:builder#UpdateDb, xtk:builder#InstallVendorPackages, xtk:builder#InstallPackageImpl, xtk:builder#InstallPackage, xtk:builder#ResolvePackageReferences, xtk:builder#BuildSchema, xtk:builder#BuildSchemaFromId, xtk:builder#BuildOutputSchema, xtk:builder#BuildStagingSchema, xtk:builder#BuildSqlSchemaDiff, xtk:builder#BuildUpdateSchemaDiff, xtk:builder#BuildUpdateOneSchemaDiff, xtk:builder#GenerateNavTree, xtk:builder#BuildOutputNavTree, xtk:builder#GetDefaultNamespace, xtk:builder#RemoveSchemaLinkRef, xtk:builder#GenerateSchema, xtk:builder#UpdateSchemaFromDatabase, xtk:builder#UpdateTempSchemasFromDatabase, xtk:builder#ExecSql, xtk:builder#ExecSqlScript, xtk:builder#CheckTableExists, xtk:builder#EvaluateJavaScript, xtk:builder#EvaluateJavaScriptTemplate, xtk:builder#GenCreateOrUpdateSchemaSequenceDDL, xtk:builder#CreateXxlSchemas, xtk:builder#CopyXxlData, xtk:builder#UpdateXxlDeliveryMappings, xtk:builder#RebuildAllSchemas]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/builder.xml
  - datakit/xtk/eng/srcSchema/builder.xml
  - datakit/xtk/eng/js/package.js:780
  - datakit/xtk/eng/form/updatedb.xml:5
  - datakit/xtk/eng/form/createdb.xml:248
  - datakit/nl/eng/postupgrade.xml:6838
  - datakit/xxl/eng/js/fullfda.js:174
---

# xtk:builder (database, schemas and packages)

Server methods that create and update the database, generate schemas, install packages, run SQL or JavaScript and manage Full FDA data.

These are the methods behind the database wizards and the package import wizard. Many of them are powerful and hard to undo.

> **Trap:** several methods here change the database structure, install packages or run SQL and JavaScript. Run them on a test instance first and keep a database backup. Methods marked `admin` under **Access** are for administrators. A method without that line has no access limit declared in the schema; this does not prove that anyone may call it.

## Database settings

### GetDbParams
Returns the definition of the current data source and the database parameters, including the package list. Both are XML elements. Adobe's code renames them `dbcnx` and `createdbParameters` and sends them to other builder methods.

> **Trap:** connection settings can describe the database account. Whether a password is included is not confirmed. Do not log or store the result.

```js
xtk.builder.GetDbParams()
```

**Returns:** an array with `dbcnx` (XML element): Data source definition, `dbParameters` (XML element): Data source parameters (including package list).  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### GetDbCnxSettings
Returns only the connection settings (the `dbcnx` element). The same care applies.

```js
xtk.builder.GetDbCnxSettings()
```

**Returns:** `dbcnx` (XML element): Data source definition.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, schema

## Create and update the database

### GenCreateDbDDL
Generates the SQL script that creates the database structure. It does not run it. The method is not static: the database creation wizard calls it on a `builder` document that holds `dbcnx` and `createdbParameters`.

```js
builder.GenCreateDbDDL()
```

**Returns:** `sqlDDL` (string): SQL script.  
**Call on:** a record of this schema (not static)  
**Access:** `admin`  
**Evidence:** official documentation, schema

### CreateDb
> **Warning: changes the database.** It creates a database. With `overwriteDatabase` set in `createdbParameters`, an existing database is deleted and created again. With `overwriteTables`, existing tables are deleted.

Takes the same `builder` document. This is the job that the database creation wizard starts.

```js
xtk.builder.CreateDb(parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | Creation parameters |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, schema

### GenUpdateDbDDL
Returns the SQL statements that update the database for a given `sqlSchema` element. It only generates them. In Adobe's code, each child of the result is then run with `sqlExecScript`, on the data source named in its `dataSource` attribute.

```js
xtk.builder.GenUpdateDbDDL(parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | Update parameters |

**Returns:** `DDLStmts` (XML element): SQL scripts.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

### UpdateDb
> **Warning: changes the database structure.** Tables, fields and indexes can be changed or removed.

Applies a database update. The update wizard sends the difference document from `BuildUpdateSchemaDiff`, where `commitDiff` marks the changes to apply.

```js
xtk.builder.UpdateDb(parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | Creation parameters |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, schema

### BuildSqlSchemaDiff
Builds a document that describes the differences between the database and its logical description.

```js
xtk.builder.BuildSqlSchemaDiff(sqlDiffParam, package)
```

| Parameter | Type | Description |
|---|---|---|
| `sqlDiffParam` | XML element | Extension Parameters |
| `package` | XML element | Initial package |

**Returns:** `sqlSchemaDiff` (XML document): SqlSchemaDiff generated.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### BuildUpdateSchemaDiff
Compares the schemas with the physical database. It returns a document of `table` elements with a `diffStatus` attribute. It only reports. Adobe's code builds the input as a `sqlSchema` element that holds `dbcnx` and `createdbParameters`.

```js
xtk.builder.BuildUpdateSchemaDiff(parameters, useNamingConventions)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | Update parameters |
| `useNamingConventions` | boolean | Use SQL naming conventions to compute paths of new fields. |

**Returns:** `sqlSchemaDiff` (XML document): Generated schema.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### BuildUpdateOneSchemaDiff
The same comparison for one schema.

```js
xtk.builder.BuildUpdateOneSchemaDiff(schemaId, useNamingConventions)
```

| Parameter | Type | Description |
|---|---|---|
| `schemaId` | string | Schema identifier |
| `useNamingConventions` | boolean | Use SQL naming conventions to compute paths of new fields. |

**Returns:** `sqlSchemaDiff` (XML document): Generated schema.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GenCreateOrUpdateSchemaSequenceDDL
Returns the SQL that creates or updates the ID sequence of a schema. It does not run it. Adobe's code passes the text to `ExecSqlScript`.

```js
xtk.builder.GenCreateOrUpdateSchemaSequenceDDL(schemaId, newSequence, oldSequence)
```

| Parameter | Type | Description |
|---|---|---|
| `schemaId` | string | Schema identifier |
| `newSequence` | string | New sequence |
| `oldSequence` | string | Old sequence |

**Returns:** `sqlDDL` (string): SQL script.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

### CheckTableExists
Tells whether a table exists. Adobe's code passes `"default"` for the main database.

```js
xtk.builder.CheckTableExists(dataSource, tableName)
```

| Parameter | Type | Description |
|---|---|---|
| `dataSource` | string | Data source |
| `tableName` | string | Table name |

**Returns:** `exists` (boolean): Result.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Packages

### InstallPackage
> **Warning: installs a package.** It creates and overwrites entities such as schemas, forms, scripts and workflows. Package content can contain code that runs later.

Checks a package and imports it. The argument is an element with a `package` child. The library resolves references and compares versions and builds.

- If there are warnings, nothing is imported and the call fails with an error (the library uses `logError`, which throws).
- `ignoreWarnings="true"` on `package` installs despite warnings.
- `buildNumber="*"` on `package` skips the version and build check.

```js
xtk.builder.InstallPackage(parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | XML element containing the package to import. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Implemented in:** `xtk:package.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### InstallVendorPackages
> **Warning: installs built-in packages.** This can add schemas, data and workflows, and you cannot simply uninstall them.

Installs the standard packages listed under `createdbParameters/packages`, each with `namespace`, `name` and `enabled="true"`.

```js
xtk.builder.InstallVendorPackages(parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | Parameters |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### InstallPackageImpl
> **Internal, do not use.** It imports a package without the checks that `InstallPackage` makes. Adobe's help text also says not to use it. Use `InstallPackage`.

```js
xtk.builder.InstallPackageImpl(parameters, force)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | XML element containing the package to import. |
| `force` | boolean | Enable to force package installation regardless of packages and instance type compatibility. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### ResolvePackageReferences
Resolves the dependencies between the entities of a package. It returns the changed package and the number of warnings. `InstallPackage` calls it before the import.

```js
xtk.builder.ResolvePackageReferences(parameters)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | XML element containing the package to import. |

**Returns:** an array with `patchedPackage` (XML element): Processed package, `warningNb` (number): Number of warnings generated.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

## Schemas

A source schema is what you write. The server generates the final schema from it and its extensions. Generating a schema does not by itself change the database tables; use the update methods above for that.

### BuildSchema
Generates a schema from a source schema that you pass as XML.

```js
xtk.builder.BuildSchema(source)
```

| Parameter | Type | Description |
|---|---|---|
| `source` | XML element | Source schema |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### BuildSchemaFromId
Generates a schema again from the stored source schema. Call it after you save or delete a source schema or an extension.

```js
xtk.builder.BuildSchemaFromId(schemaId)
```

| Parameter | Type | Description |
|---|---|---|
| `schemaId` | string | Schema ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### BuildOutputSchema
Generates a schema and returns it. With `saveEntity` set to true, it also saves it.

```js
xtk.builder.BuildOutputSchema(source, saveEntity)
```

| Parameter | Type | Description |
|---|---|---|
| `source` | XML element | Source schema |
| `saveEntity` | boolean | Save schema after generation |

**Returns:** `schema` (XML document): Generated schema.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### BuildStagingSchema
Generates the staging schema of a schema. Its name is the original name plus `Stg`. In Adobe's code it is used with Full FDA, and `installAsPackage` is true.

```js
xtk.builder.BuildStagingSchema(schemaId, installAsPackage)
```

| Parameter | Type | Description |
|---|---|---|
| `schemaId` | string | Schema ID |
| `installAsPackage` | boolean | Install schema as package |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

### RebuildAllSchemas
Generates all schemas again from the source schemas. It affects the whole instance.

```js
xtk.builder.RebuildAllSchemas()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, schema

### GenerateSchema
Generates a schema from a few parameters and a source element. Adobe's schema discovery uses `<parameters type="view" sqltable="..."/>` for the main database and `type="extView"` for other data sources.

```js
xtk.builder.GenerateSchema(parameters, source)
```

| Parameter | Type | Description |
|---|---|---|
| `parameters` | XML element | Not described by Adobe. |
| `source` | XML element | Generation parameters |

**Returns:** `schema` (XML document): Generated schema.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### UpdateSchemaFromDatabase
> **Trap:** this changes the schema definition to match the database table. It can overwrite your changes.

Updates a schema from the physical table.

```js
xtk.builder.UpdateSchemaFromDatabase(id)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Schema identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### UpdateTempSchemasFromDatabase
Does the same for a collection of temporary schemas. It returns the new schemas and a warning text.

```js
xtk.builder.UpdateTempSchemasFromDatabase(schema)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | XML element | Schema to regenerate |

**Returns:** an array with `result` (XML element): Generated schema, `warning` (string): Warning.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### RemoveSchemaLinkRef
> **Warning:** removes a schema and the reverse links that point to it.

```js
xtk.builder.RemoveSchemaLinkRef(id, extendedSchema)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | string | Schema identifier |
| `extendedSchema` | string | Extension schema |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### GetDefaultNamespace
Returns the default namespace.

```js
xtk.builder.GetDefaultNamespace()
```

**Returns:** `namspace` (string): Namespace.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Navigation tree

### GenerateNavTree
Merges all navigation tree definitions and saves the result as `xtk:merged`. Call it after you save a navigation tree.

```js
xtk.builder.GenerateNavTree()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### BuildOutputNavTree
Merges the stored definitions with the one you pass and returns the result. `save` also saves it.

```js
xtk.builder.BuildOutputNavTree(navtreeSource, save)
```

| Parameter | Type | Description |
|---|---|---|
| `navtreeSource` | XML element | Source navigation tree |
| `save` | boolean | Save the result |

**Returns:** `navtree` (XML document): Result of the merge.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

## Run SQL and JavaScript

> **Warning:** these methods run whatever text you give them, with the rights of the server. Never build the text from user input.

### ExecSql
Runs one SQL statement on a data source. There are no bound values. For scripts on the main database, prefer [sqlExec](sqlExec.md), which has them.

```js
xtk.builder.ExecSql(dataSource, sql)
```

| Parameter | Type | Description |
|---|---|---|
| `dataSource` | string | Data source |
| `sql` | string | SQL instruction |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### ExecSqlScript
Runs an SQL script, which can change data or structure. In Adobe's code, an empty `dataSource` is the main database and `nms:extAccount:<name>` is an external account.

```js
xtk.builder.ExecSqlScript(dataSource, sql)
```

| Parameter | Type | Description |
|---|---|---|
| `dataSource` | string | Data source |
| `sql` | string | SQL script |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

### EvaluateJavaScript
Runs JavaScript code on the server and returns the context document.

```js
xtk.builder.EvaluateJavaScript(name, script, context)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Script name. |
| `script` | string | Script code to execute. |
| `context` | XML document (also returned) | Execution context of the test. |

**Returns:** `context` (XML document): Execution context of the test.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, schema

### EvaluateJavaScriptTemplate
Evaluates a JavaScript template (JST). It returns the context and the generated text. A template can run code.

```js
xtk.builder.EvaluateJavaScriptTemplate(name, template, context)
```

| Parameter | Type | Description |
|---|---|---|
| `name` | string | Script name. |
| `template` | string | Document to evaluate. |
| `context` | XML document (also returned) | Context when evaluating the document. |

**Returns:** an array with `context` (XML document): Context when evaluating the document, `result` (string): Document resulting from the evaluation.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** official documentation, schema

## Full FDA (XXL)

These methods are for instances with a cloud database (Full FDA). The official 2017 reference does not list them.

### CreateXxlSchemas
> **Warning: can change the database structure** of the cloud database. A comment in Adobe's code says `install` is true by default.

Generates the XXL schemas for the listed source schemas. Adobe's code passes `<params dataSource="nms:extAccount:..." install="true" policy="xs"><srcSchema name="nms:extAccount"/></params>`.

```js
xtk.builder.CreateXxlSchemas(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML element | Not described by Adobe. |

**Returns:** `collection` (XML document): Collection of generated srcSchema.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

### CopyXxlData
> **Warning:** writes data to the cloud database.

Copies the data of a schema from the marketing database to the Full FDA database now. The input names the data source and holds `srcSchema` elements.

```js
xtk.builder.CopyXxlData(params)
```

| Parameter | Type | Description |
|---|---|---|
| `params` | XML element | Not described by Adobe. |

**Returns:** `result` (XML document): Copy result report.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

### UpdateXxlDeliveryMappings
> **Trap:** it changes delivery mappings (target mappings) of the instance.

Points the delivery mappings to the storage tables of the cloud database. Adobe's code calls it right after `CreateXxlSchemas`.

```js
xtk.builder.UpdateXxlDeliveryMappings()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

## Examples

Check for a table before you read it (workflow):

```js
if (xtk.builder.CheckTableExists("default", "CusImportLog"))
  logInfo("The table exists");
```

Generate a schema again after you save its source schema:

```js
xtk.builder.BuildSchemaFromId("cus:order");
```

List the tables that do not match their schemas, without changing anything:

```js
var params = xtk.builder.GetDbParams();
params[0].setName("dbcnx");
params[1].setName("createdbParameters");

var request = <sqlSchema xtkschema="xtk:sqlSchema"/>;
request.appendChild(params[0]);
request.appendChild(params[1]);

var diff = xtk.builder.BuildUpdateSchemaDiff(request, true);
for each (var table in diff.table) {
  if (table.@diffStatus != "unchanged")
    logInfo(table.@name + ": " + table.@diffStatus);
}
```

## See also

[sqlExec](sqlExec.md), [Schema entities](schema-entities.md), [xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md)

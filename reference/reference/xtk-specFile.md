---
id: xtk-specFile
title: "xtk:specFile methods"
kind: soap
build: "7 (9421)"
summary: "Builds export packages from a package definition or a selection of records."
apis: [xtk:specFile#Generate, xtk:specFile#GenerateDoc, xtk:specFile#genDefinitions, xtk:specFile#addInPackage, xtk:specFile#exportSelection]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/specFile.xml
  - datakit/xtk/eng/js/package.js:65
  - datakit/xtk/eng/js/package.js:890
  - datakit/nms/eng/js/messageCenter.js:1157
  - datakit/xtk/eng/form/addInPackage.xml:19
---

# xtk:specFile methods

Builds export packages from a package definition or a selection of records.

A package definition (`xtk:specFile`) lists what goes into a package: schemas and the records to take.

## Generate

### GenerateDoc

```js
specFile.GenerateDoc()
```

**Returns:** `package` (XML document): Output XML document.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns the package as XML, without writing a file. The definition can be built in memory and need not be saved.

### Generate

```js
specFile.Generate()
```

**Returns:** nothing.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

Generates the package and stores it on the server. The official reference says you can download it with `/nl/jsp/downloadFile.jsp?md5=package_<ns>_<name>&ext=xml`.

## Selections and definitions

These three methods are hidden. They serve the export wizard: test before you rely on them.

### exportSelection

```js
xtk.specFile.exportSelection(schema, where)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Schema of the entities to add |
| `where` | XML element | Selection condition of the entities to add |

**Returns:** `package` (XML document): Output XML document.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `xtk:package.js`  
**Evidence:** **undocumented**, schema

Returns a package with the records of one schema that match `where`.

### addInPackage

```js
xtk.specFile.addInPackage(package, schema, where)
```

| Parameter | Type | Description |
|---|---|---|
| `package` | string | Package identification (ns:name) |
| `schema` | string | Schema of the entities to add |
| `where` | XML element | Selection condition of the entities to add |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `xtk:package.js`  
**Evidence:** **undocumented**, schema

Adds the matching records to a saved package definition and saves it. It throws an error for a schema that cannot be packaged.

### genDefinitions

```js
xtk.specFile.genDefinitions(type)
```

| Parameter | Type | Description |
|---|---|---|
| `type` | number | Content type (platform=1, admin=2). |

**Returns:** `definitions` (XML element): Definition collection.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `xtk:package.js`  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Returns the definitions of a platform package (1) or an administration package (2). For other types it logs a warning and returns an empty list.

## Examples

Export one workflow as package XML:

```js
var spec = xtk.specFile.create(new XML(
  '<specFile xtkschema="xtk:specFile">' +
  '<definition schema="xtk:workflow"><where>' +
  '<condition expr="@internalName = \'cusImport\'"/>' +
  '</where></definition></specFile>'));
var pkg = spec.GenerateDoc();
logInfo(pkg.toXMLString());
```

## See also

[xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md), [Schema entities](schema-entities.md)

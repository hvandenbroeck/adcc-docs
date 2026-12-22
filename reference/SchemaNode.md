---
id: SchemaNode
title: "SchemaNode object"
kind: class
build: "7 (9421)"
summary: "One element, attribute or link in the tree of a data schema."
apis: [SchemaNode.findNode, SchemaNode.children, SchemaNode.childrenCount, SchemaNode.target, SchemaNode.folderLink, SchemaNode.folderModel, SchemaNode.computeString, SchemaNode.dataPolicy, SchemaNode.defaultValue, SchemaNode.description, SchemaNode.editType, SchemaNode.enumeration, SchemaNode.enumerationImage, SchemaNode.help, SchemaNode.reverseLink, SchemaNode.joinParts, SchemaNode.keys, SchemaNode.label, SchemaNode.image, SchemaNode.name, SchemaNode.nodePath, SchemaNode.parent, SchemaNode.type, SchemaNode.userEnumeration, SchemaNode.schema, SchemaNode.dataSource, SchemaNode.SQLTable, SchemaNode.SQLName, SchemaNode.size, SchemaNode.tableDefinition, SchemaNode.integrity, SchemaNode.calculateExpr, SchemaNode.ownedByExpr, SchemaNode.PKSequence, SchemaNode.packageStatus, SchemaNode.packagePlatform, SchemaNode.packageAdmin, SchemaNode.hasEnumeration, SchemaNode.hasSQLTable, SchemaNode.hasUserEnumeration, SchemaNode.isAdvanced, SchemaNode.isAttribute, SchemaNode.isAnyType, SchemaNode.isAutoIncrement, SchemaNode.isAutoPK, SchemaNode.isBlob, SchemaNode.isCalculated, SchemaNode.isCDATA, SchemaNode.isCollection, SchemaNode.isDefaultOnDuplicate, SchemaNode.isElementOnly, SchemaNode.isFeature, SchemaNode.isLink, SchemaNode.isMappedAsXML, SchemaNode.isMemo, SchemaNode.isMemoData, SchemaNode.isNotNull, SchemaNode.isRequired, SchemaNode.isRoot, SchemaNode.isSQL, SchemaNode.isTableDefinition, SchemaNode.isTemporaryTable, SchemaNode.isUnbound, SchemaNode.isUser, SchemaNode.isExternalJoin]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/schema.js:140
  - datakit/xtk/eng/js/package.js:39
  - datakit/nms/eng/js/gdpr.js:931
  - nlserver JSNodeDefGetProperty
  - nlserver JS_PrivateNodeType_findNode
---

# SchemaNode object

One element, attribute or link in the tree of a data schema.

Start from `application.getSchema(name).root` and walk down. See [Schema](Schema.md). All properties are read-only.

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

## Finding and walking nodes

### findNode

```js
schemaNode.findNode(xpath[, strict][, mustExist])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `xpath` | string | yes |  | Path from this node, such as `@email` or `location/@city`. |
| `strict` | boolean | no | `true` | `false` lets the last name match an attribute or an element when it does not exist as written. |
| `mustExist` | boolean | no | `true` | With `true`, a missing node throws an exception. With `false`, you get `null`. |

**Returns:** SchemaNode or null. The node at that path.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

> **Trap:** `mustExist` is `true` by default. To test whether a field exists, pass both optional arguments: `findNode(path, true, false)`.

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `name` | string | read-only | official, used by Adobe | Name. Attribute names start with `@`. |
| `nodePath` | string | read-only | official, used by Adobe | Absolute path inside the schema. It starts with `/`. |
| `parent` | SchemaNode or null | read-only | official, used by Adobe | Parent node. |
| `children` | object | read-only | official, used by Adobe | Child nodes, one property per child, keyed by name (`children["@email"]`). |
| `childrenCount` | number | read-only | official, used by Adobe | Number of child nodes. |
| `schema` | Schema | read-only | official, used by Adobe | Schema that owns the node. |
| `tableDefinition` | SchemaNode or null | read-only | official, used by Adobe | Node of the table that holds this node. |

## Labels

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `label` | string | read-only | official, used by Adobe | Label shown to users. |
| `description` | string | read-only | official, used by Adobe | Description. |
| `help` | string | read-only | official, used by Adobe | Help text. |
| `image` | string | read-only | official | Image name. |

## Type and enumerations

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `type` | string | read-only | official, used by Adobe | Value type, such as `string`, `long` or `link`. Can be empty on elements without a value. |
| `size` | number | read-only | official, used by Adobe | Maximum length. Meaningful for strings. |
| `defaultValue` | string | read-only | official, used by Adobe | Default value as written in the schema. |
| `editType` | string | read-only | official, used by Adobe | Editing type. |
| `dataPolicy` | string | read-only | official, used by Adobe | Data policy of the field. |
| `hasEnumeration` | boolean | read-only | official, used by Adobe | `true` if the field uses an enumeration. |
| `enumeration` | Enumeration or null | read-only | official, used by Adobe | That [enumeration](Enumeration.md). |
| `enumerationImage` | string | read-only | official | Image name of the enumeration. |
| `hasUserEnumeration` | boolean | read-only | official | `true` if the field uses a user enumeration. |
| `userEnumeration` | string | read-only | official | Name of the user enumeration. |

## Kind of node

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `isRoot` | boolean | read-only | official | `true` for the main element. |
| `isAttribute` | boolean | read-only | official, used by Adobe | `true` for an attribute. |
| `isElementOnly` | boolean | read-only | official, used by Adobe | `true` for an element that only groups other nodes. |
| `isLink` | boolean | read-only | official, used by Adobe | `true` for a link. |
| `isUnbound` | boolean | read-only | official, used by Adobe | `true` if the node can repeat without limit. |
| `isCollection` | boolean | read-only | official, used by Adobe | In this build it reads the same flag as `isUnbound`. |
| `isCalculated` | boolean | read-only | official, used by Adobe | `true` if the value is calculated. |
| `calculateExpr` | string | read-only | **undocumented**, used by Adobe | Expression of a calculated field, or empty. |
| `isAnyType` | boolean | read-only | official | The official text calls it an "ordinary" node. Meaning not confirmed. |
| `isAdvanced` | boolean | read-only | official, used by Adobe | `true` if the node is flagged as advanced. |
| `isFeature` | boolean | read-only | official | `true` if the node is a feature. |
| `isUser` | boolean | read-only | official | `true` for a user type node, according to the official docs. |

## Database mapping

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `isSQL` | boolean | read-only | official, used by Adobe | `true` if the node is stored in the database. |
| `SQLName` | string | read-only | official, used by Adobe | Column name. Empty if the node has no SQL column. |
| `hasSQLTable` | boolean | read-only | official | `true` if the node has a table name. |
| `SQLTable` | string | read-only | official, used by Adobe | Table name. Empty if there is none. |
| `isTableDefinition` | boolean | read-only | **undocumented** | `true` if the node defines a table. |
| `isTemporaryTable` | boolean | read-only | official | `true` for a temporary table, which database creation skips. |
| `isMappedAsXML` | boolean | read-only | official, used by Adobe | `true` if the value is stored as XML and not in its own column. |
| `isMemo` | boolean | read-only | official, used by Adobe | `true` for a memo field. |
| `isMemoData` | boolean | read-only | official | `true` for a memo field named `data`. |
| `isCDATA` | boolean | read-only | official, used by Adobe | `true` if the value is written as CDATA in XML. |
| `isBlob` | boolean | read-only | official | `true` for a BLOB. |
| `isNotNull` | boolean | read-only | official | `true` if the node has the not-null flag. |
| `isRequired` | boolean | read-only | official, used by Adobe | `true` if a value is mandatory. |
| `isAutoIncrement` | boolean | read-only | official | `true` if the value is incremented automatically. |
| `isDefaultOnDuplicate` | boolean | read-only | official | `true` if the default value is applied again when a record is duplicated. |

## Links

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `target` | SchemaNode or null | read-only | official, used by Adobe | Main element of the linked schema. `null` if the node is not a link. |
| `reverseLink` | SchemaNode or null | read-only | official, used by Adobe | The opposite link in the target schema. `null` if the node is not a link. |
| `joinParts` | array | read-only | official, used by Adobe | Join conditions of a link. Each has `source` and `destination` nodes. Adobe's code allows for either to be `null`. Only set for links. |
| `integrity` | number | read-only | official, used by Adobe | Integrity type of a link. Compare with the `Schema.INTEGRITY_...` constants. |
| `isExternalJoin` | boolean | read-only | official, used by Adobe | `true` for a link with an external join. |

Test `isLink` before you use `target`, `reverseLink` or `joinParts`.

## Keys

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `keys` | array of SchemaKey | read-only | official, used by Adobe | [Keys](SchemaKey.md) of the node. An empty array if it cannot have keys. |
| `isAutoPK` | boolean | read-only | official, used by Adobe | `true` if the key is generated automatically. Adobe's code reads it on the main element and then uses `@id`. |
| `PKSequence` | string | read-only | official, used by Adobe | Name of the database sequence for the primary key. |

## Schema-level settings

These are meant for the main element (`schema.root`).

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `dataSource` | string | read-only | **undocumented**, used by Adobe | External data source, such as `nms:extAccount:ffda`. Empty for the local database. |
| `computeString` | string | read-only | official, used by Adobe | Expression that builds the display name of a record. Can be empty. |
| `folderLink` | SchemaNode or null | read-only | **undocumented**, used by Adobe | Link to the folder. Main element only. |
| `folderModel` | string | read-only | official, used by Adobe | Folder types, possibly several separated by commas. Main element only, `null` elsewhere. |
| `ownedByExpr` | string | read-only | **undocumented**, used by Adobe | Expression matching records owned by another object, or empty. |
| `packageStatus` | number | read-only | official, used by Adobe | Package export status. Compare with `Schema.PACKAGE_STATUS_...` constants. |
| `packagePlatform` | string | read-only | **undocumented**, used by Adobe | Filter for records of a platform package, or empty. |
| `packageAdmin` | string | read-only | **undocumented**, used by Adobe | Filter for records of an admin package, or empty. |

## Examples

Test for a field:

```js
var root = application.getSchema("nms:recipient").root;
var node = root.findNode("location/@city", true, false);
if (node && node.isSQL)
  logInfo(node.label + " is stored in column " + node.SQLName);
```

Show the join of each link:

```js
var root = application.getSchema("nms:recipient").root;
for each (var child in root.children) {
  if (!child.isLink)
    continue;
  logInfo(child.name + " -> " + child.target.schema.id);
  for each (var part in child.joinParts) {
    if (part.source && part.destination)
      logInfo("  " + part.source.nodePath + " = " + part.destination.nodePath);
  }
}
```

## See also

[Schema](Schema.md), [SchemaKey](SchemaKey.md), [Enumeration](Enumeration.md)

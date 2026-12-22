---
id: nms-recipient
title: "nms:recipient methods"
kind: soap
build: "7 (9421)"
summary: "Adds recipients to lists or removes them, and empties lists or recipient folders."
apis: [nms:recipient#RegisterGroup, nms:recipient#RegisterGroup2, nms:recipient#ClearFolder, nms:recipient#ClearGroup]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/recipient.xml
  - datakit/nms/eng/form/recipient.xml:267
  - datakit/nms/eng/form/group.xml:149
  - datakit/nms/eng/form/recipientGroup.xml:47
  - datakit/nms/eng/form/clearRcpFolder.xml:15
  - datakit/nms/eng/form/clearGroup.xml:15
---

# nms:recipient methods

Adds recipients to lists or removes them, and empties lists or recipient folders.

The client console uses these methods for its list actions. Most take a selection as XML: an element that holds keys and a `where` filter.

## Lists

### RegisterGroup

```js
nms.recipient.RegisterGroup(groupList, recipientList, register)
```

| Parameter | Type | Description |
|---|---|---|
| `groupList` | XML element | Lists |
| `recipientList` | XML element | Recipient list |
| `register` | boolean | `true` adds, `false` removes. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Adds the selected recipients to the selected lists, or removes them.

> **Trap:** lists come first, then recipients. [`nms:subscription#RecipientSubscribe`](nms-subscription.md) uses the opposite order.

### RegisterGroup2

```js
nms.recipient.RegisterGroup2(groupList, recipientList, clearGroup)
```

| Parameter | Type | Description |
|---|---|---|
| `groupList` | XML element | Lists |
| `recipientList` | XML element | Recipient list |
| `clearGroup` | XML element | Whether to recreate the list. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Adds recipients to a list. With `clearGroup`, the list is rebuilt in an optimized mode and its previous content is lost. The console passes the value of a check box.

## Removing data

### ClearGroup

```js
nms.recipient.ClearGroup(groupId)
```

| Parameter | Type | Description |
|---|---|---|
| `groupId` | XML element | List ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Removes all recipients from a list. The recipients themselves stay in the database.

### ClearFolder

```js
nms.recipient.ClearFolder(folderId)
```

| Parameter | Type | Description |
|---|---|---|
| `folderId` | XML element | Folder ID |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

> **Trap:** this **deletes all recipients** in the folder, not only their place in it. There is no undo.

For both methods the console passes the chosen list or folder element. The exact XML is not confirmed.

## Examples

Add one recipient to one list. The selection format follows the official example:

```js
var lists = new XML('<entityList><key value="1201"/>' +
  '<where><condition expr="@id = 1201"/></where></entityList>');
var recipients = new XML('<choiceList><key value="12345"/>' +
  '<where><condition expr="@id = 12345"/></where></choiceList>');
nms.recipient.RegisterGroup(lists, recipients, true);
```

## See also

[nms:subscription methods](nms-subscription.md)

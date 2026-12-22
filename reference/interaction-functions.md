---
id: interaction-functions
title: "Interaction engine functions"
kind: function
build: "7 (9421)"
summary: "Internal functions of the offer engine that propose offers and queue proposition records."
apis: [interactionProposeOffers, interactionInsertProp, interactionUpdateProp, interactionInsertVisitor, interactionLogError]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - datakit/nms/eng/js/interaction.js:5502
  - datakit/nms/eng/js/interaction.js:6030
  - datakit/xtk/eng/xsl/form/web-core.xsl:3849
  - nlserver JS_JSTDocument_interactionProposeOffers
---

# Interaction engine functions

Internal functions of the offer engine that propose offers and queue proposition records.

The offer engine generates scripts that call these functions. They are undocumented, so test before you rely on them. They need the Interaction module. To request offers from your own code, prefer the documented Interaction APIs.

Apart from `interactionProposeOffers`, the functions put a record into shared memory, and a server process writes it to the database later. Adobe's generated code uses them only when in-memory writing is on. Do not call them yourself: a wrong value creates wrong proposition data.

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

## Request offers

### interactionProposeOffers

```js
interactionProposeOffers(spaceKey, targetId, count, interaction[, isPreview][, offerId][, categoryIds][, themes][, nlid][, uuid][, htmlEmbedded][, option12])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `spaceKey` | string | yes |  | Offer space, or `"ENVIRONMENT|SPACE"`. |
| `targetId` | string | yes |  | Identifier of the target. It may be empty. |
| `count` | number | yes |  | Number of propositions wanted. |
| `interaction` | XML or DOMDocument | yes |  | XML with the context of the call. |
| `isPreview` | boolean | no | `false` | `true` for a preview. |
| `offerId` | number | no | `0` | Offer to force, or `0`. |
| `categoryIds` | string | no |  | Categories to search, as a string. |
| `themes` | string | no |  | Themes, as a string. |
| `nlid` | string | no |  | Value of the `nlid` cookie. |
| `uuid` | string | no |  | Value of the `uuid230` cookie. |
| `htmlEmbedded` | boolean | no | `false` | Flag related to HTML embedding. |
| `option12` | string | no |  | Meaning not confirmed. |

**Returns:** via InteractionProposeOffers. An array. In Adobe's code, element 1 holds the `proposition` elements.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Check the length of the result and its `error` elements before you use it.

## Queue records

### interactionInsertProp

```js
interactionInsertProp(value1, value2, value3, value4, value5, value6, value7, value8, value9, value10, value11, value12, value13, value14, value15, value16, value17, value18, value19, value20, value21, value22, value23, value24)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value1` | number | yes |  | Number. Meaning not confirmed. |
| `value2` | number | yes |  | Number. Meaning not confirmed. |
| `value3` | number | yes |  | Number. Meaning not confirmed. |
| `value4` | number | yes |  | Number. Meaning not confirmed. |
| `value5` | number | yes |  | Number. Meaning not confirmed. |
| `value6` | number | yes |  | Number. Meaning not confirmed. |
| `value7` | number | yes |  | Number. Meaning not confirmed. |
| `value8` | number | yes |  | Number. Meaning not confirmed. |
| `value9` | string | yes |  | String. Meaning not confirmed. |
| `value10` | string | yes |  | Comma-separated list of numbers. |
| `value11` | string | yes |  | Comma-separated list of numbers. |
| `value12` | string | yes |  | String. Meaning not confirmed. |
| `value13` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value14` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value15` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value16` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value17` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value18` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value19` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value20` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value21` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value22` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value23` | number | yes |  | Number. Values above 32767 are cut to 32767. |
| `value24` | number | yes |  | Number. Values above 32767 are cut to 32767. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Queues a new offer proposition. The meaning of its 24 arguments was not established, and no call was found in the shipped scripts.

### interactionUpdateProp

```js
interactionUpdateProp(propositionId, offerSpaceId, status, callData)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `propositionId` | number | yes |  | Proposition to update. |
| `offerSpaceId` | number | yes |  | Offer space. |
| `status` | number | yes |  | New status value. |
| `callData` | string | yes |  | Extra data of the call, or `""`. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

### interactionInsertVisitor

```js
interactionInsertVisitor(folderId, id, uuid)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `folderId` | number | yes |  | Folder of the visitor. |
| `id` | number | yes |  | Key of the new visitor record. |
| `uuid` | string | yes |  | Visitor UUID. Only the first 63 characters are kept. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

The meanings of the arguments are inferred from the code that generates the call.

### interactionLogError

```js
interactionLogError(offerSpaceId, value, message)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `offerSpaceId` | number | yes |  | Offer space of the error. |
| `value` | number | yes |  | Number. Adobe's code passes `0`; its meaning is not known. |
| `message` | string | yes |  | Error text. Long text is cut. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

## See also

[Application](Application.md)

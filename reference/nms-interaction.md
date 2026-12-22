---
id: nms-interaction
title: "nms:interaction methods"
kind: soap
build: "7 (9421)"
summary: "Hidden methods of the offer engine (nms:interaction) that generate propositions and compile scripts."
apis: [nms:interaction#GenerateTempPropositions, nms:interaction#GenerateTempPropositionsEx, nms:interaction#OptimizePropositions, nms:interaction#ForceOffers, nms:interaction#GetFilteringConditions, nms:interaction#CompileRealTimeScript]
tested_live: false
sources:
  - datakit/nms/eng/srcSchema/interaction.xml
  - datakit/nms/eng/js/interaction.js:6668
---

# nms:interaction methods

Hidden methods of the offer engine (nms:interaction) that generate propositions and compile scripts.

These are the internal calls of the Interaction offer engine. Adobe hides all of them, and no shipped call was found. Test before you rely on them. To ask for offers on a space, see [ProposeOffers](nms-offerSpace.md).

## Generate propositions

These methods write propositions to work tables and return nothing. In Adobe's code, they run the SQL under the `interaction` login, whoever calls them.

### GenerateTempPropositions

```js
nms.interaction.GenerateTempPropositions(schema, targetXPath, categoryId, maxPropositionCount, logSQL, SQLPrefix, reuseTable, spaceId, additionalFilter, contactDate, keepOnlyBestPropositions, sThemes)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Filtering table schema |
| `targetXPath` | string | Path of the target from the filtering schema |
| `categoryId` | number | Offer category or environment ID. `0` means no category limit. |
| `maxPropositionCount` | number | Maximum number of propositions per target |
| `logSQL` | boolean | Saves the SQL queries in the log |
| `SQLPrefix` | string | Prefix to use for work tables |
| `reuseTable` | boolean | Reuses a preexisting table for the propositions |
| `spaceId` | number | Space ID |
| `additionalFilter` | XML element | Additional filter on the filtering schema |
| `contactDate` | Date | Contact date |
| `keepOnlyBestPropositions` | boolean | Sort propositions by weight |
| `sThemes` | string | Limit the offers to the selected themes |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:interaction.js`  
**Evidence:** **undocumented**, schema

Picks the best offers of a category for each target.

### GenerateTempPropositionsEx

```js
nms.interaction.GenerateTempPropositionsEx(schema, targetXPath, categoryId, maxPropositionCount, logSQL, SQLPrefix, reuseTable, spaceId, additionalFilter, contactDate, keepOnlyBestPropositions, sThemes, disableRanking)
```

| Parameter | Type | Description |
|---|---|---|
| `schema` | string | Filtering table schema |
| `targetXPath` | string | Path of the target from the filtering schema |
| `categoryId` | number | Offer category or environment ID. `0` means no category limit. |
| `maxPropositionCount` | number | Maximum number of propositions per target |
| `logSQL` | boolean | Saves the SQL queries in the log |
| `SQLPrefix` | string | Prefix to use for work tables |
| `reuseTable` | boolean | Reuses a preexisting table for the propositions |
| `spaceId` | number | Space ID |
| `additionalFilter` | XML element | Additional filter on the filtering schema |
| `contactDate` | Date | Contact date |
| `keepOnlyBestPropositions` | boolean | Sort propositions by weight |
| `sThemes` | string | Limit the offers to the selected themes |
| `disableRanking` | boolean | Has no effect according to a comment in Adobe's code. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:interaction.js`  
**Evidence:** **undocumented**, schema

The same, with one more argument.

### OptimizePropositions

```js
nms.interaction.OptimizePropositions(offerSelection, schema, targetXPath, maxPropositionCount, logSQL, SQLPrefix, reuseTable, spaceId, additionalFilter, contactDate, keepOnlyBestPropositions)
```

| Parameter | Type | Description |
|---|---|---|
| `offerSelection` | string | List of offers |
| `schema` | string | Filtering table schema |
| `targetXPath` | string | Path of the target from the filtering schema |
| `maxPropositionCount` | number | Maximum number of propositions per target |
| `logSQL` | boolean | Saves the SQL queries in the log |
| `SQLPrefix` | string | Prefix to use for work tables |
| `reuseTable` | boolean | Reuses a preexisting table for the propositions |
| `spaceId` | number | Space ID |
| `additionalFilter` | XML element | Additional filter on the filtering schema |
| `contactDate` | Date | Contact date |
| `keepOnlyBestPropositions` | boolean | Sort propositions by weight |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:interaction.js`  
**Evidence:** **undocumented**, schema

Picks the best offers for each target among a list of offers that you give.

### ForceOffers

```js
nms.interaction.ForceOffers(offers, schema, targetXPath, logSQL, SQLPrefix, reuseTable, spaceId, additionalFilter, contactDate)
```

| Parameter | Type | Description |
|---|---|---|
| `offers` | string | Offer IDs |
| `schema` | string | Filtering table schema |
| `targetXPath` | string | Path of the target from the filtering schema |
| `logSQL` | boolean | Saves the SQL queries in the log |
| `SQLPrefix` | string | Prefix to use for work tables |
| `reuseTable` | boolean | Reuses a preexisting table for the propositions |
| `spaceId` | number | Space ID |
| `additionalFilter` | XML element | Additional filter on the filtering schema |
| `contactDate` | Date | Contact date |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:interaction.js`  
**Evidence:** **undocumented**, schema

Creates propositions for exactly the offers you give. In Adobe's code it bypasses offer contexts and does not include subcategories.

## Inspect and compile

### GetFilteringConditions

```js
nms.interaction.GetFilteringConditions(offers, categoryId, contactDate, channel)
```

| Parameter | Type | Description |
|---|---|---|
| `offers` | string | Offer IDs separated by commas. |
| `categoryId` | string | Category ID |
| `contactDate` | Date | Contact date |
| `channel` | number | Channel |

**Returns:** an array with `filter` (XML element): Filter conditions, `offerStatus` (XML element): Eligibility statuses.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:interaction.js`  
**Evidence:** **undocumented**, schema

Returns an array: the filtering conditions, then one `offer` element per ID with its `eligible` flag.

### CompileRealTimeScript

```js
nms.interaction.CompileRealTimeScript(spaceId, preview, offer, login)
```

| Parameter | Type | Description |
|---|---|---|
| `spaceId` | string | Space ID |
| `preview` | boolean | Generates a preview script |
| `offer` | number | Offer forced for preview |
| `login` | string | Current login requesting the preview |

**Returns:** `script` (string): JavaScript generated.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Implemented in:** `nms:interaction.js`  
**Evidence:** **undocumented**, schema

Compiles the script that the real-time engine runs for a space.

> **Trap:** when `preview` is `false`, Adobe's code also marks the offer representations as published.

## See also

[nms:offerSpace](nms-offerSpace.md), [nms:offer](nms-offer.md)

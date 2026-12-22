---
id: nms-offerSpace
title: "nms:offerSpace methods"
kind: soap
build: "7 (9421)"
summary: "Asks for offer propositions and deploys or publishes offer spaces (nms:offerSpace)."
apis: [nms:offerSpace#ProposeOffers, nms:offerSpace#Deploy, nms:offerSpace#Publish, nms:offerSpace#GetUrls, nms:offerSpace#GetGeneratedCode]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/srcSchema/offerSpace.xml
  - datakit/nms/eng/package/core.xml:6358
  - datakit/nms/eng/js/interaction.js:8305
---

# nms:offerSpace methods

Asks for offer propositions and deploys or publishes offer spaces (nms:offerSpace).

An offer space (`nms:offerSpace`) is a place where offers are shown, such as a web banner or a part of an email.

## Get propositions

### ProposeOffers

```js
nms.offerSpace.ProposeOffers(strSpaceKey, strTarget, lWantedPropositionCount, docContext, bPreview, lOfferId, strCategories, strThemes, strNlid, strUuid230, bHtmlRendering, strIp)
```

| Parameter | Type | Description |
|---|---|---|
| `strSpaceKey` | string | Internal key of the space. |
| `strTarget` | string | Primary key of the target. Join the values of a composite key with a vertical bar. |
| `lWantedPropositionCount` | number | Count number of wanted propositions |
| `docContext` | XML element | Context data element. |
| `bPreview` | boolean | Is it a preview ? |
| `lOfferId` | number | ID of one offer to force, for example in a preview. |
| `strCategories` | string | Categories to limit the choice. Empty string for none. |
| `strThemes` | string | Themes to limit the choice. Empty string for none. |
| `strNlid` | string | Nlid |
| `strUuid230` | string | UUID |
| `bHtmlRendering` | boolean | HTML Rendering |
| `strIp` | string | IP |

**Returns:** `result` (XML element): Number and collections of proposed offers.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Asks the offer engine for propositions for one target. The result has `propositionsNb` and a `propositions` element with one `proposition` per offer, with `offer-id`.

## Deploy and publish

### Deploy

```js
nms.offerSpace.Deploy(offerSpaceFilter, offerEnv)
```

| Parameter | Type | Description |
|---|---|---|
| `offerSpaceFilter` | XML element | A `<where>` element that selects the spaces to copy. |
| `offerEnv` | number | Identifier of the destination environment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:interaction.js`  
**Evidence:** official documentation, schema

Copies spaces to another environment. It throws if the targeting dimensions differ.

### Publish

```js
nms.offerSpace.Publish(offerSpaceId)
```

| Parameter | Type | Description |
|---|---|---|
| `offerSpaceId` | number | Identifier |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Publishes one space. Adobe's code calls it after a deployment.

## Integration details

### GetUrls

```js
nms.offerSpace.GetUrls(offerSpaceId)
```

| Parameter | Type | Description |
|---|---|---|
| `offerSpaceId` | number | Identifier |

**Returns:** `urls` (string): Urls.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the URLs that give access to the space.

### GetGeneratedCode

```js
offerSpace.GetGeneratedCode()
```

**Returns:** `generatedCode` (string): Generated Javascript code.  
**Call on:** a record of this schema (not static)  
**Evidence:** official documentation, schema

Returns the JavaScript generated for the space. Call it on a space object.

## Examples

Preview three propositions for one recipient:

```js
var result = nms.offerSpace.ProposeOffers("cusWebBanner", "1234", 3, <context/>,
  true, 0, "", "", "", "", true, "");
logInfo("Found: " + result.@propositionsNb);
for each (var proposition in result.propositions.proposition)
  logInfo("Offer " + proposition["@offer-id"]);
```

Read the access URLs of a space:

```js
logInfo(nms.offerSpace.GetUrls(5678));
```

## See also

[nms:offer](nms-offer.md), [nms:interaction](nms-interaction.md)

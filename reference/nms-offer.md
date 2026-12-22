---
id: nms-offer
title: "nms:offer methods"
kind: soap
build: "7 (9421)"
summary: "Approval, deployment and preparation methods for marketing offers (nms:offer)."
apis: [nms:offer#StartValidation, nms:offer#Validation, nms:offer#Cancel, nms:offer#CheckValidationAccess, nms:offer#Deploy, nms:offer#DeployPublish, nms:offer#Complete, nms:offer#GetCompatibleOfferViews]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/srcSchema/offer.xml
  - datakit/nms/eng/js/offer.js:250
  - datakit/nms/eng/js/interaction.js:8983
  - datakit/nms/eng/package/core.xml:7246
---

# nms:offer methods

Approval, deployment and preparation methods for marketing offers (nms:offer).

`nms:offer` stores marketing offers. An offer needs two approvals: eligibility (who gets it) and content (how it looks).

## Approval

In all calls, the approval `type` is `0` for eligibility and `1` for content. `offerSpaces` is an element with one attribute per offer space: the name is `_` plus the space ID, the value is its status.

### StartValidation

```js
nms.offer.StartValidation(offerId, type, offerSpaces)
```

| Parameter | Type | Description |
|---|---|---|
| `offerId` | string | Offer ID. |
| `type` | number | Approval type (targeting=0, content=1) |
| `offerSpaces` | XML element | Offer spaces to approve |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:offer.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Submits the offer for approval. It works on offers in edition, approved or refused. In another status it does nothing, without an error. It throws if you have no access.

### Validation

```js
nms.offer.Validation(offerId, type, offerSpaces, refused, comment)
```

| Parameter | Type | Description |
|---|---|---|
| `offerId` | number | Offer ID |
| `type` | number | Approval type (targeting=0, content=1) |
| `offerSpaces` | XML element | Offer spaces to approve |
| `refused` | boolean | Used for eligibility only. |
| `comment` | string | Comment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:offer.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Approves or rejects the offer. It throws if you have no access.

> **Trap:** for content approval, Adobe's code ignores `refused`. The content is refused if any space in `offerSpaces` has the refused status.

When both parts are approved, the offer goes live through the `offerMgt` workflow.

### Cancel

```js
nms.offer.Cancel(offerId, comment, offerSpaces)
```

| Parameter | Type | Description |
|---|---|---|
| `offerId` | string | Offer ID. |
| `comment` | string | Comment |
| `offerSpaces` | XML element | Offer spaces to approve |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:offer.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Cancels eligibility and content, logs your comment, then calls `DeployPublish`.

### CheckValidationAccess

```js
nms.offer.CheckValidationAccess(validation, ownerId)
```

| Parameter | Type | Description |
|---|---|---|
| `validation` | XML element | The approval settings of the offer, or `<empty/>` to test against the owner only. |
| `ownerId` | number | Identifier of the assignee (owner) |

**Returns:** `result` (boolean): Method return value (yes/no).  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Tells whether the current operator can review the offer.

## Deployment

### Deploy

```js
nms.offer.Deploy(offerFilter, offerEnv)
```

| Parameter | Type | Description |
|---|---|---|
| `offerFilter` | XML element | A `<where>` element that selects the offers to copy. |
| `offerEnv` | number | Identifier of the destination environment |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:interaction.js`  
**Evidence:** official documentation, schema

Copies offers to another environment. It throws if the targeting dimensions differ.

### DeployPublish

```js
nms.offer.DeployPublish(offerFilter)
```

| Parameter | Type | Description |
|---|---|---|
| `offerFilter` | XML element | Filtering condition defining the offers to copy |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Implemented in:** `nms:interaction.js`  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Wakes the `schedule` activity of the `offerMgt` workflow, which deploys and publishes.

> **Trap:** the shipped code ignores `offerFilter`. The call does not limit publication to those offers.

## Offer content

### Complete

```js
nms.offer.Complete(offerIn)
```

| Parameter | Type | Description |
|---|---|---|
| `offerIn` | XML element | Inbound offer |

**Returns:** `offerOut` (XML element): Updated offer.  
**Call on:** the schema (static)  
**Implemented in:** `nms:offer.js`  
**Evidence:** official documentation, schema

Checks an offer created from a template and maps its spaces to the environment of its category. It throws for a live environment or a different targeting schema. Use the returned element.

### GetCompatibleOfferViews

```js
nms.offer.GetCompatibleOfferViews(offerId)
```

| Parameter | Type | Description |
|---|---|---|
| `offerId` | number | Offer ID |

**Returns:** `offerViews` (XML element): Compatible representations.  
**Call on:** the schema (static)  
**Evidence:** official documentation, used in Adobe's shipped code, schema

Returns the offer's representations: `offerView` children with `space-id` and `compatible`. A comment in Adobe's code says it also creates missing ones in the design environment.

## Examples

Submit the eligibility of an offer:

```js
nms.offer.StartValidation("1234", 0, <offerSpaces/>);
```

List the spaces that can show an offer:

```js
var views = nms.offer.GetCompatibleOfferViews(1234);
for each (var view in views.offerView) {
  if (view.@compatible.toString() == "true" || view.@compatible.toString() == "1")
    logInfo("Space " + view["@space-id"]);
}
```

## See also

[nms:offerCategory](nms-offerCategory.md), [nms:offerSpace](nms-offerSpace.md)

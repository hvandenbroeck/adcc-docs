---
id: nms-visitor
title: "nms:visitor#updateFacebookProfile"
kind: soap
build: "7 (9421)"
summary: "Records a Facebook access token so that a workflow can create or update the visitor profile."
apis: [nms:visitor#updateFacebookProfile]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/schema/visitor.xml
  - datakit/nms/eng/js/visitor.js:11
---

# nms:visitor#updateFacebookProfile

Records a Facebook access token so that a workflow can create or update the visitor profile.

A visitor (`nms:visitor`) is a social profile. This method belongs to the social marketing package, which is made for Facebook features that may no longer work.

### updateFacebookProfile

```js
nms.visitor.updateFacebookProfile(accessToken)
```

| Parameter | Type | Description |
|---|---|---|
| `accessToken` | string | Facebook access token of the person. |

**Returns:** `result` (number): Returns the ID of the Adobe Campaign entity that matches the Facebook access token. If the code is different from 0, the call was successful.  
**Call on:** the schema (static)  
**Implemented in:** `nms:visitor.js`  
**Evidence:** official documentation, schema

Inserts or updates a record with the token and returns its ID. It returns 0 on any error and does not tell you why. A token is a secret: do not log it.

## See also

[nms:webApp methods](nms-webApp.md)

---
id: signing-functions
title: "Signing functions"
kind: function
build: "7 (9421)"
summary: "Build a signed JSON Web Token, and two internal helpers for signed tracking links."
apis: [createJWT,  .addSignature,  .encodeTrackingParamV3]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - datakit/crm/eng/js/mscrmConnector.js:928
  - nlserver JS_createJWT
  - nlserver Xtk::JwtHelper::CreateJwt
  - nlserver JS_addSignature
  - nlserver JSTDeliveryDocument::VAddSignature
  - nlserver JS_encodeTrackingParamV3
---

# Signing functions

Build a signed JSON Web Token, and two internal helpers for signed tracking links.

None of these functions is documented by Adobe. Test before you rely on them. What follows comes from the v7 server binary and Adobe's code.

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
| Delivery message (MTA, mirror page) | yes |  |
| Import/export script | yes |  |

Availability is inferred from the server binary. See [contexts](../contexts.md).

`addSignature` does something only while a delivery message is personalized. Elsewhere it raises an error.

## JSON Web Token

### createJWT
```js
createJWT(headerJson, claimsJson, key)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `headerJson` | string | yes |  | The header as a JSON string. It must contain `alg`. |
| `claimsJson` | string | yes |  | The claims as a JSON string. |
| `key` | string | yes |  | The signing key, **Base64 encoded**. For RS256 this is the Base64 form of the private key text. For HS256 it is the Base64 form of the secret. |

**Returns:** string. The token: `header.claims.signature`.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

- `alg` must be `RS256` or `HS256`. Anything else raises an error.
- If you give `x5t` (certificate thumbprint), write it in hexadecimal. The function converts it to Base64. According to the binary, an empty `x5t` is added when you give none.
- Header and claims are converted as Latin-1. Keep them to ASCII text.
- The function does not add times. Set `exp` and `nbf` yourself, in seconds since 1970.

Do not write the key into a script or a log. Adobe's code reads it from the external account of the connector.

## Internal helpers

> **Internal, do not use.** These two serve the server's own tracking links.

### addSignature
```js
addSignature(format)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `format` | number | yes |  | A number that selects how the link is handled. The server accepts only 1, 2, 98 and 99. |

**Returns:** nothing. No value.  
**Evidence:** **undocumented**, server binary

Signs the tracking link in the content being personalized, with the signing settings of the delivery. No use was found in the shipped JavaScript.

### encodeTrackingParamV3
```js
encodeTrackingParamV3(value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | string | yes |  | A parameter value. |

**Returns:** string. The changed text.  
**Evidence:** **undocumented**, server binary

Replaces each `&` with the four characters `\AND`. It does no other encoding. To put a value in a URL, use `escapeUrl`.

## Examples

Create a short-lived token signed with a shared secret. The secret comes from your own secure store, already in Base64:

```js
function buildToken(secretBase64) {
  var now = Math.floor(new Date().getTime() / 1000);
  var header = { alg: "HS256", typ: "JWT" };
  var claims = { iss: "cus-integration", iat: now, nbf: now, exp: now + 300 };
  return createJWT(JSON.stringify(header), JSON.stringify(claims), secretBase64);
}
```

## See also

[Hash and HMAC functions](digest-functions.md), [Encryption functions](encryption-functions.md), [Escaping functions](escaping-functions.md)

---
id: BroadLogNormalizer
title: "BroadLogNormalizer class"
kind: class
build: "7 (9421)"
summary: "Internal class that normalizes SMTP error messages with a set of rules."
apis: [BroadLogNormalizer.dispose, BroadLogNormalizer.loadRegex, BroadLogNormalizer.normalizeSmtpMsg]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - nlserver BroadLogNormalizerMethods
  - nlserver JS_CBroadLogNormalizer_normalizeSmtpMsg
---

# BroadLogNormalizer class

Internal class that normalizes SMTP error messages with a set of rules.

```js
new BroadLogNormalizer()
```

This class is undocumented and no use was found in Adobe's scripts. The constructor is inferred from the class registration in the binary. Test before you rely on it.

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

## Methods

### loadRegex

```js
normalizer.loadRegex(rules)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `rules` | string | yes |  | String with or naming the rules to load. The expected format was not confirmed. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

A failure throws an exception.

### normalizeSmtpMsg

```js
normalizer.normalizeSmtpMsg(message, value2)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | string | yes |  | SMTP message text. |
| `value2` | string | yes |  | Second string. Its meaning was not confirmed. |

**Returns:** string. The normalized message.  
**Evidence:** **undocumented**, server binary

Normalizing probably replaces variable parts, such as addresses, so that similar errors group together. This is not confirmed.

### dispose

```js
normalizer.dispose()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Frees the object.

## See also

[Deliverability](Deliverability.md)

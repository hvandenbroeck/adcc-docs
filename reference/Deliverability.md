---
id: Deliverability
title: "Deliverability class"
kind: class
build: "7 (9421)"
summary: "Internal client that downloads rules from, and sends data to, Adobe's Deliverability Server."
apis: [Deliverability.CreateOptionsIfNeeded, Deliverability.GetNewRegex, Deliverability.GetNewUserAgentRules, Deliverability.GetExclusions, Deliverability.GetBroadLogMsg, Deliverability.SendBroadLogMsg, Deliverability.GetInMailRules, Deliverability.GetDomainRules, Deliverability.GetMxRules]
documented: false
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - datakit/nms/eng/js/deliverabilityClient-v2.js:34
  - nlserver JS_CDeliverabilityClient
---

# Deliverability class

Internal client that downloads rules from, and sends data to, Adobe's Deliverability Server.

```js
new Deliverability()
```

This class is undocumented. Adobe's `deliverabilityUpdate` workflow uses it through `deliverabilityUpdateV2()`. You do not need it in custom code, and calls change platform rules. Test before you rely on it.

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

No method takes arguments or returns a value. A failure throws an exception. Adobe's code wraps each call in `try`/`catch` and only logs a warning, so that one failure does not stop the others.

### CreateOptionsIfNeeded

```js
deliverability.CreateOptionsIfNeeded()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

According to its name, creates missing deliverability options. Adobe's code calls it first.

### GetNewRegex

```js
deliverability.GetNewRegex()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Downloads regular expression rules.

### GetNewUserAgentRules

```js
deliverability.GetNewUserAgentRules()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Downloads user-agent rules.

### GetExclusions

```js
deliverability.GetExclusions()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Downloads exclusions.

### GetBroadLogMsg

```js
deliverability.GetBroadLogMsg()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Downloads delivery log message data.

### SendBroadLogMsg

```js
deliverability.SendBroadLogMsg()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Sends delivery log message data to the server.

### GetInMailRules

```js
deliverability.GetInMailRules()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Downloads inbound mail rules.

### GetDomainRules

```js
deliverability.GetDomainRules()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Downloads domain rules.

### GetMxRules

```js
deliverability.GetMxRules()
```

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Downloads MX rules.

## See also

[BroadLogNormalizer](BroadLogNormalizer.md)

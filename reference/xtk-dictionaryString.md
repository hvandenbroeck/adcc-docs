---
id: xtk-dictionaryString
title: "xtk:dictionaryString methods"
kind: soap
build: "7 (9421)"
summary: "Fills in the missing MD5 values of translation strings."
apis: [xtk:dictionaryString#UpdateMD5TextSince, xtk:dictionaryString#UpdateMD5Text]
tested_live: false
sources:
  - datakit/xtk/eng/schema/dictionaryString.xml
  - datakit/nms/eng/package/core.xml:8828
---

# xtk:dictionaryString methods

Fills in the missing MD5 values of translation strings.

`xtk:dictionaryString` stores the translatable strings of web applications. Each string has an MD5 value of its text. Both methods are **undocumented** and hidden: test before you rely on them.

### UpdateMD5Text

```js
xtk.dictionaryString.UpdateMD5Text()
```

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Evidence:** **undocumented**, used in Adobe's shipped code, schema

Calculates the MD5 value of every string that has none. A package installation script of Adobe calls it after it writes translated strings.

### UpdateMD5TextSince

```js
xtk.dictionaryString.UpdateMD5TextSince(since)
```

| Parameter | Type | Description |
|---|---|---|
| `since` | Date | MD5 update from this date onwards |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Evidence:** **undocumented**, schema

The same, only for strings changed after the date.

## Examples

After a script has written strings:

```js
xtk.dictionaryString.UpdateMD5Text();
```

## See also

[nms:webApp methods](nms-webApp.md)

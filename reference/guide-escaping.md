---
id: guide-escaping
title: "Escaping values"
kind: guide
build: "7 (9421)"
summary: "Which escaping method to use when you put a value into HTML, XML, a URL, client-side JavaScript, SQL or an XTK expression."
tested_live: false
sources:
  - official 2017 article "Data protection: escaping functions"
  - datakit/xtk/eng/js/shared/xml.js:395
  - datakit/xtk/eng/js/shared/js.js:17
  - datakit/xtk/eng/js/shared/xtk.js:305
  - datakit/xtk/eng/js/sql.js:32
  - nlserver EscapeXmlString
  - nlserver UrlEncode
---

# Escaping values

Which escaping method to use when you put a value into HTML, XML, a URL, client-side JavaScript, SQL or an XTK expression.

A value that comes from a visitor, a file or a database must be escaped for the place where you put it. Escape at the last moment, when you build the output. Each target has its own rules, so one method never fits all.

| Where the value goes | Use | Adds quotes |
|---|---|---|
| HTML text or attribute, XML | `escapeXmlStr(value)` | no |
| A parameter in a URL | `escapeUrl(value)` | no |
| A string inside client-side JavaScript | `NL.JS.escape(value)` | no |
| SQL | bound values; otherwise `NL.SQL.escape(value)` | `NL.SQL.escape` does |
| XTK expression | `escapeXtkString(value)` or `NL.XTK.toXTKString(value)` | yes |

`escapeXmlStr` and `escapeUrl` are built in, see [Escaping functions](escaping-functions.md). The others come from Adobe's libraries. The official docs do not promise that the `NL` ones stay the same in later versions.

## HTML and XML

```js
var name = "O'Neil <script>";
var html = '<td title="' + escapeXmlStr(name) + '">' + escapeXmlStr(name) + '</td>';
logInfo(html);
```

In a JSSP, the official docs say that the `<%= value %>` tag escapes for HTML and XML. `NL.XML.escape(value)` does the same job in script code.

Escaping does not make a link safe. Check that an address from outside starts with `https://` before you put it in `href`.

## URLs

Escape each parameter value on its own, never the whole address:

```js
var link = "https://www.example.com/p?email=" + escapeUrl("john+test@example.com");
logInfo(link);
```

If the link then goes into HTML, also escape the whole link with `escapeXmlStr`.

## Client-side JavaScript

`NL.JS.escape` prepares text for the inside of a quoted string in a `<script>` block. Write the quotes yourself.

```js
loadLibrary("xtk:shared/nl.js");
NL.require("/nl/core/shared/js.js");

var name = 'He said "hi"</script>';
logInfo('var name = "' + NL.JS.escape(name) + '";');
```

## SQL

Do not join values into SQL text. Pass them as bound values:

```js
var email = "o'neil@example.com";
var count = sqlGetInt("SELECT COUNT(*) FROM NmsRecipient WHERE sEmail = $(sz)", email);
logInfo("Found: " + count);
```

Only when you cannot bind a value, use `NL.SQL.escape`. It adds the single quotes, doubles each quote and doubles each backslash. Doubling backslashes is not right on every database.

```js
loadLibrary("xtk:shared/nl.js");
NL.require("/nl/core/sql.js");

logInfo("sEmail = " + NL.SQL.escape("o'neil@example.com"));
```

Escaping does not work for table names, column names or keywords. Choose those from a fixed list in your script.

## XTK expressions

Use this for conditions in `queryDef`, also when the query is built from a request parameter.

```js
loadLibrary("xtk:common.js");

var email = "o'neil@example.com";
var condition = "@email = " + escapeXtkString(email);
logInfo(condition);
```

With the `NL` library:

```js
loadLibrary("xtk:shared/nl.js");
NL.require("/nl/core/shared/xtk.js");

var condition = "@lastName = " + NL.XTK.toXTKString("O'Neil", "string")
              + " and @created > " + NL.XTK.toXTKString(new Date(), "datetime");
logInfo(condition);
```

- Pass the type, so that a number or a date is formatted as what you expect.
- For numbers, convert with `parseInt` or `Number` and reject `NaN`.
- For `like` conditions, `NL.XTK.escapeForLikeCond(value)` also escapes `%` and `_`. It does not add quotes.
- `$(...)` has a special meaning in XTK expressions, and `toXTKString` does not escape `$`. `NL.XTK.escape(value, null, true)` does, without adding quotes.

## Where these work

`loadLibrary` exists only in full script contexts such as workflows, JSSPs and web apps, not while messages are personalized during sending. SQL functions are also missing there.

## See also

[Escaping functions](escaping-functions.md), [sqlExec](sqlExec.md), [xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md), [loadLibrary](loadLibrary.md)

---
id: date-functions
title: "Date functions"
kind: function
build: "7 (9421)"
summary: "Format and parse dates with Adobe Campaign format codes, and read the locale of the current operator."
apis: [formatDate,  .parseDate,  .parseTimeStamp,  .getCurrentLocale,  .getOperatorLocale]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties, Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/crm/eng/js/mscrmConnector.js:167
  - datakit/nms/eng/package/interactionControl.xml:474
  - nlserver JS_formatDate
  - nlserver CFormatManager::TimeFormat
  - nlserver CTimeFormat::Compile
  - nlserver DOMParseTimeStamp
---

# Date functions

Format and parse dates with Adobe Campaign format codes, and read the locale of the current operator.

These functions convert between JavaScript `Date` objects and text. See [Working with dates](guide-dates.md) for the common tasks.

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

## Format and parse

### formatDate
```js
formatDate(date, format[, timeZone])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `date` | date | yes |  | A `Date`, or a string in the format that `parseTimeStamp` reads. `null` is an empty date. |
| `format` | string | yes |  | A pattern of format codes (table below), or a named format. |
| `timeZone` | string | no |  | Time zone name, from the `xtk:common:timezone` enumeration. Default: the time zone of the current session or server. |

**Returns:** string. The formatted text. An empty string if the date is empty.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The value is stored in UTC and converted to the time zone before formatting. An unknown time zone name or an unreadable date string raises an error.

### Format codes

A code is `%`, an optional width, and a letter. The width pads numbers with zeros. Other text is copied as it is. A `%` followed by a letter that is not listed prints nothing.

| Code | Meaning | Example pattern |
|---|---|---|
| `%Y` | Year. `%2Y` gives two digits, only for years 1950 to 2049 | `%4Y` |
| `%M` | Month number, 1 to 12 | `%2M` |
| `%B` | Month name | `%Bl` |
| `%D` | Day of the month | `%2D` |
| `%A` | Day name | `%Al` |
| `%J` | Day of the year | `%3J` |
| `%W` | Week of the year | `%2W` |
| `%H` | Hour, 0 to 23 | `%2H` |
| `%I` | Hour, 1 to 12 | `%2I` |
| `%N` | Minutes | `%2N` |
| `%S` | Seconds. `%2.3S` adds three decimals | `%2S` |
| `%P` | AM or PM, in the locale's words | `%P` |

After `A` or `B`, the letter `l` asks for the full name and `i` asks for English (official docs).

> **Trap:** `%M` is the month and `%N` is the minute.

Instead of a pattern, the server binary also accepts these names: `date`, `longdate`, `time`, `datetime` and `longdatetime`. They use the formats of the current locale. An empty format works like `datetime`. The official docs do not mention these names, so test before you rely on them.

### parseDate
```js
parseDate(text, format)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | The text to read. |
| `format` | string | yes |  | The pattern that the text follows, with the same codes as `formatDate`, or a named format. |

**Returns:** date. The date. `null` if the text is empty or contains `?`.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

It raises an error if the text does not match or a value is out of range (for example 31 February). Undocumented: test before you rely on it.

- A two-digit year below 50 becomes 20xx. Other two-digit years become 19xx.
- If the pattern has no year, the current year is used.
- The server binary applies no time zone conversion here: the text is read as UTC. `%Z` in the pattern reads an offset such as `+01:00`.

> **Trap:** The server binary requires both arguments. Adobe's form code shows a one-argument `parseDate`, which does not match this function.

### parseTimeStamp
```js
parseTimeStamp(aString)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `aString` | string | yes |  | Date or date and time in ISO 8601 style. |

**Returns:** date. The date. `null` for an empty string.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Accepted forms, according to the server binary:

- `YYYY-MM-DD` (also with `/`)
- `YYYY-MM-DD hh:mm:ss` (a space or `T`), with optional decimals of seconds
- either time form followed by `Z`, `+hh`, `+hh:mm` or `-hh:mm`

Any other text raises an error. The official docs say that a time alone is accepted, but the binary requires a date.

> **Trap:** A date and time without an offset is read in the time zone of the current session or server. A date without a time is read as midnight **UTC**. Formatted in a time zone west of UTC, it shows the previous day.

## Locale

### getCurrentLocale
```js
getCurrentLocale()
```

**Returns:** string. A locale name such as `fr_FR`.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Returns the locale forced on the operator. If there is none, it returns the default locale of the session. Undocumented: test before you rely on it.

### getOperatorLocale
```js
getOperatorLocale()
```

**Returns:** string. A locale name, or an empty string.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Returns only the locale forced on the operator. Undocumented: test before you rely on it.

## Examples

Build a file name from the current date:

```js
var fileName = "export_" + formatDate(new Date(), "%4Y%2M%2D_%2H%2N%2S") + ".csv";
logInfo(fileName);
```

Read a date from a partner file and write it in another format:

```js
try {
  var birthDate = parseDate("24/01/2000", "%2D/%2M/%4Y");
  logInfo(formatDate(birthDate, "%4Y-%2M-%2D", "GMT"));
} catch (e) {
  logWarning("Unreadable date: " + e);
}
```

## See also

[Working with dates](guide-dates.md), [getCurrentDate](id-and-date-functions.md)

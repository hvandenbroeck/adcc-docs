---
id: guide-dates
title: "Working with dates"
kind: guide
build: "7 (9421)"
summary: "How to get, read, format, compare and query dates and date-times in server-side scripts."
tested_live: false
sources:
  - official 2017 article "Using dates"
  - datakit/xtk/eng/js/shared/xtk.js:454
  - nlserver JS_formatDate
  - nlserver DOMParseTimeStamp
  - nlserver CTimeFormat::Compile
---

# Working with dates

How to get, read, format, compare and query dates and date-times in server-side scripts.

A JavaScript `Date` is a moment in UTC. A time zone only matters when you turn text into a `Date` or a `Date` into text. The functions are described in [Date functions](date-functions.md).

## Get the current date

- `getCurrentDate()` gives the time of the database server. Use it when you compare with, or write, database dates.
- `new Date()` gives the time of the machine that runs the script. The two clocks can differ by some minutes.

## Read a date

Dates in XML results are text. Convert them with `parseTimeStamp`:

```js
var created = parseTimeStamp("2024-03-15 14:30:00Z");
logInfo(created.getUTCHours());
```

For a value from a query result, pass the attribute as text: `parseTimeStamp(String(delivery.@lastModified))`. An empty value gives `null`, so test before you call a method on the result.

For another layout, use `parseDate` with a pattern:

```js
var birthDate = parseDate("15/03/1990", "%2D/%2M/%4Y");
logInfo(birthDate.getUTCFullYear());
```

> **Trap:** A date-time without `Z` or an offset is read by `parseTimeStamp` in the time zone of the session or server. A date without a time is read as midnight UTC. `parseDate` reads the text as UTC. Include an offset in your data when you can.

## Format a date

Use `formatDate`. It converts to the time zone of the session or server, or to the one you pass.

```js
var now = getCurrentDate();
logInfo(formatDate(now, "%4Y-%2M-%2D %2H:%2N:%2S"));
logInfo(formatDate(now, "%2D/%2M/%4Y", "Europe/Paris"));
logInfo(formatDate(now, "%Al %D %Bl %4Y"));
```

The most used codes are `%4Y` (year), `%2M` (month), `%2D` (day), `%2H` (hour), `%2N` (minutes) and `%2S` (seconds). `%M` is the month, not the minutes.

The JavaScript methods such as `getHours()` or `toString()` use the time zone of the machine, which can be different from the one `formatDate` uses.

## Compare and calculate

Compare the milliseconds, not the objects. `==` between two `Date` objects is false even for the same moment.

```js
var start = parseTimeStamp("2024-03-01 00:00:00Z");
var end = parseTimeStamp("2024-03-15 00:00:00Z");

if (start.getTime() < end.getTime()) {
  var days = Math.round((end.getTime() - start.getTime()) / 86400000);
  logInfo("Days: " + days);
}
```

Add days with `setDate`, which also handles the end of a month:

```js
var limit = getCurrentDate();
limit.setDate(limit.getDate() - 30);
logInfo(formatDate(limit, "%4Y-%2M-%2D"));
```

`setDate` works on calendar days in the machine's time zone. Adding `86400000` milliseconds adds exactly 24 hours, which differs on days when summer time starts or ends.

## Dates in queries

For SQL, bind the `Date` itself with `$(ts)`:

```js
var since = new Date(2024, 0, 1);
var count = sqlGetInt("SELECT COUNT(*) FROM NmsRecipient WHERE tsCreated > $(ts)", since);
logInfo(count);
```

In an XTK expression or an XML attribute, a date is ISO 8601 text, and a literal is written between `#` signs. Adobe's library formats it in UTC:

```js
loadLibrary("xtk:shared/nl.js");
NL.require("/nl/core/shared/xtk.js");

var since = new Date(2024, 0, 1);
var condition = "@created > #" + NL.XTK.formatDateTime(since) + "#";
logInfo(condition);
```

Do not use `formatDate` for this, unless you format in `GMT` and add `Z`. For a date without a time, use `NL.XTK.formatDateOnly`, and remember that it takes the UTC day.

## See also

[Date functions](date-functions.md), [getCurrentDate](id-and-date-functions.md), [Escaping values](guide-escaping.md)

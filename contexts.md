# Contexts: where your script runs decides what it can use

Campaign runs JavaScript in several places. Each place loads a different set of functions.

| Context | What it is | API set |
|---|---|---|
| Workflow | JavaScript activities and activity scripts | full, plus `instance`, `task`, `vars` |
| JSSP | server pages (`.jssp`) | full, plus `request` and `response` |
| Web app | web applications, surveys, forms | full, plus `request` and `response`, minus `decryptPassword` |
| SOAP method | methods you implement in a schema | full |
| Content management | content templates and publishing | full |
| Typology rule | control rules during analysis | full |
| Delivery properties | scripts that run during delivery analysis and preview | full |
| Delivery message | message personalisation in the MTA, and the mirror page | **reduced** |
| Import/export script | calculated fields in data transfers | **reduced**, but with `getOption` and SQL functions |

The reduced set has logging, text and encryption helpers, `MemoryBuffer`, `SoapService` and `HttpClientRequest`. It does not have `File`, DOM classes, `loadLibrary`, `Application` or schema objects such as `nms.recipient`.

**The most common surprise:** a delivery preview uses the full set and real sending uses the reduced set. A script can work in preview and fail when you send.

This page is inferred from the server binary (7, build 9421). Where the official docs disagree, the page of the function says so.

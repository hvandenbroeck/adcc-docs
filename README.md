# Adobe Campaign Classic server-side JavaScript API

A complete reference for the server-side JavaScript API of Adobe Campaign Classic, build 7 (9421). It covers the global functions, the native classes, and the SOAP methods of every schema: **1,209 entries across 148 pages**. It is written for developers and for AI agents.

The official 2017 reference documented only part of this API. This reference adds the undocumented functions, the real behaviour, and the differences between build 7 and the old documentation, from three sources of evidence.

## Start here

- **[Contexts](contexts.md)** — where your script runs decides which functions exist. Read this first.
- **[Index (JSON)](index.json)** — every page, its entries, and a function-name → page lookup. For tools and agents.
- **[llms.txt](llms.txt)** — the same map in the `llms.txt` format, grouped by topic.

## How to read a page

- **Evidence** says where each fact comes from: the official 2017 documentation, Adobe's shipped code, or the server binary.
- Nothing was tested on a live instance. Facts that come only from the binary are **inferred**.
- **Trap** marks behaviour that is likely to surprise you.
- **Internal, do not use** marks functions that return, decrypt or bypass secrets and access checks. They are documented so you recognise them, not so you call them.
- The examples were written for this reference. They are checked for valid signatures and syntax, but not run.

## What is covered

| Group | Pages |
|---|---|
| Core functions and classes | logging, options, SQL, queries, `File`, `HttpClientRequest`, schema entities |
| Database and SQL | `sqlSelect`, `sqlGet*`, table and index functions, `DBEngine`, FFDA |
| Text, dates, crypto | dates, digests, escaping, encryption, UUID, signing, output |
| Files, templates, transfer | file functions, XSLT, templates, `ZipFile`, `FTP`, `MemoryBuffer` |
| Web, sessions, security | logon, web security, IMS, servlets, images, internal secrets |
| Application, reports, internals | `Application`, `CurrentOperator`, reports, interaction, delivery messages |
| XML (DOM) and SOAP clients | the DOM classes, `SoapService`, `HttpSoapConnection`, E4X vs DOM |
| Schema and workflow objects | `Schema`, `SchemaNode`, `Enumeration`, `WorkflowTask`, `Source` |
| Schema SOAP methods | every method of every `nms:`, `xtk:`, `crm:`, `ncm:`, `nl:` schema |

## Not covered

- Form controls from the client-side CHM (32 controls) — a different API, for the console UI.
- Shipped JavaScript libraries loaded with `loadLibrary` (`nl.js`, `xtk:common.js`, and so on). The reference tells you when an example needs one.

## How it was built

1. Inventory of the official reference and the schema definitions in the RPM.
2. Usage mining: real calls in Adobe's shipped code and deployment SQL.
3. Binary analysis: the `nlserver` executable, for undocumented functions, argument counts, return values, rights, and the context in which each function is registered.
4. Pages written from that evidence, then checked by generator and link/syntax tools.

The source files and the build scripts are in the parent folder. Regenerate the pages with `scripts/build_pages.py` and this index with `scripts/build_index.py`.

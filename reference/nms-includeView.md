---
id: nms-includeView
title: "nms:includeView methods"
kind: soap
build: "7 (9421)"
summary: "Turns an uploaded HTML archive into HTML whose resources are published (nms:includeView)."
apis: [nms:includeView#ExtractAndPatchContent]
tested_live: false
sources:
  - datakit/nms/eng/schema/includeView.xml
  - web/core/dce/contentEditor.js:2501
---

# nms:includeView methods

Turns an uploaded HTML archive into HTML whose resources are published (nms:includeView).

`nms:includeView` stores personalization blocks. Its one method serves the content editor.

### ExtractAndPatchContent

```js
nms.includeView.ExtractAndPatchContent(archiveName, getAndUploadExternalResources)
```

| Parameter | Type | Description |
|---|---|---|
| `archiveName` | string | Name of the archive in the upload folder of the instance. |
| `getAndUploadExternalResources` | boolean | `true` also downloads external resources and publishes them. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Hidden:** Adobe marks this method as hidden; treat it as internal.  
**Evidence:** **undocumented**, schema

Extracts the HTML from the archive and publishes the images, style sheets and scripts it uses.

Run it as a job. The rewritten HTML is in the `content` property of the job, not in a return value. Adobe's content editor starts it that way after a ZIP upload.

## See also

[Schema entities](schema-entities.md)

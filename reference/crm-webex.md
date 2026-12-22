---
id: crm-webex
title: "crm:webex"
kind: soap
build: "7 (9421)"
summary: "Lists the WebEx meetings, events and sessions of a WebEx external account."
apis: [crm:webex#GetWebExMeetingList]
tested_live: false
sources:
  - datakit/crm/eng/schema/webex.xml
  - datakit/crm/eng/js/webex.js:3009
  - datakit/crm/eng/form/webExSelectWebinar.xml:11
---

# crm:webex

Lists the WebEx meetings, events and sessions of a WebEx external account.

This method belongs to the WebEx connector. Adobe's webinar selection form calls it.

### GetWebExMeetingList

```js
crm.webex.GetWebExMeetingList(extAccountId, webinarType)
```

| Parameter | Type | Description |
|---|---|---|
| `extAccountId` | number | Id of the WebEx external account. |
| `webinarType` | string | One of `LstsummaryMeeting`, `LstsummaryEvent`, `LstsummaryTrainingSession` or `LstsummarySalesSession`. |

**Returns:** `meetingList` (XML element): List of valid meetings. The list built by the library: `webinar` elements under a `webinarListCollection` element.  
**Call on:** the schema (static)  
**Implemented in:** `crm:webex.js`  
**Evidence:** **undocumented**, schema

It contacts WebEx with the settings of the account. An empty or unknown `webinarType` throws an exception.

## Examples

```js
var accountId = 1234;
var meetings = crm.webex.GetWebExMeetingList(accountId, "LstsummaryMeeting");
```

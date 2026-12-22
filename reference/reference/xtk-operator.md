---
id: xtk-operator
title: "xtk:operator"
kind: soap
build: "7 (9421)"
summary: "Checks the rights of the current operator and resets operator passwords."
apis: [xtk:operator#CheckRights, xtk:operator#ResetPassword]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/operator.xml:81
  - datakit/xtk/eng/form/resetPassword.xml:11
  - datakit/xtk/eng/form/operator.xml:351
---

# xtk:operator

Checks the rights of the current operator and resets operator passwords.

The `xtk:operator` schema stores the users of the application. To create or change an operator, use [xtk.session.Write or Duplicate](xtk-session.md). For the current operator, see [CurrentOperator](CurrentOperator.md).

### CheckRights

Checks that the current operator has rights on the listed groups. The method returns nothing. How it reports a missing right (probably an error) is not confirmed, so test before you rely on it.

```js
xtk.operator.CheckRights(groupList)
```

| Parameter | Type | Description |
|---|---|---|
| `groupList` | string | Group IDs, separated by commas. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

### ResetPassword

Sets a new password for an operator, without the old one. Administrators only. Adobe's operator form calls it after saving a new operator with native authentication.

> **Security:** the password is sent as clear text. Take it from a password field. Never write it in a script, a log, a workflow variable or an option. To let users change their own password, use [ChangePassword](xtk-session.md).

```js
xtk.operator.ResetPassword(login, newPassword)
```

| Parameter | Type | Description |
|---|---|---|
| `login` | string | Login (name) of the operator. |
| `newPassword` | string | New password in clear text. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Access:** `admin`  
**Evidence:** **undocumented**, schema

## See also

[xtk:session](xtk-session.md), [CurrentOperator](CurrentOperator.md), [logon functions](logon-functions.md)

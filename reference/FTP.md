---
id: FTP
title: "FTP"
kind: class
build: "7 (9421)"
summary: "Lists, downloads, uploads and deletes files on an FTP server."
apis: [FTP.dispose, FTP.setFile, FTP.download, FTP.list, FTP.remove, FTP.upload, FTP.mkdir, FTP.loginPwd, FTP.epsv, FTP.mkdirParent, FTP.fileMethod]
documented: partly
available_in: [Workflow, JSSP, WebApp, SOAP Method, Content management, Typology rule, Delivery properties]
not_available_in: [Delivery message, Import]
tested_live: false
sources:
  - official 2017 reference
  - datakit/nms/eng/package/optional/maileva.xml:398
  - nlserver FTPMethods
  - nlserver JS_CCurlFtp_setFile
  - nlserver JS_CCurlFtp_list
  - nlserver CCurlFtp
---

# FTP

Lists, downloads, uploads and deletes files on an FTP server.

```js
new FTP()
```

Remote files are given as URLs. `list`, `download` and `upload` accept URLs that start with `ftp://`, `ftps://` or `sftp://`; other URLs throw an exception. The object is an FTP client: that `sftp://` works is not confirmed, so test it.

For a local file, call `setFile` before `download` or `upload`. A failed transfer throws an exception.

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

## Properties

All are undocumented and set options of the transfer library (libcurl), according to the server binary. No use was found in Adobe's code. Test before you rely on them.

| Property | Type | Access | Evidence | Description |
|---|---|---|---|---|
| `loginPwd` | string | read/write | **undocumented** | Login and password as `user:password`. Do not write it to the log. |
| `epsv` | boolean | read/write | **undocumented** | Use the EPSV command in passive mode. Set to `false` if the server or firewall does not handle it. |
| `mkdirParent` | boolean | read/write | **undocumented** | Create missing remote folders. |
| `fileMethod` | number | read/write | **undocumented** | How folders are reached: `1` one `CWD` per folder, `2` no `CWD`, `3` one `CWD` to the full folder. |

## Methods

### setFile

```js
ftp.setFile(filename)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `filename` | string | yes |  | Local file to send, or local file that receives the download. |

**Returns:** nothing.  
**Checks:** file access right and allowed directories  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The operator needs the file access right, and the path must be in a directory that the server allows.

### list

```js
ftp.list(url, mask[, max])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `url` | string | yes |  | Server URL, ending with `/`. |
| `mask` | string | yes |  | File pattern such as `"*.csv"` or `"in/*.csv"`. With a folder in the mask, the names include it. |
| `max` | number | no | `0` | Maximum number of names. Default `0`: no limit. |

**Returns:** array of strings. An array of file names.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The names are not full URLs. Add them to the server URL to download or delete.

### download

```js
ftp.download(url[, append])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `url` | string | yes |  | URL of the remote file. |
| `append` | boolean | no | `false` | `true` adds to the local file. Default `false`: the file is replaced. |

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

### upload

```js
ftp.upload(url)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `url` | string | yes |  | Remote URL. |

**Returns:** nothing.  
**Evidence:** official documentation, server binary

Sends the file given to `setFile`.

### remove

```js
ftp.remove(url)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `url` | string | yes |  | URL of the remote file to delete. |

**Returns:** nothing.  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Undocumented, but used in Adobe's code.

### mkdir

```js
ftp.mkdir(url)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `url` | string | yes |  | URL of the remote folder to create. |

**Returns:** nothing.  
**Evidence:** **undocumented**, server binary

Undocumented, and no use was found: test before you rely on it.

### dispose

```js
ftp.dispose()
```

**Returns:** nothing.  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

Frees the object and its connection resources.

## Examples

Download all CSV files of a folder. Take the password from a secure place, not from the script:

```js
var server = "ftp://ftp.example.com/";
var ftp = new FTP();
ftp.loginPwd = "campaign:" + password; // password: loaded before
var names = ftp.list(server, "out/*.csv", 100);
for (var i = 0; i < names.length; i++) {
  var shortName = names[i].substr(names[i].lastIndexOf("/") + 1);
  ftp.setFile(application.instanceVarDir + "/upload/" + shortName);
  ftp.download(server + names[i]);
}
ftp.dispose();
```

Upload a file:

```js
var ftp = new FTP();
ftp.loginPwd = "campaign:" + password; // password: loaded before
ftp.setFile(application.instanceVarDir + "/export/contacts.csv");
ftp.upload("ftp://ftp.example.com/in/contacts.csv");
ftp.dispose();
```

## See also

[HttpClientRequest](HttpClientRequest.md), [File](File.md)

---
id: environment-functions
title: "Environment and system functions"
kind: function
build: "7 (9421)"
summary: "Read server settings and paths, pause a script, and run operating system commands."
apis: [getEnv, setEnv, expandVar, installDirectory, isDebug, isVerbose, sleep, execCommand]
available_in: see each entry
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/js/shared/nl.js:37
  - datakit/crm/eng/js/connector.js:785
  - datakit/nms/eng/js/aaservice.js:156
  - datakit/xtk/eng/js/srvloader.js:289
  - nlserver JS_JSTDocument_getEnv
  - nlserver JS_JSTDocument_execCommand
  - nlserver JS_isDebug
  - nlserver JS_JSTDocument_sleep
---

# Environment and system functions

Read server settings and paths, pause a script, and run operating system commands.

## Where it works

`sleep`, `setEnv` and `execCommand` do not work in message sending or import scripts:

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

The other functions on this page work in every context.

## Environment variables

> **Trap:** If the server option `XtkSecurity_Disable_GetSetEnv` is `1`, `getEnv` and `setEnv` stop the script. The only trace is a warning in the log. No exception is thrown, so `try`/`catch` does not help, and code after the call (including your error handling) does not run.

### getEnv

```js
getEnv(name[, default])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Name of the variable. |
| `default` | string | no |  | Value to return if the variable does not exist. Without it you get an empty string. |

**Returns:** string. The value of the variable.  
**Available in:** every context  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

According to the server binary, `getEnv("XTK_BUILD_DIR")` always returns `"none"`.

### setEnv

```js
setEnv(name, value)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | string | yes |  | Name of the variable. |
| `value` | string | yes |  | New value. |

**Returns:** string. The value that was set.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** **undocumented**, server binary

Undocumented: test before you rely on it. It changes the environment of the server process that runs the script, so it can affect later code in that process.

### expandVar

```js
expandVar(text)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | string | yes |  | Text with placeholders such as `$(XTK_INSTALL_DIR)` or `$(INSTANCE_NAME)`. |

**Returns:** string. The string with the placeholders replaced.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Undocumented, but used in Adobe's code. It throws an exception if there is no instance context.

### installDirectory

```js
installDirectory(relativePath)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `relativePath` | string | yes |  | File or folder, such as `"var"`. |

**Returns:** string. A full path under the server installation directory.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Undocumented, but used in Adobe's code.

## Log modes

### isDebug

```js
isDebug()
```

**Returns:** boolean.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Undocumented. According to the server binary of this build, it **always returns `false`**. Do not use it to switch on your own diagnostics.

### isVerbose

```js
isVerbose()
```

**Returns:** boolean. `true` if verbose logging is on.  
**Available in:** every context  
**Evidence:** **undocumented**, used in Adobe's shipped code, server binary

Undocumented, but used in Adobe's code to skip costly log messages.

> **Trap:** Write `isVerbose()`. Without the parentheses, the condition is the function itself and is always true.

## Waiting and commands

### sleep

```js
sleep(milliseconds)
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `milliseconds` | number | yes |  | Time to wait. A negative value throws an exception. |

**Returns:** nothing.  
**Available in:** full contexts (not message sending or import scripts)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

The script blocks while it waits. If the task is canceled during the wait, an exception is thrown within about one second.

### execCommand

```js
execCommand(command[, ignoreError])
```

| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `command` | string | yes |  | Command line to run on the server. |
| `ignoreError` | boolean | no | `false` | `true` returns the array even when the exit code is not zero. Default `false`: a non-zero exit code throws an exception. |

**Returns:** array. An array: element `0` is the exit code (number), element `1` is the standard output (string).  
**Available in:** full contexts (not message sending or import scripts)  
**Needs right:** process creation (or admin)  
**Evidence:** official documentation, used in Adobe's shipped code, server binary

- The operator needs the process creation right (`createProcess`). Otherwise the call throws an exception.
- A command that cannot run throws an exception, also when the second argument is `true`.
- The official docs say that some commands can be blocked, depending on the installation.

> **Trap:** Never put user input into the command line. It can run other commands on the server.

## Examples

Build a path for the current instance:

```js
var folder = expandVar("$(XTK_INSTALL_DIR)/var/$(INSTANCE_NAME)/export/");
logInfo(folder);
```

Run a command and check the result:

```js
var result = execCommand("df -h", true);
if (result[0] != 0)
  logWarning("Command failed with code " + result[0]);
else
  logInfo(result[1]);
```

Retry with a pause:

```js
for (var attempt = 1; attempt <= 3; attempt++) {
  if (fileSize(application.instanceVarDir + "/upload/ready.flag") != -1)
    break;
  sleep(5000);
}
```

## See also

[getOption](getOption.md), [File functions](file-functions.md)

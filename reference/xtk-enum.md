---
id: xtk-enum
title: "xtk:enum methods"
kind: soap
build: "7 (9421)"
summary: "Cleans enumeration values with aliases and maintains their order."
apis: [xtk:enum#AliasCleansing, xtk:enum#GetCleanedValue, xtk:enum#SwitchValuesAndAliases, xtk:enum#FinalizeSwitchOrder, xtk:enum#FinalizeMoveToReserve]
tested_live: false
sources:
  - official 2017 reference
  - datakit/xtk/eng/schema/enum.xml
  - datakit/xtk/eng/form/aliasCleansing.xml:14
  - datakit/xtk/eng/form/switchValuesAndAliases.xml:29
  - datakit/xtk/eng/form/enumValue.xml:48
---

# xtk:enum methods

Cleans enumeration values with aliases and maintains their order.

An enumeration (`xtk:enum`) is a list of values that helps users fill in a field. An alias maps a wrong or old spelling to the correct value.

## Aliases

### GetCleanedValue

```js
xtk.enum.GetCleanedValue(enumId, alias)
```

| Parameter | Type | Description |
|---|---|---|
| `enumId` | number | Enumeration ID |
| `alias` | string | Value to replace |

**Returns:** `value` (string): Cleansed value (if not found, returns the alias).  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Returns the correct value for an alias. If there is no alias, you get the input back.

### AliasCleansing

```js
xtk.enum.AliasCleansing(where, fromDate, refreshHit, resetHit)
```

| Parameter | Type | Description |
|---|---|---|
| `where` | XML element | Enumerations filter. |
| `fromDate` | Date | Start date for survey responses. |
| `refreshHit` | boolean | Hit update. |
| `resetHit` | boolean | Hit update from the start. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

> **Trap:** this updates data in the database. Every stored alias is replaced by its value.

The console wizard runs it as a job.

### SwitchValuesAndAliases

```js
xtk.enum.SwitchValuesAndAliases(enums, mode)
```

| Parameter | Type | Description |
|---|---|---|
| `enums` | XML element | Collection of the enumerations to be converted. |
| `mode` | string | Conversion mode: must be 'ValuesToAliases' or 'AliasesToValues'. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** official documentation, schema

Swaps values and aliases of the selected entries. `mode` is `ValuesToAliases` or `AliasesToValues`.

## Order of values

The enumeration value form calls these two methods after you save a value. They are **undocumented**.

### FinalizeSwitchOrder

```js
xtk.enum.FinalizeSwitchOrder(enumId, Id, valueOld, value)
```

| Parameter | Type | Description |
|---|---|---|
| `enumId` | number | Enumeration Id. |
| `Id` | number | Id of the enumVal. |
| `valueOld` | number | Previous order value of the saved EnumVal. |
| `value` | number | New order value of saved EnumVal. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Renumbers values after one value moved.

### FinalizeMoveToReserve

```js
xtk.enum.FinalizeMoveToReserve(enumId, emticonReservedOrder, valueStart)
```

| Parameter | Type | Description |
|---|---|---|
| `enumId` | number | Enumeration Id. |
| `emticonReservedOrder` | number | Emoticon reserved order. |
| `valueStart` | number | Value from which order will be decreased. |

**Returns:** nothing.  
**Call on:** the schema (static)  
**Evidence:** **undocumented**, schema

Renumbers values after one value moved to the reserve.

## Examples

Look up the clean form of user input:

```js
var city = xtk.enum.GetCleanedValue(1530, "NYC");
logInfo(city);
```

## See also

[xtk:queryDef#ExecuteQuery](xtk-queryDef-ExecuteQuery.md)

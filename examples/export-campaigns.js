/*
 * Export ALL campaigns (nms:operation) that have at least one workflow
 * (xtk:workflow) processed within the last month, in PACKAGES of 10.
 *
 * Runs in a workflow "JavaScript code" activity. Loops over the matching
 * campaigns in batches of 10 and writes one importable package (XML) per batch
 * to /data/se-ADCC/tmp. Every matching campaign is processed.
 *
 * API used (all native in a workflow context -- no loadLibrary needed):
 *   getCurrentDate, formatDate          -> date-functions
 *   xtk.queryDef / ExecuteQuery         -> xtk-queryDef-ExecuteQuery
 *   xtk.specFile.create / GenerateDoc   -> xtk-specFile
 *   File                                -> File
 *   logInfo                             -> logInfo
 *
 * How the batching works:
 *   The cursor `lastId` starts at 0. Each pass selects the next <=10 operations
 *   with @id greater than the cursor (ordered by @id), so it never repeats or
 *   skips a record, and the cursor always moves forward, so the loop terminates.
 *   The @processDate test is an EXISTS on the operation's `workflow` collection.
 */

// --- Cutoff: one month ago ----------------------------------------------------
var cutoff = getCurrentDate();                 // current server date/time
cutoff.setMonth(cutoff.getMonth() - 1);        // minus one month
var cutoffStr = formatDate(cutoff, "%4Y/%2M/%2D %2H:%2N:%2S");

var baseFilter = "workflow[@processDate >= '" + cutoffStr + "']";
var stamp      = formatDate(getCurrentDate(), "%4Y%2M%2D_%2H%2N%2S");

logInfo("Exporting campaigns with a workflow processed since " + cutoffStr);

var lastId = 0;     // seek cursor: last @id exported so far
var batch  = 0;
var total  = 0;

while (true) {
  // --- Next batch of up to 10 operation ids, after the cursor ----------------
  var ids = [];
  var found = xtk.queryDef.create(
    <queryDef schema="nms:operation" operation="select" lineCount="10">
      <select>
        <node expr="@id"/>
      </select>
      <where>
        <condition expr={baseFilter}/>
        <condition expr={"@id > " + lastId}/>
      </where>
      <orderBy>
        <node expr="@id"/>
      </orderBy>
    </queryDef>
  ).ExecuteQuery();

  for each (var op in found.operation)
    ids.push(op.@id.toString());

  if (ids.length === 0)
    break;                                     // no more campaigns

  batch++;
  lastId = ids[ids.length - 1];                // advance the cursor

  // --- Build + write the package for this batch ------------------------------
  var spec = xtk.specFile.create(
    <specFile xtkschema="xtk:specFile" doNotPersist="true">
      <definition schema="nms:operation">
        <where>
          <condition expr={"@id IN (" + ids.join(", ") + ")"}/>
        </where>
      </definition>
    </specFile>
  );
  var pkg = spec.GenerateDoc();

  var path = "/data/se-ADCC/tmp/campaigns_" + stamp + "_batch" + batch + ".xml";
  var f = new File(path);
  f.open("w", File.CODEPAGE_UTF8);             // needs the file-access right + allowed dir
  f.writeln('<?xml version="1.0" encoding="UTF-8"?>');
  f.write(pkg.toXMLString());
  f.close();

  total += ids.length;
  logInfo("Batch " + batch + ": exported " + ids.length + " campaign(s) to " + path);

  if (ids.length < 10)
    break;                                     // last (partial) batch
}

logInfo("Done: " + total + " campaign(s) in " + batch + " package(s).");

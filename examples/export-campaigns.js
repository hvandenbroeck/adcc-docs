/*
 * Export ALL campaigns (nms:operation) that have at least one workflow
 * (xtk:workflow) processed within the last month, in PACKAGES of 10, then zip
 * every package into a single archive.
 *
 * Runs in a workflow "JavaScript code" activity. Loops over the matching
 * campaigns in batches of 10, writes one importable package (XML) per batch to
 * /data/se-ADCC/tmp, then bundles all the packages into one .zip and removes the
 * loose .xml files. Every matching campaign is processed.
 *
 * API used (all native in a workflow context -- no loadLibrary needed):
 *   getCurrentDate, formatDate          -> date-functions
 *   xtk.queryDef / ExecuteQuery         -> xtk-queryDef-ExecuteQuery
 *   xtk.specFile.create / GenerateDoc   -> xtk-specFile
 *   File                                -> File
 *   MemoryBuffer, ZipFile               -> MemoryBuffer, ZipFile
 *   logInfo                             -> logInfo
 *
 * How the batching works:
 *   The cursor `lastId` starts at 0. Each pass selects the next <=10 operations
 *   with @id greater than the cursor (ordered by @id), so it never repeats or
 *   skips a record, and the cursor always moves forward, so the loop terminates.
 *   The `[workflow/@processDate] > MonthsAgo(1)` filter joins the operation's
 *   `workflow` collection, so an operation can come back once per matching
 *   workflow; the duplicates are harmless here (the package uses @id IN (...),
 *   which de-duplicates, and the cursor still advances).
 */

// --- Filter: operations with a workflow processed in the last month -----------
// MonthsAgo(1) is evaluated server-side, so no JS date needs to be computed.
var baseFilter = "[workflow/@processDate] > MonthsAgo(1)";
var stamp      = formatDate(getCurrentDate(), "%4Y%2M%2D_%2H%2N%2S");
var dir        = "/data/se-ADCC/tmp";

logInfo("Exporting campaigns with a workflow processed in the last month.");

var lastId = 0;     // seek cursor: last @id exported so far
var batch  = 0;
var total  = 0;
var files  = [];    // { path, name } of each package written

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

  var name = "campaigns_" + stamp + "_batch" + batch + ".xml";
  var path = dir + "/" + name;
  var f = new File(path);
  f.open("w", File.CODEPAGE_UTF8);             // needs the file-access right + allowed dir
  f.writeln('<?xml version="1.0" encoding="UTF-8"?>');
  f.write(pkg.toXMLString());
  f.close();

  files.push({ path: path, name: name });
  total += ids.length;
  logInfo("Batch " + batch + ": exported " + ids.length + " campaign(s) to " + path);

  if (ids.length < 10)
    break;                                     // last (partial) batch
}

if (batch === 0) {
  logInfo("No campaign with a workflow processed in the last month; nothing to export.");
} else {
  // --- Zip every package into one archive, then drop the loose files ---------
  var zipPath = dir + "/campaigns_" + stamp + ".zip";
  var zip = new ZipFile(zipPath);
  for (var i = 0; i < files.length; i++) {
    var buf = new MemoryBuffer();
    buf.load(files[i].path);                   // read the package back in
    zip.setEntry(files[i].name, buf);          // add it under its file name
    buf.dispose();
  }
  zip.save();
  zip.dispose();

  // remove the loose .xml packages now that they are in the archive
  for (var j = 0; j < files.length; j++)
    new File(files[j].path).remove();

  logInfo("Zipped " + total + " campaign(s) in " + batch + " package(s) into " + zipPath);
}

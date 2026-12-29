/**
 * Sheets Weekly KPI Digest (Google Apps Script).
 * Reads a "Metrics" tab with headers [Metric, PreviousWeek, CurrentWeek] and writes "Digest".
 */
function buildWeeklyKpiDigest() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const src = ss.getSheetByName('Metrics');
  if (!src) {
    throw new Error('Missing "Metrics" sheet with columns: Metric, PreviousWeek, CurrentWeek');
  }
  const values = src.getDataRange().getValues();
  if (values.length < 2) {
    throw new Error('Metrics sheet needs a header row and at least one data row.');
  }
  const outRows = [['Metric', 'Previous', 'Current', 'Delta', 'WoW %']];
  for (let i = 1; i < values.length; i++) {
    const name = String(values[i][0] || '').trim();
    const prev = Number(values[i][1]) || 0;
    const curr = Number(values[i][2]) || 0;
    if (!name) continue;
    const delta = curr - prev;
    const pct = prev === 0 ? 'N/A' : ((delta / prev) * 100).toFixed(1) + '%';
    outRows.push([name, prev, curr, delta, pct]);
  }
  let digest = ss.getSheetByName('Digest');
  if (!digest) {
    digest = ss.insertSheet('Digest');
  } else {
    digest.clearContents();
  }
  digest.getRange(1, 1, outRows.length, outRows[0].length).setValues(outRows);
  digest.getRange(1, 1, 1, outRows[0].length).setFontWeight('bold');
  Logger.log('Wrote ' + (outRows.length - 1) + ' KPI rows to Digest.');
  return outRows.length - 1;
}

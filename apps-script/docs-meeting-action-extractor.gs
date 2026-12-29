/**
 * Google Docs Meeting Action-Item Extractor (Google Apps Script).
 * Scans paragraphs starting with "ACTION:" or "[ ]" and appends a structured checklist table.
 */
function extractActionItemsTable() {
  const doc = DocumentApp.getActiveDocument();
  const body = doc.getBody();
  const paragraphs = body.getParagraphs();
  const items = [];
  paragraphs.forEach(function (p) {
    const text = p.getText().trim();
    if (/^(ACTION:|\[ \])\s+/i.test(text)) {
      items.push(text.replace(/^(ACTION:|\[ \])\s+/i, '').trim());
    }
  });
  if (items.length === 0) {
    Logger.log('No ACTION: or [ ] items found.');
    return 0;
  }
  body.appendHeading('Extracted Action Items', DocumentApp.ParagraphHeading.HEADING2);
  const tableData = [['#', 'Action Item', 'Status']];
  items.forEach(function (item, idx) {
    tableData.push([String(idx + 1), item, 'Open']);
  });
  body.appendTable(tableData);
  Logger.log('Appended ' + items.length + ' action items.');
  return items.length;
}

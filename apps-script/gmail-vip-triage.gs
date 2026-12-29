/**
 * Gmail VIP Escalation Labeler (Google Apps Script).
 * Applies the configured label to matching unread inbox threads without deleting or replying.
 */
const VIP_CONFIG = {
  labelName: 'VIP-Escalation',
  sendersOrDomains: ['vip-client.example.com', 'billing@stripe.com'],
  maxThreads: 50,
  dryRun: true
};

function labelVipThreads() {
  const query = 'is:unread in:inbox (' +
    VIP_CONFIG.sendersOrDomains.map(function (s) { return 'from:' + s; }).join(' OR ') +
    ')';
  const threads = GmailApp.search(query, 0, VIP_CONFIG.maxThreads);
  let label = GmailApp.getUserLabelByName(VIP_CONFIG.labelName);
  if (!label && !VIP_CONFIG.dryRun) {
    label = GmailApp.createLabel(VIP_CONFIG.labelName);
  }
  const summary = [];
  threads.forEach(function (thread) {
    const subject = thread.getFirstMessageSubject();
    summary.push(subject);
    if (!VIP_CONFIG.dryRun && label) {
      thread.addLabel(label);
    }
  });
  Logger.log('Matched ' + summary.length + ' threads (dryRun=' + VIP_CONFIG.dryRun + '): ' + JSON.stringify(summary));
  return summary;
}

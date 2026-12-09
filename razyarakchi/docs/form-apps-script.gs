/**
 * Studio Yarakchi – receives the website forms and emails them to the account that owns this script.
 *
 * Setup (once, signed in to the Google account that should receive the leads):
 *   1. script.google.com -> New project -> paste this file -> Save.
 *   2. Deploy -> New deployment -> type "Web app".
 *        Execute as: Me      Who has access: Anyone
 *   3. Authorize when asked, copy the "Web app URL" (ends with /exec).
 *   4. Put that URL in razyarakchi/assets/config.js as formEndpoint.
 *
 * No e-mail address is written in this file: leads go to the owner of the script,
 * or to the Script property NOTIFY_EMAIL (Project settings -> Script properties) if you set one.
 * Every lead is also appended to a "Leads" sheet in a spreadsheet the script creates
 * the first time it runs (its link is written to the Script property LEADS_SHEET_URL).
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    var to = props.getProperty('NOTIFY_EMAIL') || Session.getEffectiveUser().getEmail();

    // basic anti-spam: hidden honeypot and an overly long message
    if (data.website || JSON.stringify(data).length > 20000) return out_({ ok: true });

    var form = data._form || 'פנייה מהאתר';
    var page = data._page || '';
    var rows = [];
    Object.keys(data).forEach(function (k) {
      if (k.charAt(0) === '_') return;
      var label = k.replace(/#\d+$/, '');
      var v = data[k];
      if (typeof v === 'boolean') v = v ? 'כן' : 'לא';
      rows.push([label, String(v)]);
    });

    var html = '<div dir="rtl" style="font-family:Arial,sans-serif;font-size:16px">' +
      '<h2 style="margin:0 0 12px">פנייה חדשה מהאתר</h2>' +
      '<p style="margin:0 0 12px;color:#555">' + esc_(form) + (page ? ' · ' + esc_(page) : '') + '</p>' +
      '<table cellpadding="8" style="border-collapse:collapse">' +
      rows.map(function (r) {
        return '<tr><td style="border-bottom:1px solid #eee;font-weight:bold;vertical-align:top">' + esc_(r[0]) +
          '</td><td style="border-bottom:1px solid #eee">' + esc_(r[1]).replace(/\n/g, '<br>') + '</td></tr>';
      }).join('') + '</table></div>';

    var replyTo = '';
    rows.forEach(function (r) { if (/@/.test(r[1]) && /^[^@\s]+@[^@\s]+$/.test(r[1].trim())) replyTo = r[1].trim(); });

    MailApp.sendEmail({
      to: to,
      subject: 'פנייה חדשה מהאתר – ' + form,
      htmlBody: html,
      name: 'האתר של Studio Yarakchi',
      replyTo: replyTo || undefined
    });

    appendLead_(props, form, page, rows);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function doGet() { return out_({ ok: true, service: 'studio-yarakchi-forms' }); }

function appendLead_(props, form, page, rows) {
  var url = props.getProperty('LEADS_SHEET_URL');
  var ss;
  try { ss = url ? SpreadsheetApp.openByUrl(url) : null; } catch (e) { ss = null; }
  if (!ss) {
    ss = SpreadsheetApp.create('Studio Yarakchi – Leads');
    props.setProperty('LEADS_SHEET_URL', ss.getUrl());
  }
  var sh = ss.getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['תאריך', 'טופס', 'עמוד', 'פרטים']);
  sh.appendRow([new Date(), form, page, rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n')]);
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

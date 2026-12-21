/**
 * Recebe os envios do formulário de contato do site (rota /api/contato) e
 * grava uma linha na planilha "Contatos do site Unscode".
 *
 * Instalação (uma vez):
 * 1. Abra a planilha > Extensões > Apps Script e cole este arquivo.
 * 2. Configurações do projeto > Propriedades do script: crie WEBHOOK_SECRET
 *    com um valor longo e aleatório (o mesmo de SHEETS_WEBHOOK_SECRET na Vercel).
 * 3. Implantar > Nova implantação > App da Web: executar como "Eu",
 *    acesso "Qualquer pessoa". Copie a URL /exec para SHEETS_WEBHOOK_URL.
 *
 * O Captcha é verificado no servidor do site antes de chegar aqui; o segredo
 * impede que alguém grave na planilha chamando esta URL direto.
 */

function doPost(e) {
  var data
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}')
  } catch (err) {
    return json_({ ok: false, error: 'invalid_json' })
  }

  var secret = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET')
  if (!secret || data.secret !== secret) {
    return json_({ ok: false, error: 'unauthorized' })
  }

  var lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    sheet.appendRow([
      new Date(),
      clean_(data.name, 120),
      clean_(data.email, 254),
      clean_(data.company, 120),
      clean_(data.message, 5000),
      clean_(data.page, 300),
    ])
  } finally {
    lock.releaseLock()
  }

  return json_({ ok: true })
}

/** Corta o tamanho e evita que um texto comece com =, +, - ou @ e vire fórmula. */
function clean_(value, max) {
  var text = String(value == null ? '' : value).slice(0, max)
  return /^[=+\-@]/.test(text) ? "'" + text : text
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}

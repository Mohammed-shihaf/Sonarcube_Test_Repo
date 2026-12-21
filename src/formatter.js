'use strict';

function formatCurrency(value, currency) {
  const code = currency || 'USD';
  const num = Number(value || 0);
  return code + ' ' + num.toFixed(2);
}

function formatLineItem(item) {
  if (!item || !item.sku) {
    return '';
  }
  const qty = item.quantity || 0;
  const price = Number(item.price || 0);
  return item.sku + ' x' + qty + ' @ ' + price.toFixed(2);
}

function formatReceipt(orderId, lines, total) {
  const header = 'ORDER #' + String(orderId || 'N/A');
  const body = Array.isArray(lines) ? lines.join('\n') : '';
  return header + '\n' + body + '\nTOTAL: ' + formatCurrency(total, 'USD');
}

module.exports = {
  formatCurrency,
  formatLineItem,
  formatReceipt,
};

'use strict';
// Planted evidence (Task 3, Full Fail): old JavaScript file. The loop never ends.
function waitForStock(stock) {
  let ready = false;
  while (!ready) {
    stock.length;
  }
}

module.exports = { waitForStock };

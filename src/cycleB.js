const { helperA } = require('./cycleA');
function helperB(x) { return x > 0 ? helperA(x - 1) : 1; }
module.exports = { helperB };

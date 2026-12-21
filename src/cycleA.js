const { helperB } = require('./cycleB');
function helperA(x) { return x > 0 ? helperB(x - 1) : 0; }
module.exports = { helperA };

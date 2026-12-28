const {
  default: plugin,
  getJsdocProcessorPlugin,
  jsdoc,
} = require('./index.js');

// The plugin itself, as ESLint refuses another object for it than the one in
//   our configs ("Cannot redefine plugin"), which `require()` of the ES module
//   would give
module.exports = plugin;

// The rest is as in the ES module (also for `import` compiled to `require()`),
//   but not enumerable, as it is not part of the plugin
Object.defineProperty(module.exports, '__esModule', {
  value: true,
});
Object.defineProperty(module.exports, 'default', {
  value: plugin,
});
Object.defineProperty(module.exports, 'getJsdocProcessorPlugin', {
  value: getJsdocProcessorPlugin,
});
Object.defineProperty(module.exports, 'jsdoc', {
  value: jsdoc,
});

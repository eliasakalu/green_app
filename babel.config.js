module.exports = function (api) {
  api.cache(true);
  return {
    // Lets the web preview load packages (zustand) that use import.meta.
    presets: [['babel-preset-expo', { unstable_transformImportMeta: true }]],
  };
};

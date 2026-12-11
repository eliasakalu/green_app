const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// All hymns are bundled as .opus files.
if (!config.resolver.assetExts.includes('opus')) {
  config.resolver.assetExts.push('opus');
}

// Importing `lucide-react-native` directly pulls in all ~1,700 icons. Resolving
// `lucide-react-native/icons/<name>` to the single icon file bundles only the
// ones the app uses (see src/components/icons.js).
const ICON_PREFIX = 'lucide-react-native/icons/';
const ICON_DIR = path.join(__dirname, 'node_modules/lucide-react-native/dist/esm/icons');
const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith(ICON_PREFIX)) {
    const name = moduleName.slice(ICON_PREFIX.length);
    return { type: 'sourceFile', filePath: path.join(ICON_DIR, `${name}.mjs`) };
  }
  return (defaultResolveRequest ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = config;

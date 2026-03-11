const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Agregamos soporte para archivos .wasm en el resolvedor de Metro
config.resolver.assetExts.push("wasm");

module.exports = config;

const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Reforzar que no se bloqueen extensiones necesarias
config.resolver.assetExts.push("wasm", "db");

module.exports = config;

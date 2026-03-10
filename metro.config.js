const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// 1. Agregar 'wasm' a las extensiones de activos
config.resolver.assetExts.push("wasm");

// 2. Resolver el conflicto evitando que Metro procese el worker de la web
config.resolver.sourceExts.push("cjs");

module.exports = config;

import * as SQLite from "expo-sqlite";
import { Platform } from "react-native";

let db: any = null;

if (Platform.OS !== "web") {
  const SQLite = require("expo-sqlite");
  db = SQLite.openDatabase("riopaila.db");
}

export default db;

// Abrimos la base de datos
const db = SQLite.openDatabaseSync("session.db");

export const initDb = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS session (
      id INTEGER PRIMARY KEY NOT NULL,
      accessToken TEXT NOT NULL,
      refreshToken TEXT NOT NULL
    );
  `);
};

export const saveSession = (accessToken: string, refreshToken: string) => {
  // Limpiamos sesiones anteriores y guardamos la nueva
  db.execSync("DELETE FROM session;");
  db.runSync("INSERT INTO session (accessToken, refreshToken) VALUES (?, ?);", [
    accessToken,
    refreshToken,
  ]);
};

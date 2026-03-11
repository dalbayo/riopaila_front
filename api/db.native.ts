import * as SQLite from "expo-sqlite";

// Abrir la base de datos de forma asíncrona
const db = SQLite.openDatabaseAsync("session.db");

export const initDb = async () => {
  const database = await db;
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS session (
      id INTEGER PRIMARY KEY NOT NULL,
      accessToken TEXT NOT NULL,
      refreshToken TEXT NOT NULL
    );
  `);
};

export const saveSession = async (
  accessToken: string,
  refreshToken: string,
) => {
  const database = await db;
  // Usamos transacciones o ejecuciones asíncronas
  await database.runAsync("DELETE FROM session;");
  await database.runAsync(
    "INSERT INTO session (accessToken, refreshToken) VALUES (?, ?);",
    [accessToken, refreshToken],
  );
};

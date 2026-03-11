import * as SQLite from "expo-sqlite";

// 1. Variable para guardar la instancia única
let dbInstance: SQLite.SQLiteDatabase | null = null;

// 2. Función interna que asegura una única conexión
const getDatabase = async () => {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync("session.db");
  }
  return dbInstance;
};

export const initDb = async () => {
  const database = await getDatabase();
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
  const database = await getDatabase();

  // En lugar de una transacción compleja, garantizamos la ejecución secuencial
  // Primero borramos
  await database.runAsync("DELETE FROM session;");

  // Luego insertamos
  await database.runAsync(
    "INSERT INTO session (accessToken, refreshToken) VALUES (?, ?);",
    [accessToken, refreshToken],
  );
};

export const getSession = async () => {
  const database = await getDatabase();
  return await database.getFirstAsync<{
    accessToken: string;
    refreshToken: string;
  }>("SELECT accessToken, refreshToken FROM session LIMIT 1;");
};

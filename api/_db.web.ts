import * as SQLite from "expo-sqlite";

let dbInstance: SQLite.SQLiteDatabase | null = null;

// Esta función es ahora la única forma de obtener la DB
const getDatabase = async () => {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync("session.db");
  }
  return dbInstance;
};

export const initDb = async () => {
  const db = await getDatabase();
  await db.execAsync(`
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
  const db = await getDatabase();
  return await db.getFirstAsync<{ accessToken: string; refreshToken: string }>(
    "SELECT accessToken, refreshToken FROM session LIMIT 1;",
  );
};

// Elimina la función closeDb() de aquí y de LoginForm.tsx.
// Cerrar la DB en web causa este error de "Access Handle".

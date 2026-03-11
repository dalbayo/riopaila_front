import * as SQLite from "expo-sqlite";

let _db: SQLite.SQLiteDatabase | null = null;

const getDatabase = async () => {
  if (!_db) {
    _db = await SQLite.openDatabaseAsync("session.db");
  }
  return _db;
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

  // Borramos cualquier dato previo para asegurarnos de que solo exista UNA sesión
  await database.runAsync("DELETE FROM session;");

  // Insertamos los nuevos
  await database.runAsync(
    "INSERT INTO session (accessToken, refreshToken) VALUES (?, ?);",
    [accessToken, refreshToken],
  );

  console.log("Sesión guardada exitosamente en la tabla 'session'");
};

export const getSession = async () => {
  const database = await getDatabase();
  const session = await database.getFirstAsync<{
    accessToken: string;
    refreshToken: string;
  }>("SELECT accessToken, refreshToken FROM session LIMIT 1;");

  // Log de diagnóstico inmediato:
  if (session) {
    console.log(
      "✅ Sesión encontrada en BD:",
      session.accessToken.substring(0, 10) + "...",
    );
  } else {
    console.log("❌ No se encontró ninguna sesión en la tabla 'session'.");
  }

  return session;
};

export const closeDb = async () => {
  if (_db) {
    await _db.closeAsync();
    _db = null; // Reseteamos la instancia para evitar errores
  }
};

export const checkTableContent = async () => {
  const database = await getDatabase();
  const allRows = await database.getAllAsync("SELECT * FROM session;");
  console.log("CONTENIDO DE LA TABLA SESSION:", allRows);
};

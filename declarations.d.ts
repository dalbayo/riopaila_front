declare module "@/api/db" {
  export const initDb: () => Promise<void>;
  export const saveSession: (
    accessToken: string,
    refreshToken: string,
  ) => Promise<void>;
  // Agrega aquí otras funciones que exportes desde tus archivos db
}

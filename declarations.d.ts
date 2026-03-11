declare module "@/api/db" {
  export const initDb: () => Promise<void>;
  export const saveSession: (
    accessToken: string,
    refreshToken: string,
  ) => Promise<void>;
  export const getSession: () => Promise<{
    accessToken: string;
    refreshToken: string;
  } | null>;
  export const closeDb: () => Promise<void>;
}

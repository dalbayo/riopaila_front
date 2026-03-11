import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { AuthResponse, LoginCredentials } from "../types/auth.types";
import { getSession, saveSession } from "./db";

const API_URL = "http://localhost:8080/api/v1/api/auth/login"; // Primera URL
const REFRESH_URL = "http://localhost:8080/api/v1/api/auth/login"; // Primera URL

export const login = async (
  credentials: LoginCredentials,
): Promise<AuthResponse> => {
  // Ejecutamos ambas peticiones en paralelo
  const [response1] = await Promise.all([
    axios.post<AuthResponse>(API_URL, credentials),
  ]);

  // Persistencia de tokens (usamos la respuesta de la primera, o la que necesites)
  await AsyncStorage.setItem("accessToken", response1.data.accessToken);
  await AsyncStorage.setItem("refreshToken", response1.data.refreshToken);

  // Puedes loguear la respuesta de la segunda petición si es necesario

  return response1.data;
};

export const refreshToken = async (): Promise<string> => {
  const session = await getSession();

  if (!session) {
    throw new Error("No hay sesión activa para refrescar");
  }

  // Llamada al endpoint de refresco
  const response = await axios.post<AuthResponse>(REFRESH_URL, {
    refreshToken: session.refreshToken,
  });

  // Actualizamos la base de datos con los nuevos tokens
  await saveSession(response.data.accessToken, response.data.refreshToken);

  return response.data.accessToken;
};

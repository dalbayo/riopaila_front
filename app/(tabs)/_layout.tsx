import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import "react-native-reanimated";

import { getSession } from "@/api/db"; // Importa tu función de BD
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();
  const segments = useSegments();

  // 1. Verificación inicial de sesión
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const session = await getSession();
        setIsAuthenticated(!!session); // true si hay sesión, false si es null
      } catch (error) {
        console.error("Error al verificar sesión:", error);
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  // 2. Lógica de redirección (El "Guardian")
  useEffect(() => {
    if (isAuthenticated === null) return; // Esperando a que termine el checkAuth

    const inLoginRoute = segments[0] === "login";

    if (!isAuthenticated && !inLoginRoute) {
      // Si no está autenticado, mandarlo al login
      router.replace("/login");
    } else if (isAuthenticated && inLoginRoute) {
      // Si ya está autenticado, mandarlo a las tabs
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, segments]);

  // 3. Pantalla de carga mientras se verifica SQLite
  if (isAuthenticated === null) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

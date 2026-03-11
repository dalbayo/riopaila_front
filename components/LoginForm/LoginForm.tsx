import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Button, StyleSheet, TextInput } from "react-native";

// Imports corregidos usando el alias @/
import { login } from "@/api/authService";
import { initDb, saveSession } from "@/api/db"; // Quitamos la extensión .native, Metro se encarga
import { ThemedView } from "@/components/themed-view";
import { LoginCredentials } from "@/types/auth.types";

export const LoginForm = () => {
  const { control, handleSubmit } = useForm<LoginCredentials>({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Inicializamos la base de datos al montar el componente
  useEffect(() => {
    try {
      initDb();
    } catch (error) {
      console.error("Error inicializando SQLite:", error);
    }
  }, []);

  const onSubmit = async (data: LoginCredentials) => {
    try {
      // 1. Llamada a tu backend para autenticar
      // El servicio debe retornar un objeto con accessToken y refreshToken
      const response = await login(data);

      if (response && response.accessToken && response.refreshToken) {
        // 2. Guardar la sesión en la base de datos SQLite local
        saveSession(response.accessToken, response.refreshToken);

        Alert.alert("Éxito", "Sesión iniciada correctamente");
        // Aquí podrías navegar a la pantalla principal
      } else {
        throw new Error("Respuesta del servidor inválida");
      }
    } catch (e: any) {
      // Manejo de errores basado en el estado HTTP o excepciones de red
      const message =
        e.response?.status === 403
          ? "Credenciales incorrectas"
          : "Error de conexión con el servidor";

      Alert.alert("Error", `${message}`);
      console.error("Error en login:", e);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <Controller
        control={control}
        name="username"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Usuario"
            onChangeText={onChange}
            value={value}
            autoCapitalize="none"
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            secureTextEntry
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Button title="Entrar" onPress={handleSubmit(onSubmit)} />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderBottomWidth: 1, marginBottom: 15, padding: 8 },
});

import { login } from "@/api/authService";
import { saveSession } from "@/api/db";
import { ThemedView } from "@/components/themed-view";
import { LoginCredentials } from "@/types/auth.types";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Button, StyleSheet, TextInput } from "react-native";

export const LoginForm = () => {
  const router = useRouter();
  const { control, handleSubmit } = useForm<LoginCredentials>({
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = async (data: LoginCredentials) => {
    try {
      const response = await login(data);
      if (response?.accessToken) {
        await saveSession(response.accessToken, response.refreshToken);
        router.replace("/(tabs)");
      }
    } catch (e) {
      Alert.alert("Error", "No se pudo iniciar sesión");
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

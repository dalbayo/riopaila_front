import { LoginForm } from "@/components/LoginForm/LoginForm";
import { ThemedView } from "@/components/themed-view"; // Si lo moviste a la raíz, esta ruta ya es correcta

export default function LoginScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      <LoginForm />
    </ThemedView>
  );
}

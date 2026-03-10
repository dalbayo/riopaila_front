import { ThemedView } from "@/components/themed-view";
import { LoginForm } from "./components/LoginForm";

export default function LoginScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      <LoginForm />
    </ThemedView>
  );
}

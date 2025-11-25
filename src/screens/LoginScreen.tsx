import { View, Text, StyleSheet, TextInput } from "react-native";
import ButtonPrimary from "../components/ButtonPrimary";
import { useState } from "react";
import { useNavigate } from "react-router-native";

export default function LoginScreen() {
  const [user, setUser] = useState("");
  const navigate = useNavigate();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>

      <TextInput
        placeholder="Ingresa tu nombre"
        style={styles.input}
        value={user}
        onChangeText={setUser}
      />

      <ButtonPrimary
        label="Ingresar"
        onPress={() => navigate('/home')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 30 },
  title: { fontSize: 32, textAlign: "center", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
});

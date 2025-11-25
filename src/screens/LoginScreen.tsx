import { View, Text, StyleSheet, TextInput } from "react-native";
import ButtonPrimary from "../components/ButtonPrimary";
import { useState } from "react";

export default function LoginScreen({ navigation }: any) {
  const [user, setUser] = useState("");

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
        onPress={() => navigation.navigate("Home")}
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

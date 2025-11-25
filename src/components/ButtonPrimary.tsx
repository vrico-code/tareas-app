import { Pressable, Text, StyleSheet } from "react-native";

interface Props {
  label: string;
  onPress?: () => void;
}

export default function ButtonPrimary({ label, onPress }: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  text: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});

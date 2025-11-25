import { Pressable, Text, View, StyleSheet } from "react-native";

interface Props {
  task: { id: string; text: string; completed: boolean };
  onToggle: () => void;
  onDelete: () => void;
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onToggle} style={{ flex: 1 }}>
        <Text style={[styles.text, task.completed && styles.completed]}>
          {task.text}
        </Text>
      </Pressable>

      <Pressable onPress={onDelete}>
        <Text style={styles.delete}>❌</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    marginBottom: 10,
  },
  text: { fontSize: 18 },
  completed: { textDecorationLine: "line-through", color: "gray" },
  delete: { fontSize: 20, marginLeft: 10 },
});

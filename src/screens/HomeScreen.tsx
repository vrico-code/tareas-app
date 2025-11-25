import { View, Text, TextInput, FlatList, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import ButtonPrimary from "../components/ButtonPrimary";
import TaskItem from "../components/TaskItem";
import useTasks from "../hooks/useTasks";
import { save, load } from "../services/storage";

export default function HomeScreen() {
  const [text, setText] = useState("");
  const { tasks, addTask, toggleTask, deleteTask, setTasks } = useTasks();

  useEffect(() => {
    load("tasks").then((t) => t && setTasks(t));
  }, []);

  useEffect(() => {
    save("tasks", tasks);
  }, [tasks]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Tareas</Text>

      <View style={styles.row}>
        <TextInput
          placeholder="Nueva tarea..."
          style={styles.input}
          value={text}
          onChangeText={setText}
        />

        <ButtonPrimary
          label="Agregar"
          onPress={() => {
            if (text.trim().length > 0) {
              addTask(text);
              setText("");
            }
          }}
        />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() => toggleTask(item.id)}
            onDelete={() => deleteTask(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 20 },
  row: { flexDirection: "row", gap: 10 },
  input: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 6,
  },
});

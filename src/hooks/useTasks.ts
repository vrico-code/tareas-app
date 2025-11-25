import { useState } from "react";
import uuid from "react-native-uuid";

type Task = {
  id: string;
  text: string;
  completed: boolean;
};

export default function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string) => {
    const newTask: Task = {
      id: String(uuid.v4()),
      text,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return { tasks, addTask, toggleTask, deleteTask, setTasks };
}

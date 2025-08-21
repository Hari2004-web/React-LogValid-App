import { createContext, useContext, useState } from "react";
import axios from "axios";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  // Add task
  const addTask = async (taskText) => {
    try {
      const res = await axios.post("https://jsonplaceholder.typicode.com/posts", {
        title: taskText,
        body: taskText,
        userId: 1,
      });
      setTasks((prev) => [...prev, res.data]);
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

//   // Update/Edit task
//   const updateTask = async (id, newTitle) => {
//     try {
//       const res = await axios.put(`https://jsonplaceholder.typicode.com/posts/${id}`, {
//         title: newTitle,
//         body: newTitle,
//         userId: 1,
//       });
//       setTasks((prev) =>
//         prev.map((t) => (t.id === id ? { ...t, title: res.data.title } : t))
//       );
//     } catch (err) {
//       console.error("Error updating task:", err);
//     }
//   };

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);

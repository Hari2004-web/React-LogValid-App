import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TodoPage() {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const { tasks, addTask, deleteTask, updateTask } = useTasks();

  const handleAdd = () => {
    if (input.trim() === "") return;
    addTask(input);
    setInput("");
  };

//   const handleEdit = (task) => {
//     setEditId(task.id);
//     setEditText(task.title);
//   };

  const handleSave = (id) => {
    if (editText.trim() === "") return;
    updateTask(id, editText);
    setEditId(null);
    setEditText("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Todo List</h2>

      {/* Input to add new task */}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
        style={{ padding: "8px", width: "250px" }}
      />
      <button onClick={handleAdd} style={{ marginLeft: "8px" }}>
        Add Task
      </button>

      {/* Todo List */}
      <ul style={{ marginTop: "20px", listStyle: "none", padding: 0 }}>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              margin: "10px 0",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              maxWidth: "400px",
              marginInline: "auto",
            }}
          >
            {editId === t.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={{ flex: 1, marginRight: "8px", padding: "6px" }}
                />
                <button onClick={() => handleSave(t.id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span>{t.title}</span>
                <div>
                  {/* <button onClick={() => handleEdit(t)} style={{ marginRight: "8px" }}>
                    Edit
                  </button> */}
                  <button onClick={() => deleteTask(t.id)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoPage;

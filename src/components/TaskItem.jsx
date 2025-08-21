import React from "react";

function TaskItem({ task, onToggle }) {
  return (
    <li style={{ textDecoration: task.done ? "line-through" : "none" }}>
      {task.text}
      <button onClick={() => onToggle(task.id)} style={{ marginLeft: "10px" }}>
        {task.done ? "Undo" : "Done"}
      </button>
    </li>
  );
}

export default TaskItem;

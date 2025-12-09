// src/components/TodoItem.js
import React, { useState } from "react";
import "../styles/TodoItem.css";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggle = async () => {
    try {
      await onToggle(todo.id, { completed: !todo.completed });
    } catch (err) {
      console.error("Failed to toggle todo:", err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      setIsDeleting(true);
      try {
        await onDelete(todo.id);
      } catch (err) {
        console.error("Failed to delete todo:", err);
        setIsDeleting(false);
      }
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        disabled={isDeleting}
      />
      <div className="todo-content">
        <h3>{todo.title}</h3>
        {todo.description && <p>{todo.description}</p>}
      </div>
      <button
        className="delete-btn"
        onClick={handleDelete}
        disabled={isDeleting}
        aria-label="Delete todo"
      >
        {isDeleting ? "..." : "✕"}
      </button>
    </li>
  );
};

export default TodoItem;

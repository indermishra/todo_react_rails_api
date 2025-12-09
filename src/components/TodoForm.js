// src/components/TodoForm.js
import React, { useState } from "react";
import "../styles/TodoForm.css";

const TodoForm = ({ onAddTodo }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await onAddTodo(title, description);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err.message || "Failed to add todo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2>Add New Todo</h2>
      {error && <div className="error-message">{error}</div>}
      <input
        type="text"
        placeholder="Todo title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={loading}
      />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={loading}
      />
          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Todo"}
          </button>
    </form>
  );
};

export default TodoForm;

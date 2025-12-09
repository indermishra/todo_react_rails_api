// src/components/TodoList.js
import React from "react";
import TodoItem from "./TodoItem";
import "../styles/TodoList.css";

const TodoList = ({ todos, onToggleTodo, onDeleteTodo, loading }) => {
  if (loading) {
    return <div className="loading">Loading todos...</div>;
  }

  if (todos.length === 0) {
    return <div className="empty-state">No todos yet. Add one to get started!</div>;
  }

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="todo-list-container">
      <div className="todo-stats">
        <p>
          {completedCount} of {todos.length} completed
        </p>
      </div>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggleTodo}
            onDelete={onDeleteTodo}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;

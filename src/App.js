import React, { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';
import { getTodos, createTodo, updateTodo, deleteTodo } from './api';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const data = await getTodos();
        setTodos(data || []);
      } catch (err) {
        console.error('Failed to fetch todos', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const handleAddTodo = async (title, description) => {
    const todo = await createTodo(title, description);
    // prepend new todo
    setTodos(prev => [todo, ...prev]);
    return todo;
  };

  const handleToggle = async (id, updates) => {
    const updated = await updateTodo(id, updates);
    setTodos(prev => prev.map(t => (t.id === updated.id ? updated : t)));
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="App">
      <TodoForm onAddTodo={handleAddTodo} />
      <TodoList todos={todos} onToggleTodo={handleToggle} onDeleteTodo={handleDelete} loading={loading} />
    </div>
  );
}

export default App;

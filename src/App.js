import React, { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import './App.css';
import { getTodos, createTodo, updateTodo, deleteTodo, setToken as apiSetToken } from './api';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [token, setToken] = useState(localStorage.getItem('token'));
  const [authMode, setAuthMode] = useState('signin');

  useEffect(() => {
    apiSetToken(token);
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchTodos = async () => {
      try {
        setLoading(true);
        const data = await getTodos();
        setTodos(data || []);
      } catch (err) {
        console.error('Failed to fetch todos', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, [token]);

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

  if (!token) {
    return (
      <div className="App auth">
        {authMode === 'signin' ? (
          <>
            <SignIn onSignedIn={() => setToken(localStorage.getItem('token'))} />
            <p>
              Need an account? <button onClick={() => setAuthMode('signup')}>Sign up</button>
            </p>
          </>
        ) : (
          <>
            <SignUp onSignedUp={() => setToken(localStorage.getItem('token'))} />
            <p>
              Already have an account? <button onClick={() => setAuthMode('signin')}>Sign in</button>
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="App">
      <div className="auth-bar">
        <button onClick={() => { apiSetToken(null); setToken(null); setTodos([]); }}>Sign out</button>
      </div>
      <TodoForm onAddTodo={handleAddTodo} />
      <TodoList todos={todos} onToggleTodo={handleToggle} onDeleteTodo={handleDelete} loading={loading} />
    </div>
  );
}

export default App;

// src/api.js
const BASE = "http://localhost:3000";
const TODO_URL = `${BASE}/todos`;

let token = localStorage.getItem('token') || null;

export const setToken = (t) => {
  token = t;
  if (t) localStorage.setItem('token', t);
  else localStorage.removeItem('token');
};

const authHeaders = () => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
};

export const signup = async (email, password, passwordConfirmation) => {
  const res = await fetch(`${BASE}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user: { email, password, password_confirmation: passwordConfirmation } }),
  });
  if (!res.ok) throw new Error('Failed to signup');
  return res.json();
};

export const signin = async (email, password) => {
  const res = await fetch(`${BASE}/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user: { email, password } }),
  });
  if (!res.ok) throw new Error('Failed to signin');
  return res.json();
};

export const getTodos = async () => {
  const response = await fetch(TODO_URL, { headers: authHeaders() });
  if (!response.ok) throw new Error('Failed to fetch todos');
  return response.json();
};

export const createTodo = async (title, description) => {
  const response = await fetch(TODO_URL, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ todo: { title, description, completed: false } }),
  });
  if (!response.ok) throw new Error('Failed to create todo');
  return response.json();
};

export const updateTodo = async (id, updates) => {
  const response = await fetch(`${TODO_URL}/${id}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ todo: updates }),
  });
  if (!response.ok) throw new Error('Failed to update todo');
  return response.json();
};

export const deleteTodo = async (id) => {
  const response = await fetch(`${TODO_URL}/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!response.ok) throw new Error('Failed to delete todo');
  return response.json();
};

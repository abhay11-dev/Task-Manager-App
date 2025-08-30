import React, { useState, useEffect } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (token) {
      axios.get(`${API}/tasks`, { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setTasks(res.data))
        .catch(() => setTasks([]));
    }
  }, [token]);

  const register = async () => {
    await axios.post(`${API}/auth/register`, { email, password });
    await login();
  };

  const login = async () => {
    const res = await axios.post(`${API}/auth/login`, { email, password });
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setTasks([]);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    const res = await axios.post(`${API}/tasks`, { title }, { headers: { Authorization: `Bearer ${token}` } });
    setTasks([res.data, ...tasks]);
    setTitle("");
  };

  const toggleTask = async (t) => {
    const res = await axios.put(`${API}/tasks/${t._id}`, { completed: !t.completed }, { headers: { Authorization: `Bearer ${token}` } });
    setTasks(tasks.map(x => x._id === t._id ? res.data : x));
  };

  const updateTask = async (t, newTitle) => {
    const res = await axios.put(`${API}/tasks/${t._id}`, { title: newTitle }, { headers: { Authorization: `Bearer ${token}` } });
    setTasks(tasks.map(x => x._id === t._id ? res.data : x));
  };

  const deleteTask = async (t) => {
    await axios.delete(`${API}/tasks/${t._id}`, { headers: { Authorization: `Bearer ${token}` } });
    setTasks(tasks.filter(x => x._id !== t._id));
  };

  if (!token) {
    return (
      <div className="container">
        <h1>Task Manager</h1>
        <div className="card">
          <h2>Login / Register</h2>
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <div className="row">
            <button onClick={login}>Login</button>
            <button onClick={register}>Register</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <header className="row">
        <h1>Task Manager</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="row add">
        <input placeholder="Add a new task" value={title} onChange={e => setTitle(e.target.value)} />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="list">
        {tasks.map(t => (
          <TaskItem key={t._id} task={t} onToggle={() => toggleTask(t)} onDelete={() => deleteTask(t)} onUpdate={(v) => updateTask(t, v)} />
        ))}
      </ul>
    </div>
  );
}

function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(task.title);
  return (
    <li className="item">
      <input type="checkbox" checked={task.completed} onChange={onToggle} />
      {editing ? (
        <input value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { onUpdate(val); setEditing(false); } }} />
      ) : (
        <span className={task.completed ? "done" : ""}>{task.title}</span>
      )}
      {editing ? (
        <button onClick={() => { onUpdate(val); setEditing(false); }}>Save</button>
      ) : (
        <button onClick={() => setEditing(true)}>Edit</button>
      )}
      <button onClick={onDelete}>Delete</button>
    </li>
  );
}

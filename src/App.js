import { useState, useEffect, useRef } from "react";

// ─── Palette & Theme ───────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap');

  :root {
    --bg: #0a0a0f;
    --surface: #12121a;
    --surface2: #1c1c28;
    --border: #2a2a3d;
    --accent: #7c6af7;
    --accent2: #f76a8a;
    --accent3: #6af7c8;
    --text: #e8e8f0;
    --muted: #6b6b85;
    --todo: #7c6af7;
    --inprog: #f7b96a;
    --done: #6af7c8;
    --high: #f76a8a;
    --med: #f7b96a;
    --low: #6af7c8;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Mono', monospace;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background:
      radial-gradient(ellipse 80% 40% at 10% 0%, #7c6af722 0%, transparent 60%),
      radial-gradient(ellipse 60% 30% at 90% 100%, #f76a8a18 0%, transparent 60%),
      var(--bg);
  }

  /* ─── Auth ─────────────────────────────────────────────── */
  .auth-wrap {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .auth-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 48px 40px;
    width: 100%;
    max-width: 400px;
    box-shadow: 0 40px 80px #00000060;
  }

  .auth-logo {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 4px;
  }

  .auth-logo span { color: var(--accent); }

  .auth-sub {
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 36px;
  }

  .auth-tabs {
    display: flex;
    gap: 2px;
    background: var(--surface2);
    border-radius: 10px;
    padding: 3px;
    margin-bottom: 28px;
  }

  .auth-tab {
    flex: 1;
    padding: 8px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .auth-tab.active {
    background: var(--accent);
    color: #fff;
  }

  .field {
    margin-bottom: 16px;
  }

  .field label {
    display: block;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 7px;
  }

  .field input, .field select, .field textarea {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 11px 14px;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s;
  }

  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: var(--accent);
  }

  .field textarea { resize: vertical; min-height: 80px; }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 20px;
    border: none;
    border-radius: 10px;
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.18s;
    font-weight: 400;
  }

  .btn-primary {
    background: var(--accent);
    color: #fff;
    width: 100%;
    justify-content: center;
  }

  .btn-primary:hover { background: #6a58e8; transform: translateY(-1px); }

  .btn-ghost {
    background: transparent;
    color: var(--muted);
    border: 1px solid var(--border);
  }

  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }

  .btn-danger {
    background: #f76a8a22;
    color: var(--high);
    border: 1px solid #f76a8a44;
  }

  .btn-danger:hover { background: #f76a8a33; }

  .btn-sm { padding: 6px 12px; font-size: 11px; }

  .auth-error {
    background: #f76a8a18;
    border: 1px solid #f76a8a44;
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 12px;
    color: var(--high);
    margin-bottom: 16px;
  }

  /* ─── Header ────────────────────────────────────────────── */
  .header {
    padding: 18px 28px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #0a0a0f99;
    backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .logo {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.5px;
  }

  .logo span { color: var(--accent); }

  .header-right {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .user-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 5px 14px 5px 8px;
    font-size: 12px;
  }

  .avatar {
    width: 26px; height: 26px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 600;
    color: #fff;
    font-family: 'Syne', sans-serif;
  }

  /* ─── Main layout ───────────────────────────────────────── */
  .main {
    padding: 28px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ─── Stats row ─────────────────────────────────────────── */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 28px;
  }

  @media (max-width: 700px) {
    .stats-row { grid-template-columns: repeat(2, 1fr); }
    .main { padding: 16px; }
    .header { padding: 14px 16px; }
  }

  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 18px 20px;
  }

  .stat-label {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 6px;
  }

  .stat-val {
    font-family: 'Syne', sans-serif;
    font-size: 30px;
    font-weight: 800;
    line-height: 1;
  }

  /* ─── Toolbar ───────────────────────────────────────────── */
  .toolbar {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    flex-wrap: wrap;
    align-items: center;
  }

  .search-wrap {
    flex: 1;
    min-width: 200px;
    position: relative;
  }

  .search-wrap input {
    width: 100%;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 10px 14px 10px 38px;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s;
  }

  .search-wrap input:focus { border-color: var(--accent); }

  .search-icon {
    position: absolute;
    left: 12px; top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
    font-size: 14px;
  }

  .filter-btn {
    padding: 10px 16px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.18s;
  }

  .filter-btn.active { border-color: var(--accent); color: var(--accent); background: #7c6af715; }
  .filter-btn:hover { border-color: var(--accent); color: var(--accent); }

  /* ─── Board ─────────────────────────────────────────────── */
  .board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }

  @media (max-width: 900px) {
    .board { grid-template-columns: 1fr; }
  }

  .column {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 18px;
    min-height: 300px;
  }

  .col-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .col-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .col-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
  }

  .col-count {
    font-size: 11px;
    color: var(--muted);
    background: var(--surface2);
    border-radius: 20px;
    padding: 2px 8px;
  }

  /* ─── Task Card ─────────────────────────────────────────── */
  .task-card {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px;
    margin-bottom: 10px;
    cursor: pointer;
    transition: all 0.18s;
    position: relative;
    overflow: hidden;
  }

  .task-card::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    border-radius: 3px 0 0 3px;
  }

  .task-card.high::before { background: var(--high); }
  .task-card.medium::before { background: var(--med); }
  .task-card.low::before { background: var(--low); }

  .task-card:hover {
    border-color: var(--accent);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px #00000040;
  }

  .task-title {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 6px;
    line-height: 1.3;
  }

  .task-desc {
    font-size: 11px;
    color: var(--muted);
    line-height: 1.5;
    margin-bottom: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .task-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    flex-wrap: wrap;
  }

  .tag {
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 3px 8px;
    border-radius: 6px;
    font-weight: 400;
  }

  .tag-priority-high { background: #f76a8a22; color: var(--high); }
  .tag-priority-medium { background: #f7b96a22; color: var(--med); }
  .tag-priority-low { background: #6af7c822; color: var(--low); }

  .task-date {
    font-size: 10px;
    color: var(--muted);
  }

  .task-actions {
    display: flex;
    gap: 4px;
    margin-top: 10px;
  }

  /* ─── Modal ─────────────────────────────────────────────── */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: #00000088;
    backdrop-filter: blur(6px);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    animation: fadeIn 0.18s ease;
  }

  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }

  .modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 32px;
    width: 100%;
    max-width: 480px;
    box-shadow: 0 40px 80px #00000070;
    animation: slideUp 0.22s ease;
    max-height: 90vh;
    overflow-y: auto;
  }

  @keyframes slideUp { from { transform: translateY(20px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .modal-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
  }

  .close-btn {
    width: 32px; height: 32px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    font-size: 18px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.18s;
  }

  .close-btn:hover { border-color: var(--high); color: var(--high); }

  .modal-actions {
    display: flex;
    gap: 10px;
    margin-top: 24px;
  }

  .modal-actions .btn { flex: 1; justify-content: center; }

  /* ─── Empty state ───────────────────────────────────────── */
  .empty {
    text-align: center;
    padding: 40px 20px;
    color: var(--muted);
    font-size: 12px;
  }

  .empty-icon { font-size: 32px; margin-bottom: 10px; opacity: 0.4; }

  /* ─── Toast ─────────────────────────────────────────────── */
  .toast-wrap {
    position: fixed;
    bottom: 24px; right: 24px;
    z-index: 999;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .toast {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 12px;
    display: flex;
    align-items: center;
    gap: 10px;
    animation: slideIn 0.2s ease;
    box-shadow: 0 8px 24px #00000050;
  }

  @keyframes slideIn { from { transform: translateX(20px); opacity: 0 } to { transform: translateX(0); opacity: 1 } }

  .toast.success { border-color: #6af7c844; }
  .toast.error { border-color: #f76a8a44; }

  /* ─── Progress bar ──────────────────────────────────────── */
  .progress-bar {
    height: 4px;
    background: var(--border);
    border-radius: 2px;
    margin-top: 16px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent), var(--accent3));
    border-radius: 2px;
    transition: width 0.5s ease;
  }
`;

// ─── Data Layer ────────────────────────────────────────────────────────────────
const USERS_KEY = "tm_users";
const SESSION_KEY = "tm_session";
const TASKS_KEY = "tm_tasks";

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
const getSession = () => JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
const getTasks = () => JSON.parse(localStorage.getItem(TASKS_KEY) || "[]");

const saveUsers = (u) => localStorage.setItem(USERS_KEY, JSON.stringify(u));
const saveSession = (s) => localStorage.setItem(SESSION_KEY, JSON.stringify(s));
const saveTasks = (t) => localStorage.setItem(TASKS_KEY, JSON.stringify(t));

const uid = () => Math.random().toString(36).slice(2, 10);

// ─── Toast ─────────────────────────────────────────────────────────────────────
function useToasts() {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type = "success") => {
    const id = uid();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  };
  return { toasts, add };
}

// ─── Auth Screen ───────────────────────────────────────────────────────────────
function AuthScreen({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    setErr("");
    if (!form.email || !form.password) return setErr("Email and password required.");
    const users = getUsers();
    if (tab === "login") {
      const u = users.find((u) => u.email === form.email && u.password === form.password);
      if (!u) return setErr("Invalid credentials.");
      saveSession(u);
      onLogin(u);
    } else {
      if (!form.name) return setErr("Name required.");
      if (users.find((u) => u.email === form.email)) return setErr("Email already registered.");
      const u = { id: uid(), name: form.name, email: form.email, password: form.password };
      saveUsers([...users, u]);
      saveSession(u);
      onLogin(u);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">Task<span>Flux</span></div>
        <div className="auth-sub">Work smarter · Ship faster</div>
        <div className="auth-tabs">
          {["login", "signup"].map((t) => (
            <button key={t} className={`auth-tab ${tab === t ? "active" : ""}`} onClick={() => { setTab(t); setErr(""); }}>
              {t === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>
        {err && <div className="auth-error">{err}</div>}
        {tab === "signup" && (
          <div className="field">
            <label>Name</label>
            <input placeholder="Your name" value={form.name} onChange={set("name")} />
          </div>
        )}
        <div className="field">
          <label>Email</label>
          <input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} onKeyDown={(e) => e.key === "Enter" && submit()} />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" placeholder="••••••••" value={form.password} onChange={set("password")} onKeyDown={(e) => e.key === "Enter" && submit()} />
        </div>
        <button className="btn btn-primary" onClick={submit}>
          {tab === "login" ? "→ Sign In" : "→ Create Account"}
        </button>
        {tab === "login" && (
          <div style={{ marginTop: 16, fontSize: 11, color: "var(--muted)", textAlign: "center" }}>
            Demo: register any email/password to get started
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Task Form Modal ───────────────────────────────────────────────────────────
function TaskModal({ task, onClose, onSave, userId }) {
  const isEdit = !!task?.id;
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || "medium",
    status: task?.status || "todo",
    dueDate: task?.dueDate || "",
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!form.title.trim()) return;
    const now = new Date().toISOString();
    if (isEdit) {
      onSave({ ...task, ...form, updatedAt: now });
    } else {
      onSave({ id: uid(), userId, createdAt: now, updatedAt: now, ...form });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">{isEdit ? "Edit Task" : "New Task"}</div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="field">
          <label>Title *</label>
          <input placeholder="What needs to be done?" value={form.title} onChange={set("title")} autoFocus />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea placeholder="Add details..." value={form.description} onChange={set("description")} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div className="field">
            <label>Priority</label>
            <select value={form.priority} onChange={set("priority")}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="field">
            <label>Status</label>
            <select value={form.status} onChange={set("status")}>
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label>Due Date</label>
          <input type="date" value={form.dueDate} onChange={set("dueDate")} />
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit} disabled={!form.title.trim()}>
            {isEdit ? "Save Changes" : "Create Task"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Task Card ─────────────────────────────────────────────────────────────────
function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const fmt = (d) => d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : null;
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "done";

  return (
    <div className={`task-card ${task.priority}`} onClick={() => onEdit(task)}>
      <div className="task-title">{task.title}</div>
      {task.description && <div className="task-desc">{task.description}</div>}
      <div className="task-meta">
        <span className={`tag tag-priority-${task.priority}`}>{task.priority}</span>
        {task.dueDate && (
          <span className="task-date" style={{ color: isOverdue ? "var(--high)" : "var(--muted)" }}>
            {isOverdue ? "⚠ " : "📅 "}{fmt(task.dueDate)}
          </span>
        )}
      </div>
      <div className="task-actions" onClick={(e) => e.stopPropagation()}>
        {task.status !== "todo" && (
          <button className="btn btn-ghost btn-sm" onClick={() => onStatusChange(task, task.status === "done" ? "inprogress" : "todo")}>
            ←
          </button>
        )}
        {task.status !== "done" && (
          <button className="btn btn-ghost btn-sm" onClick={() => onStatusChange(task, task.status === "todo" ? "inprogress" : "done")}>
            {task.status === "todo" ? "▶" : "✓"}
          </button>
        )}
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(task.id)}>✕</button>
      </div>
    </div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(getSession);
  const [tasks, setTasks] = useState(getTasks);
  const [modal, setModal] = useState(null); // null | { task? }
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const { toasts, add: toast } = useToasts();

  // Persist tasks
  useEffect(() => saveTasks(tasks), [tasks]);

  const myTasks = tasks.filter((t) => t.userId === user?.id);

  const filtered = myTasks.filter((t) => {
    const q = search.toLowerCase();
    const matchSearch = !q || t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q);
    const matchPriority = filterPriority === "all" || t.priority === filterPriority;
    return matchSearch && matchPriority;
  });

  const byStatus = (s) => filtered.filter((t) => t.status === s);

  const saveTask = (task) => {
    setTasks((prev) => {
      const idx = prev.findIndex((t) => t.id === task.id);
      if (idx >= 0) { const n = [...prev]; n[idx] = task; return n; }
      return [task, ...prev];
    });
    toast(task.id && tasks.find(t => t.id === task.id) ? "Task updated!" : "Task created!");
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast("Task deleted.", "error");
  };

  const statusChange = (task, newStatus) => {
    saveTask({ ...task, status: newStatus, updatedAt: new Date().toISOString() });
  };

  const logout = () => { saveSession(null); setUser(null); };

  // Stats
  const total = myTasks.length;
  const done = myTasks.filter((t) => t.status === "done").length;
  const inprog = myTasks.filter((t) => t.status === "inprogress").length;
  const overdue = myTasks.filter((t) => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "done").length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const COLUMNS = [
    { id: "todo", label: "To Do", color: "var(--todo)" },
    { id: "inprogress", label: "In Progress", color: "var(--inprog)" },
    { id: "done", label: "Done", color: "var(--done)" },
  ];

  if (!user) return (
    <>
      <style>{STYLES}</style>
      <div className="app"><AuthScreen onLogin={setUser} /></div>
    </>
  );

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <header className="header">
          <div className="logo">Task<span>Flux</span></div>
          <div className="header-right">
            <button className="btn btn-primary btn-sm" onClick={() => setModal({})}>+ New Task</button>
            <div className="user-pill">
              <div className="avatar">{user.name[0].toUpperCase()}</div>
              <span>{user.name}</span>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={logout}>Sign out</button>
          </div>
        </header>

        <main className="main">
          {/* Stats */}
          <div className="stats-row">
            {[
              { label: "Total Tasks", val: total, color: "var(--accent)" },
              { label: "In Progress", val: inprog, color: "var(--inprog)" },
              { label: "Completed", val: done, color: "var(--done)" },
              { label: "Overdue", val: overdue, color: "var(--high)" },
            ].map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-label">{s.label}</div>
                <div className="stat-val" style={{ color: s.color }}>{s.val}</div>
              </div>
            ))}
          </div>

          {/* Progress */}
          {total > 0 && (
            <div style={{ marginBottom: 20, padding: "14px 18px", background: "var(--surface)", borderRadius: 12, border: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>
                <span style={{ letterSpacing: "1.5px", textTransform: "uppercase" }}>Overall Progress</span>
                <span style={{ color: "var(--accent3)", fontWeight: 600 }}>{pct}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )}

          {/* Toolbar */}
          <div className="toolbar">
            <div className="search-wrap">
              <span className="search-icon">⌕</span>
              <input placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            {["all", "high", "medium", "low"].map((p) => (
              <button key={p} className={`filter-btn ${filterPriority === p ? "active" : ""}`} onClick={() => setFilterPriority(p)}>
                {p === "all" ? "All" : p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>

          {/* Board */}
          <div className="board">
            {COLUMNS.map((col) => {
              const colTasks = byStatus(col.id);
              return (
                <div className="column" key={col.id}>
                  <div className="col-header">
                    <div className="col-title">
                      <div className="col-dot" style={{ background: col.color }} />
                      {col.label}
                    </div>
                    <span className="col-count">{colTasks.length}</span>
                  </div>
                  {colTasks.length === 0 ? (
                    <div className="empty">
                      <div className="empty-icon">○</div>
                      No tasks here
                    </div>
                  ) : (
                    colTasks.map((t) => (
                      <TaskCard key={t.id} task={t} onEdit={(t) => setModal({ task: t })} onDelete={deleteTask} onStatusChange={statusChange} />
                    ))
                  )}
                </div>
              );
            })}
          </div>
        </main>

        {/* Modal */}
        {modal !== null && (
          <TaskModal
            task={modal.task}
            userId={user.id}
            onClose={() => setModal(null)}
            onSave={saveTask}
          />
        )}

        {/* Toasts */}
        <div className="toast-wrap">
          {toasts.map((t) => (
            <div key={t.id} className={`toast ${t.type}`}>
              <span>{t.type === "success" ? "✓" : "✕"}</span>
              {t.msg}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

import { useState, useMemo } from "react";

const initialStudents = [
  { id: 1, name: "Aryan Sharma", score: 92 },
  { id: 2, name: "Priya Mehta", score: 35 },
  { id: 3, name: "Rohan Verma", score: 67 },
  { id: 4, name: "Sneha Iyer", score: 85 },
  { id: 5, name: "Karan Patel", score: 22 },
  { id: 6, name: "Ananya Singh", score: 74 },
];

let nextId = 7;

/* ─────────────────── Header ─────────────────── */
function Header() {
  return (
    <header className="header">
      <div className="header-glow" />
      <div className="header-content">
        <div className="logo-mark">◈</div>
        <div>
          <h1 className="title">SCOREBOARD</h1>
          <p className="subtitle">Student Performance Dashboard</p>
        </div>
      </div>
    </header>
  );
}

/* ─────────────────── Stats ─────────────────── */
function StatsSection({ students }) {
  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg =
    total === 0
      ? 0
      : Math.round(students.reduce((a, s) => a + s.score, 0) / total);

  const cards = [
    { label: "Total Students", value: total, accent: "#cc0000", icon: "◉" },
    { label: "Passed", value: passed, accent: "#e63535", icon: "✓" },
    {
      label: "Average Score",
      value: `${avg}%`,
      accent: "#ff4444",
      icon: "◎",
    },
  ];

  return (
    <div className="stats-grid">
      {cards.map((c) => (
        <div key={c.label} className="stat-card" style={{ "--accent": c.accent }}>
          <span className="stat-icon">{c.icon}</span>
          <span className="stat-value">{c.value}</span>
          <span className="stat-label">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────── StudentRow ─────────────────── */
function StudentRow({ student, onScoreChange, onDelete, rank }) {
  const [inputVal, setInputVal] = useState(student.score);
  const [shake, setShake] = useState(false);
  const isPass = student.score >= 40;
  const isTopper = student.score > 80;

  function handleChange(e) {
    const raw = e.target.value;
    setInputVal(raw);
    const n = Number(raw);
    if (raw === "" || isNaN(n) || n < 0 || n > 100) return;
    onScoreChange(student.id, n);
  }

  function handleBlur() {
    const n = Number(inputVal);
    if (inputVal === "" || isNaN(n) || n < 0 || n > 100) {
      alert("⚠️ Score must be between 0 and 100!");
      setInputVal(student.score);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  }

  return (
    <tr className={`row ${isTopper ? "row--topper" : ""} ${shake ? "shake" : ""}`}>
      <td className="td td-rank">
        {isTopper ? <span className="trophy">🏆</span> : <span className="rank-num">{rank}</span>}
      </td>
      <td className="td td-name">
        <span className="name-text">{student.name}</span>
        {isTopper && <span className="topper-badge">TOP</span>}
      </td>
      <td className="td td-score">
        <input
          className="score-input"
          type="number"
          min="0"
          max="100"
          value={inputVal}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </td>
      <td className="td td-status">
        <span className={`status-badge ${isPass ? "badge--pass" : "badge--fail"}`}>
          <span className="badge-dot" />
          {isPass ? "PASS" : "FAIL"}
        </span>
      </td>
      <td className="td td-action">
        <button className="delete-btn" onClick={() => onDelete(student.id)} title="Delete">
          ✕
        </button>
      </td>
    </tr>
  );
}

/* ─────────────────── StudentTable ─────────────────── */
function StudentTable({ students, onScoreChange, onDelete, sortDesc, onToggleSort }) {
  const sorted = useMemo(
    () =>
      sortDesc ? [...students].sort((a, b) => b.score - a.score) : students,
    [students, sortDesc]
  );

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th className="th">#</th>
            <th className="th">Name</th>
            <th className="th th-score">
              Score
              <button className="sort-btn" onClick={onToggleSort} title="Sort by score">
                {sortDesc ? "▼" : "▲"}
              </button>
            </th>
            <th className="th">Status</th>
            <th className="th">Action</th>
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={5} className="empty-row">No students found.</td>
            </tr>
          ) : (
            sorted.map((s, i) => (
              <StudentRow
                key={s.id}
                student={s}
                rank={i + 1}
                onScoreChange={onScoreChange}
                onDelete={onDelete}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ─────────────────── AddStudentForm ─────────────────── */
function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  function handleSubmit() {
    if (!name.trim()) { alert("⚠️ Please enter a student name!"); return; }
    const n = Number(score);
    if (score === "" || isNaN(n) || n < 0 || n > 100) {
      alert("⚠️ Score must be between 0 and 100!");
      return;
    }
    onAdd(name.trim(), n);
    setName("");
    setScore("");
  }

  return (
    <div className="form-card">
      <h2 className="form-title">⊕ Add Student</h2>
      <div className="form-row">
        <input
          className="form-input"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <input
          className="form-input form-input--score"
          placeholder="Score (0–100)"
          type="number"
          min="0"
          max="100"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <button className="add-btn" onClick={handleSubmit}>
          ADD
        </button>
      </div>
    </div>
  );
}

/* ─────────────────── App ─────────────────── */
export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [sortDesc, setSortDesc] = useState(false);

  const filtered = useMemo(
    () =>
      students.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      ),
    [students, search]
  );

  function handleScoreChange(id, newScore) {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
  }

  function handleDelete(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  function handleAdd(name, score) {
    setStudents((prev) => [...prev, { id: nextId++, name, score }]);
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <Header />
        <main className="main">
          <StatsSection students={students} />

          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              placeholder="Search students by name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <StudentTable
            students={filtered}
            onScoreChange={handleScoreChange}
            onDelete={handleDelete}
            sortDesc={sortDesc}
            onToggleSort={() => setSortDesc((p) => !p)}
          />

          <AddStudentForm onAdd={handleAdd} />
        </main>
      </div>
    </>
  );
}

/* ─────────────────── CSS ─────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #ffffff;
    --surface: #fff5f5;
    --surface2: #ffe0e0;
    --border: rgba(220,0,0,0.18);
    --cyan: #cc0000;
    --green: #b30000;
    --pink: #ff4444;
    --red: #cc0000;
    --text: #2a0000;
    --muted: #aa5555;
    --font-display: 'Orbitron', monospace;
    --font-mono: 'Share Tech Mono', monospace;
    --radius: 8px;
    --glow-cyan: 0 0 12px rgba(200,0,0,0.35);
    --glow-green: 0 0 12px rgba(180,0,0,0.35);
    --glow-pink: 0 0 12px rgba(255,60,60,0.35);
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-mono); }

  .app { min-height: 100vh; background:
    radial-gradient(ellipse at 20% 0%, rgba(220,0,0,0.06) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 100%, rgba(255,80,80,0.06) 0%, transparent 60%),
    var(--bg);
  }

  /* Header */
  .header {
    position: relative;
    padding: 2rem 2.5rem 1.5rem;
    border-bottom: 1px solid var(--border);
    overflow: hidden;
  }
  .header-glow {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(220,0,0,0.06) 0%, transparent 50%);
    pointer-events: none;
  }
  .header-content {
    display: flex; align-items: center; gap: 1.2rem;
    position: relative;
  }
  .logo-mark {
    font-size: 2.5rem; color: var(--cyan);
    text-shadow: var(--glow-cyan);
    animation: pulse 3s ease-in-out infinite;
  }
  .title {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 4vw, 2.6rem);
    font-weight: 900;
    letter-spacing: 0.25em;
    background: linear-gradient(90deg, #cc0000, #ff4444);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    text-shadow: none;
  }
  .subtitle {
    font-size: 0.7rem; letter-spacing: 0.3em;
    color: var(--muted); text-transform: uppercase; margin-top: 2px;
  }

  /* Main */
  .main { max-width: 960px; margin: 0 auto; padding: 2rem 1.2rem 4rem; }

  /* Stats */
  .stats-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;
    margin-bottom: 2rem;
  }
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-top: 2px solid var(--accent, var(--cyan));
    border-radius: var(--radius);
    padding: 1.2rem 1rem;
    display: flex; flex-direction: column; align-items: center; gap: 0.4rem;
    position: relative; overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .stat-card::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, transparent 70%);
    pointer-events: none;
  }
  .stat-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.4), 0 0 16px color-mix(in srgb, var(--accent) 25%, transparent);
  }
  .stat-icon { font-size: 1.3rem; color: var(--accent); }
  .stat-value {
    font-family: var(--font-display); font-size: 2rem; font-weight: 700;
    color: var(--accent);
    text-shadow: 0 0 16px color-mix(in srgb, var(--accent) 60%, transparent);
  }
  .stat-label { font-size: 0.65rem; letter-spacing: 0.2em; color: var(--muted); text-transform: uppercase; }

  /* Search */
  .search-wrap {
    display: flex; align-items: center; gap: 0.6rem;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 0.6rem 1rem;
    margin-bottom: 1.2rem;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .search-wrap:focus-within {
    border-color: var(--cyan);
    box-shadow: var(--glow-cyan);
  }
  .search-icon { color: var(--muted); font-size: 1.1rem; }
  .search-input {
    flex: 1; background: none; border: none; outline: none;
    color: var(--text); font-family: var(--font-mono); font-size: 0.9rem;
  }
  .search-input::placeholder { color: var(--muted); }

  /* Table */
  .table-wrap {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden; overflow-x: auto;
    margin-bottom: 1.5rem;
  }
  .table { width: 100%; border-collapse: collapse; }

  .th {
    background: var(--surface2);
    padding: 0.75rem 1rem;
    text-align: left;
    font-family: var(--font-display);
    font-size: 0.6rem;
    letter-spacing: 0.2em;
    color: var(--cyan);
    border-bottom: 1px solid var(--border);
    white-space: nowrap;
  }
  .th-score { display: flex; align-items: center; gap: 0.5rem; }

  .sort-btn {
    background: none; border: 1px solid var(--border);
    color: var(--cyan); cursor: pointer; border-radius: 4px;
    padding: 0 6px; font-size: 0.65rem; line-height: 1.6;
    transition: background 0.2s, box-shadow 0.2s;
  }
  .sort-btn:hover { background: rgba(200,0,0,0.1); box-shadow: var(--glow-cyan); }

  .row {
    border-bottom: 1px solid rgba(200,0,0,0.08);
    transition: background 0.18s;
  }
  .row:hover { background: rgba(220,0,0,0.04); }
  .row--topper { background: rgba(220,0,0,0.04); }
  .row--topper:hover { background: rgba(220,0,0,0.08); }

  .td {
    padding: 0.7rem 1rem;
    vertical-align: middle;
    font-size: 0.88rem;
  }
  .td-rank { color: var(--muted); width: 48px; text-align: center; }
  .trophy { font-size: 1.1rem; }
  .rank-num { color: var(--muted); }

  .name-text { color: var(--text); }
  .topper-badge {
    margin-left: 8px;
    background: #cc0000;
    color: #fff;
    font-size: 0.55rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    padding: 1px 5px;
    border-radius: 3px;
    vertical-align: middle;
  }

  .score-input {
    background: #fff0f0;
    border: 1px solid var(--border);
    color: var(--cyan);
    font-family: var(--font-mono);
    font-size: 0.9rem;
    padding: 0.3rem 0.5rem;
    border-radius: 5px;
    width: 72px;
    text-align: center;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
    -moz-appearance: textfield;
  }
  .score-input::-webkit-outer-spin-button,
  .score-input::-webkit-inner-spin-button { -webkit-appearance: none; }
  .score-input:focus { border-color: var(--cyan); box-shadow: var(--glow-cyan); }

  .status-badge {
    display: inline-flex; align-items: center; gap: 5px;
    font-family: var(--font-display); font-size: 0.6rem; letter-spacing: 0.1em;
    padding: 3px 10px; border-radius: 20px;
    font-weight: 700;
  }
  .badge-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 6px currentColor;
    animation: blink 2s ease-in-out infinite;
  }
  .badge--pass {
    color: #007700;
    background: rgba(0,140,0,0.08);
    border: 1px solid rgba(0,140,0,0.3);
  }
  .badge--fail {
    color: #cc0000;
    background: rgba(200,0,0,0.08);
    border: 1px solid rgba(200,0,0,0.3);
  }

  .delete-btn {
    background: none; border: 1px solid rgba(255,60,90,0.3);
    color: var(--red); cursor: pointer; border-radius: 5px;
    width: 28px; height: 28px; font-size: 0.8rem;
    display: inline-flex; align-items: center; justify-content: center;
    transition: background 0.18s, box-shadow 0.18s, transform 0.15s;
  }
  .delete-btn:hover {
    background: rgba(255,60,90,0.15);
    box-shadow: 0 0 10px rgba(255,60,90,0.4);
    transform: scale(1.1);
  }

  .empty-row { text-align: center; padding: 2.5rem; color: var(--muted); font-size: 0.85rem; }

  /* Add Form */
  .form-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.5rem;
  }
  .form-title {
    font-family: var(--font-display);
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    color: var(--cyan);
    margin-bottom: 1rem;
  }
  .form-row {
    display: flex; gap: 0.75rem; flex-wrap: wrap;
  }
  .form-input {
    flex: 1; min-width: 140px;
    background: #fff0f0; border: 1px solid var(--border);
    color: var(--text); font-family: var(--font-mono); font-size: 0.9rem;
    padding: 0.6rem 0.9rem; border-radius: var(--radius);
    outline: none; transition: border-color 0.2s, box-shadow 0.2s;
    -moz-appearance: textfield;
  }
  .form-input::-webkit-outer-spin-button,
  .form-input::-webkit-inner-spin-button { -webkit-appearance: none; }
  .form-input:focus { border-color: var(--cyan); box-shadow: var(--glow-cyan); }
  .form-input::placeholder { color: var(--muted); }
  .form-input--score { max-width: 140px; }

  .add-btn {
    background: #cc0000; color: #fff;
    border: none; border-radius: var(--radius);
    font-family: var(--font-display); font-size: 0.7rem; font-weight: 700;
    letter-spacing: 0.15em; padding: 0.6rem 1.4rem;
    cursor: pointer; transition: box-shadow 0.2s, transform 0.15s, filter 0.2s;
  }
  .add-btn:hover {
    box-shadow: var(--glow-cyan), 0 4px 16px rgba(200,0,0,0.3);
    transform: translateY(-1px);
    filter: brightness(1.1);
  }
  .add-btn:active { transform: translateY(0); }

  /* Animations */
  @keyframes pulse {
    0%, 100% { text-shadow: 0 0 8px rgba(200,0,0,0.4); }
    50% { text-shadow: 0 0 24px rgba(200,0,0,0.8); }
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-6px); }
    40%, 80% { transform: translateX(6px); }
  }
  .shake { animation: shake 0.45s ease; }

  /* Responsive */
  @media (max-width: 600px) {
    .stats-grid { grid-template-columns: 1fr 1fr; }
    .stats-grid .stat-card:last-child { grid-column: 1 / -1; }
    .header { padding: 1.2rem; }
    .main { padding: 1rem 0.75rem 3rem; }
    .form-input--score { max-width: 100%; }
    .add-btn { width: 100%; justify-content: center; }
  }
`;

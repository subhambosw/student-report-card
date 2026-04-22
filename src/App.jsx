import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #0d0f14;
    color: #e8eaf0;
    min-height: 100vh;
  }

  .app-wrapper {
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem 1.5rem 4rem;
  }

  /* ── Header ── */
  .app-header {
    text-align: center;
    margin-bottom: 2.5rem;
  }
  .app-header .tag {
    display: inline-block;
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #7fd8be;
    border: 1px solid #1e4d3d;
    background: #0e2820;
    border-radius: 50px;
    padding: 4px 14px;
    margin-bottom: 1rem;
  }
  .app-header h1 {
    font-family: 'Space Grotesk', sans-serif;
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #f0f2f8;
    line-height: 1.15;
  }
  .app-header h1 span {
    color: #7fd8be;
  }
  .app-header p {
    margin-top: 0.6rem;
    font-size: 14px;
    color: #6b7280;
  }

  /* ── Stats bar ── */
  .stats-bar {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 12px;
    margin-bottom: 2rem;
  }
  .stat-card {
    background: #13161e;
    border: 1px solid #1e2230;
    border-radius: 12px;
    padding: 1rem 1.25rem;
    text-align: center;
  }
  .stat-card .val {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.7rem;
    font-weight: 700;
    color: #f0f2f8;
    line-height: 1;
  }
  .stat-card .lbl {
    font-size: 12px;
    color: #6b7280;
    margin-top: 4px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .stat-card.pass .val { color: #7fd8be; }
  .stat-card.fail .val { color: #f28b7d; }

  /* ── Add Student Form ── */
  .form-section {
    background: #13161e;
    border: 1px solid #1e2230;
    border-radius: 14px;
    padding: 1.5rem;
    margin-bottom: 2rem;
  }
  .form-section h2 {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1rem;
    font-weight: 600;
    color: #c9ccd6;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .form-section h2::before {
    content: '';
    display: inline-block;
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #7fd8be;
  }
  .form-row {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }
  .form-row input {
    flex: 1;
    min-width: 140px;
    background: #0d0f14;
    border: 1px solid #2a2e3d;
    border-radius: 8px;
    color: #e8eaf0;
    padding: 0.6rem 1rem;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border-color 0.15s;
  }
  .form-row input:focus { border-color: #7fd8be; }
  .form-row input::placeholder { color: #3d4155; }
  .form-row button {
    background: #7fd8be;
    color: #0a2820;
    border: none;
    border-radius: 8px;
    padding: 0.6rem 1.4rem;
    font-size: 14px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: background 0.15s, transform 0.1s;
    white-space: nowrap;
  }
  .form-row button:hover { background: #9be8ce; }
  .form-row button:active { transform: scale(0.97); }
  .form-error {
    color: #f28b7d;
    font-size: 12px;
    margin-top: 8px;
  }

  /* ── Table ── */
  .table-section {
    background: #13161e;
    border: 1px solid #1e2230;
    border-radius: 14px;
    overflow: hidden;
  }
  .table-header {
    padding: 1.1rem 1.5rem;
    border-bottom: 1px solid #1e2230;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .table-header h2 {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1rem;
    font-weight: 600;
    color: #c9ccd6;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .table-header h2::before {
    content: '';
    display: inline-block;
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #8b9cf4;
  }
  .count-badge {
    background: #1e2230;
    color: #6b7280;
    border-radius: 50px;
    padding: 2px 10px;
    font-size: 12px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  thead tr {
    background: #0f1219;
  }
  thead th {
    text-align: left;
    padding: 0.7rem 1.5rem;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #4a5068;
    font-weight: 500;
  }
  tbody tr {
    border-top: 1px solid #1a1d28;
    transition: background 0.1s;
  }
  tbody tr:hover { background: #161922; }
  td {
    padding: 0.85rem 1.5rem;
    font-size: 14px;
    color: #c9ccd6;
  }
  .student-name {
    font-weight: 500;
    color: #e8eaf0;
  }
  .avatar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px; height: 30px;
    border-radius: 50%;
    background: #1a1f30;
    font-size: 12px;
    font-weight: 600;
    color: #8b9cf4;
    margin-right: 10px;
    border: 1px solid #2a2e3d;
    vertical-align: middle;
  }
  .score-input {
    background: #0d0f14;
    border: 1px solid #2a2e3d;
    border-radius: 6px;
    color: #e8eaf0;
    padding: 4px 10px;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    width: 80px;
    outline: none;
    transition: border-color 0.15s;
  }
  .score-input:focus { border-color: #8b9cf4; }
  .badge {
    display: inline-block;
    border-radius: 50px;
    padding: 3px 12px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
  }
  .badge.pass {
    background: #0e2820;
    color: #7fd8be;
    border: 1px solid #1e4d3d;
  }
  .badge.fail {
    background: #2a1212;
    color: #f28b7d;
    border: 1px solid #4d1e1e;
  }
  .delete-btn {
    background: transparent;
    border: 1px solid #2a2e3d;
    border-radius: 6px;
    color: #4a5068;
    padding: 4px 10px;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s;
    font-family: 'DM Sans', sans-serif;
  }
  .delete-btn:hover { border-color: #f28b7d; color: #f28b7d; background: #2a1212; }

  .empty-state {
    text-align: center;
    padding: 3rem;
    color: #3d4155;
    font-size: 14px;
  }
`;

const INITIAL_STUDENTS = [
  { id: 1, name: "Aarav Sharma", score: 78 },
  { id: 2, name: "Priya Nair", score: 35 },
  { id: 3, name: "Rohan Mehta", score: 91 },
  { id: 4, name: "Sneha Patel", score: 45 },
  { id: 5, name: "Kiran Rao", score: 22 },
];

// ── Header Component ──────────────────────────────────────────
function Header({ total, passing, failing }) {
  return (
    <header className="app-header">
      <div className="tag">Web Dev II · Lab 3</div>
      <h1>Student <span>Report Card</span></h1>
      <p>Track, manage, and update student scores in real time</p>
    </header>
  );
}

// ── StudentRow Component ──────────────────────────────────────
function StudentRow({ student, onScoreChange, onDelete }) {
  const isPass = student.score >= 40;
  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <tr>
      <td className="student-name">
        <span className="avatar">{initials}</span>
        {student.name}
      </td>
      <td>
        <input
          className="score-input"
          type="number"
          min="0"
          max="100"
          value={student.score}
          onChange={(e) => onScoreChange(student.id, e.target.value)}
        />
      </td>
      <td>
        <span className={`badge ${isPass ? "pass" : "fail"}`}>
          {isPass ? "Pass" : "Fail"}
        </span>
      </td>
      <td>
        <button className="delete-btn" onClick={() => onDelete(student.id)}>
          Remove
        </button>
      </td>
    </tr>
  );
}

// ── StudentTable Component ────────────────────────────────────
function StudentTable({ students, onScoreChange, onDelete }) {
  return (
    <div className="table-section">
      <div className="table-header">
        <h2>Student Records</h2>
        <span className="count-badge">{students.length} students</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Score / 100</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan={4}>
                <div className="empty-state">No students yet. Add one above.</div>
              </td>
            </tr>
          ) : (
            students.map((s) => (
              <StudentRow
                key={s.id}
                student={s}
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

// ── AddStudentForm Component ──────────────────────────────────
function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) { setError("Please enter a student name."); return; }
    const s = Number(score);
    if (score === "" || isNaN(s) || s < 0 || s > 100) {
      setError("Score must be a number between 0 and 100.");
      return;
    }
    onAdd(name.trim(), s);
    setName("");
    setScore("");
    setError("");
  };

  return (
    <div className="form-section">
      <h2>Add New Student</h2>
      <div className="form-row">
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <input
          type="number"
          placeholder="Score (0–100)"
          value={score}
          min="0"
          max="100"
          onChange={(e) => { setScore(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <button onClick={handleSubmit}>+ Add Student</button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

// ── App (Parent Component) ────────────────────────────────────
export default function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [nextId, setNextId] = useState(INITIAL_STUDENTS.length + 1);

  const passing = students.filter((s) => s.score >= 40).length;
  const failing = students.length - passing;
  const avg =
    students.length > 0
      ? Math.round(students.reduce((a, s) => a + s.score, 0) / students.length)
      : 0;

  const handleScoreChange = (id, val) => {
    const num = Math.min(100, Math.max(0, Number(val)));
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: isNaN(num) ? 0 : num } : s))
    );
  };

  const handleAdd = (name, score) => {
    setStudents((prev) => [...prev, { id: nextId, name, score }]);
    setNextId((n) => n + 1);
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app-wrapper">
        <Header />

        <div className="stats-bar">
          <div className="stat-card">
            <div className="val">{students.length}</div>
            <div className="lbl">Total</div>
          </div>
          <div className="stat-card pass">
            <div className="val">{passing}</div>
            <div className="lbl">Passing</div>
          </div>
          <div className="stat-card fail">
            <div className="val">{failing}</div>
            <div className="lbl">Failing</div>
          </div>
          <div className="stat-card">
            <div className="val">{avg}</div>
            <div className="lbl">Avg Score</div>
          </div>
        </div>

        <AddStudentForm onAdd={handleAdd} />

        <StudentTable
          students={students}
          onScoreChange={handleScoreChange}
          onDelete={handleDelete}
        />
      </div>
    </>
  );
}

import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", score: 75 },
    { id: 2, name: "Riya", score: 35 },
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editScore, setEditScore] = useState("");

  const updateScore = (id, newScore) => {
    setStudents(students.map((s) =>
      s.id === id ? { ...s, score: Number(newScore) } : s
    ));
  };

  const addStudent = (name, score) => {
    const newStudent = { id: Date.now(), name, score: Number(score) };
    setStudents([...students, newStudent]);
  };

  const startEdit = (id, currentScore) => {
    setEditingId(id);
    setEditScore(String(currentScore));
  };

  const saveEdit = (id) => {
    const val = Number(editScore);
    if (editScore === "" || isNaN(val)) return;
    updateScore(id, val);
    setEditingId(null);
    setEditScore("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditScore("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
    if (editingId === id) cancelEdit();
  };

  const total  = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg    = total === 0
    ? "—"
    : (students.reduce((a, s) => a + s.score, 0) / total).toFixed(1);

  return (
    <div className="container">
      <Header />

      {/* Stats strip */}
      <div className="stats-strip">
        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Passed</div>
          <div className="stat-value green">{passed}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg Score</div>
          <div className="stat-value blue">{avg}</div>
        </div>
      </div>

      <div className="main-grid">
        <AddStudentForm addStudent={addStudent} />
        <StudentTable
          students={students}
          updateScore={updateScore}
          editingId={editingId}
          editScore={editScore}
          setEditScore={setEditScore}
          startEdit={startEdit}
          saveEdit={saveEdit}
          cancelEdit={cancelEdit}
          deleteStudent={deleteStudent}
        />
      </div>
    </div>
  );
}

export default App;
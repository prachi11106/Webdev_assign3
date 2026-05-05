import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !score) return;

    addStudent(name, score);
    setName("");
    setScore("");
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-header-icon">➕</div>
        <span className="card-title">Add New Student</span>
      </div>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-field">
          <label className="form-label">Full Name</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Priya Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label">Score</label>
          <input
            className="form-input"
            type="number"
            placeholder="0 – 100"
            value={score}
            onChange={(e) => setScore(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-add">
          <span className="btn-icon">＋</span>
          Add Student
        </button>
      </form>
    </div>
  );
}

export default AddStudentForm;
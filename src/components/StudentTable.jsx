import StudentRow from "./StudentRow";

function StudentTable({
  students,
  updateScore,
  editingId,
  editScore,
  setEditScore,
  startEdit,
  saveEdit,
  cancelEdit,
  deleteStudent,
}) {
  const maxScore = students.length > 0 ? Math.max(...students.map((s) => s.score)) : null;

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-header-icon">📋</div>
        <span className="card-title">Student Records — {students.length} enrolled</span>
      </div>
      <div className="table-wrap">
        {students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            No students yet. Add one above!
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Score</th>
                <th>Status</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  isTopScorer={students.length > 1 && student.score === maxScore}
                  isEditing={editingId === student.id}
                  editScore={editScore}
                  setEditScore={setEditScore}
                  startEdit={startEdit}
                  saveEdit={saveEdit}
                  cancelEdit={cancelEdit}
                  deleteStudent={deleteStudent}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default StudentTable;
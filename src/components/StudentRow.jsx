function StudentRow({
  student,
  isTopScorer,
  isEditing,
  editScore,
  setEditScore,
  startEdit,
  saveEdit,
  cancelEdit,
  deleteStudent,
}) {
  const status = student.score >= 40 ? "Pass" : "Fail";
  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") saveEdit(student.id);
    if (e.key === "Escape") cancelEdit();
  };

  return (
    <tr className={isTopScorer ? "top-scorer" : ""}>
      {/* Name */}
      <td>
        <div className="name-cell">
          <div className="avatar">{initials}</div>
          <span className="name-text">
            {student.name}
            {isTopScorer && <span className="top-badge">🏆 Top</span>}
          </span>
        </div>
      </td>

      {/* Score — static or editable */}
      <td>
        {isEditing ? (
          <input
            className="score-input"
            type="number"
            value={editScore}
            autoFocus
            onChange={(e) => setEditScore(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <span className="score-display">{student.score}</span>
        )}
      </td>

      {/* Status badge */}
      <td>
        <span className={`badge ${status === "Pass" ? "badge-pass" : "badge-fail"}`}>
          <span className="badge-dot" />
          {status}
        </span>
      </td>

      {/* Actions */}
      <td>
        <div className="actions">
          {isEditing ? (
            <>
              <button
                className="btn-icon save"
                title="Save"
                onClick={() => saveEdit(student.id)}
              >
                ✓
              </button>
              <button
                className="btn-icon cancel"
                title="Cancel"
                onClick={cancelEdit}
              >
                ✕
              </button>
            </>
          ) : (
            <>
              <button
                className="btn-icon edit"
                title="Edit score"
                onClick={() => startEdit(student.id, student.score)}
              >
                ✏
              </button>
              <button
                className="btn-icon delete"
                title="Delete student"
                onClick={() => deleteStudent(student.id)}
              >
                🗑
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;
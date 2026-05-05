function Header() {
  return (
    <div className="header-wrap">
      <div className="header-eyebrow">Academic Dashboard</div>
      <h1 className="title">
        <span className="title-icon">🎓</span>
        <span className="title-text">
          Student <em>Scoreboard</em>
        </span>
      </h1>
      <p className="header-sub">Track performance, manage scores, and monitor progress.</p>
    </div>
  );
}

export default Header;
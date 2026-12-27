function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <a href="/" className="brand">
          <div className="brand-icon">F</div>
          <span>FileSure</span>
        </a>

        <nav className="navigation">
          <a href="#checker">Checker</a>
          <a href="#about">About</a>
          <a href="#footer">Contact</a>
        </nav>

        <div className="header-label">
          CIN & LLPIN TOOLS
        </div>

      </div>
    </header>
  );
}

export default Header;
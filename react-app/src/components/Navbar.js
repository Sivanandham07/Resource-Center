import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>📚 NoteShare</h2>

      <div className="links">
        <a href="/">Home</a>
        <a href="/">Upload</a>
        <a href="/">About</a>
      </div>
    </nav>
  );
}
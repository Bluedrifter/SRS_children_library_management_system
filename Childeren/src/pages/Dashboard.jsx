import { useLibrary } from "../state/LibraryContext.jsx";

export default function Dashboard() {
  const { books, children, borrowings } = useLibrary();

  const active = borrowings.filter((b) => !b.returnDate);
  const overdue = active.filter(
    (b) => new Date(b.dueDate) < new Date()
  );

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      
      {/* HERO */}
      <div className="card">
        <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>
          Welcome back 👋
        </h1>
        <p style={{ opacity: 0.85 }}>
          Manage children reading, borrowing and fines easily.
        </p>
      </div>

      {/* STATS GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        <div className="card">
          <h4>Books</h4>
          <h2>{books.length}</h2>
        </div>

        <div className="card">
          <h4>Children</h4>
          <h2>{children.length}</h2>
        </div>

        <div className="card">
          <h4>Active Borrowings</h4>
          <h2>{active.length}</h2>
        </div>

        <div className="card">
          <h4>Overdue Books</h4>
          <h2>{overdue.length}</h2>
        </div>
      </div>

      {/* INFO */}
      <div className="card">
        <h3>System overview</h3>
        <p style={{ opacity: 0.85 }}>
          This dashboard gives parents and administrators a clear overview
          of reading activity, overdue books, and engagement trends.
        </p>
      </div>
    </div>
  );
}

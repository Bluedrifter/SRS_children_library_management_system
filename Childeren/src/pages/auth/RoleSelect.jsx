import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();

  const goToLogin = (role) => {
    navigate("/login", { state: { role } });
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <div className="card" style={{ width: "420px", textAlign: "center" }}>
        <h2>Select Role</h2>

        <div style={{ display: "grid", gap: "12px", marginTop: "20px" }}>
          <button className="btn" onClick={() => goToLogin("admin")}>
            👑 Continue as Admin
          </button>

          <button className="btn" onClick={() => goToLogin("librarian")}>
            📚 Continue as Librarian
          </button>

          <button className="btn" onClick={() => goToLogin("parent")}>
            👨‍👩‍👧 Continue as Parent
          </button>
        </div>
      </div>
    </div>
  );
}

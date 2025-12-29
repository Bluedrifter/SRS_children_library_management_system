import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../state/AuthContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const role = location.state?.role || "user";

  const handleLogin = () => {
    login({ role });
    navigate("/dashboard");
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <div className="card" style={{ width: "420px" }}>
        <h2>Login as {role}</h2>

        <input placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button className="btn" style={{ marginTop: "16px" }} onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

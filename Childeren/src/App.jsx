import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import RoleSelect from "./pages/auth/RoleSelect.jsx";
import Login from "./pages/auth/Login.jsx";

import ChildrenPage from "./pages/ChildrenPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import BooksPage from "./pages/BooksPage.jsx";
import BorrowPage from "./pages/BorrowPage.jsx";
import FinesPage from "./pages/FinesPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";

export default function App() {
  return (
    <Routes>
      {/* Entry */}
      <Route path="/" element={<RoleSelect />} />

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Protected App */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/children" element={<ChildrenPage />} />
        <Route path="/borrow" element={<BorrowPage />} />
        <Route path="/fines" element={<FinesPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Route>
    </Routes>
  );
}

import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import "./App.css";
import SDhome from "./Pages/Student/Home";
import AdminHome from "./Pages/Admin/";
import Thome from "./Pages/Teacher/Home";
import Login from "./Pages/UserAccess/Login";
import RegisterPage from "./Pages/UserAccess/Register";
import DidNotLoad from "./Pages/Ooops";
import ReportPrint from "./Pages/Student/Report";

export function ProtectedRoute({ roles }) {
  const token = localStorage.getItem("access_token");
  const role = localStorage.getItem("user_role");

  if (!token) {
    return <Navigate to="/Login" replace />;
  }

  if (roles && !roles.includes(role)) {
    return <Navigate to={roleHome(role)} replace />;
  }

  return <Outlet />;
}

export function roleHome(role) {
  switch (role) {
    case "admin":
      return "/Admin";
    case "teacher":
      return "/Home-Teacher";
    case "student":
      return "/Home-Siswa";
    default:
      return "/Login";
  }
}

function RedirectHome() {
  const token = localStorage.getItem("access_token");
  const role = localStorage.getItem("user_role");
  return <Navigate to={token ? roleHome(role) : "/Login"} replace />;
}

export default function App() {
  return (
    <div className="font-poppins h-screen w-screen">
      <BrowserRouter>
        <Routes>
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<RegisterPage />} />
          <Route path="/Ooops" element={<DidNotLoad />} />

          <Route element={<ProtectedRoute roles={["student"]} />}>
            <Route path="/Home-Siswa" element={<SDhome />} />
            <Route path="/Report" element={<ReportPrint />} />
          </Route>

          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route path="/Admin" element={<AdminHome />} />
          </Route>

          <Route element={<ProtectedRoute roles={["teacher"]} />}>
            <Route path="/Home-Teacher" element={<Thome />} />
          </Route>

          <Route path="*" element={<RedirectHome />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
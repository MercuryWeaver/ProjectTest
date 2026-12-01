import { useState } from "react";
import api from "../../api/SchoolApi";

export async function loginUser(username, password) {
  const formData = new URLSearchParams();
  formData.append("username", username);
  formData.append("password", password);

  const response = await api.post("/auth/login", formData, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  localStorage.setItem("access_token", response.data.access_token);
  localStorage.setItem("user_role", response.data.role);
  return response.data;
}

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(username, password);
      window.location.href = "/";
      if (data.role === "admin") {
        window.location.href = "/Admin";
      } else if (data.role === "teacher") {
        window.location.href = "/Home-Teacher";
      } else if (data.role === "student") {
        window.location.href = "/Home-Siswa";
      }
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Login gagal. Periksa ID dan password."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleRegister() {
    window.location.href = "/Register";
  }

  return (
    <div className="h-screen w-screen bg-black">
      <form
        className="flex flex-col h-100 w-75 bg-98-white rounded-[15px] p-8 gap-5"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col h-full w-full">
          <p>ID</p>
          <input
            type="text"
            name="Unique_ID"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col h-full w-full">
          <p>Password</p>
          <input
            type="password"
            name="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-deep-blue text-98-white font-bold rounded-[15px] hover:cursor-pointer disabled:opacity-50"
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <button
          type="button"
          onClick={handleRegister}
          className="text-deep-blue font-bold hover:cursor-pointer"
        >
          Register
        </button>
      </form>
    </div>
  );
}
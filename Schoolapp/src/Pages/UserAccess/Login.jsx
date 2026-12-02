import { useState, useRef, useEffect } from "react";
import api from "../../api/SchoolApi";
import AmogusLean from "../../assets/Images/AmogusLean.png";
import Icon from "../../Components/icon";
import Hat from "../../assets/icons/hat.svg?react";
import Lock from "../../assets/icons/lock.svg?react";
import Email from "../../assets/icons/email.svg?react";

export async function loginUser(username, password) {
  const formData = new URLSearchParams();
  formData.append("username", username);
  formData.append("password", password);

  const response = await api.post("/auth/login", formData, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  localStorage.setItem("access_token", response.data.access_token);
  localStorage.setItem("user_role", response.data.role);
  return response.data;
}

function useMirrorAutofill(inputRef, wrapperRef) {
  useEffect(() => {
    const input = inputRef.current;
    const wrapper = wrapperRef.current;
    if (!input || !wrapper) return;

    const sync = () => {
      const bg = getComputedStyle(input).backgroundColor;
      wrapper.style.backgroundColor = bg || "transparent";
    };

    sync();
    const id = setInterval(sync, 100);

    input.addEventListener("input", sync);
    input.addEventListener("focus", sync);
    input.addEventListener("blur", sync);
    input.addEventListener("change", sync);

    return () => {
      clearInterval(id);
      input.removeEventListener("input", sync);
      input.removeEventListener("focus", sync);
      input.removeEventListener("blur", sync);
      input.removeEventListener("change", sync);
    };
  }, [inputRef, wrapperRef]);
}

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const idInputRef = useRef(null);
  const idWrapperRef = useRef(null);
  const pwInputRef = useRef(null);
  const pwWrapperRef = useRef(null);

  useMirrorAutofill(idInputRef, idWrapperRef);
  useMirrorAutofill(pwInputRef, pwWrapperRef);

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
    <div className="h-screen w-screen bg-98-white flex p-15">
      <div
        className='h-240 w-210 text-98-white flex-col gap-3.75 flex rounded-[15px] pl-7.5 pt-15'
        style={{
          backgroundImage: `url(${AmogusLean}), linear-gradient(to right, var(--color-light-blue), var(--color-deep-blue))`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center bottom, 0 0",
        }}
      >
        <div className="flex gap-3.75 items-center ml-42.75">
          <Icon icon={Hat} boxClassName="size-37.5" iconClassName="size-37.5 [&_path]:fill-98-white" />
          <p className="text-98-white font-bold text-[80px] leading-none w-82.75">
            SMA 1 Konoha
          </p>
        </div>
      </div>

      <form
        className="flex flex-col h-225 w-202.5 justify-center ml-auto mr-7.5"
        onSubmit={handleSubmit}
      >
        <p className="ml-auto mr-auto font-bold text-[32px] text-deep-purple-blue">Login Account</p>

        <div className="flex flex-col ml-auto mr-auto mb-14.25 mt-22.5">
          <p className="text-deep-purple-blue text-[20px] font-bold text-left">NIS</p>
          <div
            ref={idWrapperRef}
            className="flex items-center gap-2.5 w-142 h-16.5 rounded-[15px] border-[3px] border-other-purple/15 p-2"
          >
            <Icon icon={Email} boxClassName="size-10" iconClassName="size-8.75" />
            <input
              ref={idInputRef}
              className="w-full h-full focus:outline-none"
              style={{ backgroundColor: "transparent" }}
              type="text"
              name="Unique_ID"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="flex flex-col ml-auto mr-auto">
          <p className="text-deep-purple-blue text-[20px] font-bold text-left">Password</p>
          <div
            ref={pwWrapperRef}
            className="flex items-center gap-2.5 w-142 h-16.5 rounded-[15px] border-[3px] border-other-purple/15 p-2"
          >
            <Icon icon={Lock} boxClassName="size-10" iconClassName="size-8.75" />
            <input
              ref={pwInputRef}
              className="w-full h-full focus:outline-none"
              style={{ backgroundColor: "transparent" }}
              type="password"
              name="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="flex flex-col w-142 ml-auto mr-auto mt-2 mb-7.75 pl-2">
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
        

        <button
          type="submit"
          disabled={loading}
          className="w-142 h-16.75 ml-auto mr-auto mb-6.25 bg-deep-blue text-98-white font-bold rounded-[15px] hover:cursor-pointer disabled:opacity-50"
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <p className="ml-auto mr-auto text-sm text-ash-grey">
          Do not have an account?{" "}
          <button
            type="button"
            onClick={handleRegister}
            className="text-deep-blue font-bold hover:cursor-pointer hover:underline"
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
}
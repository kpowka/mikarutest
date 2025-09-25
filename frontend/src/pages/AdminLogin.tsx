import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(
        `${"http://localhost:5000/api"}/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        }
      );

      if (!res.ok) {
        const errText = await res.text();
        setError(errText);
        return;
      }

      const data = await res.json();
      localStorage.setItem("token", data.token); // сохраняем JWT
      navigate("/adminpanel");
    } catch (err) {
      console.error(err);
      setError("Ошибка сети. Попробуйте снова.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#CBAACB] p-4">
      <form className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md" onSubmit={onSubmit}>
        <h2 className="text-2xl font-bold mb-6 text-center text-[#6B4F6B]">
          Вход в админку
        </h2>

        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">Логин</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CBAACB]"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CBAACB]"
          />
        </div>

        {error && (
          <div className="text-red-500 mb-4 text-center font-medium">{error}</div>
        )}

        <button
          type="submit"
          className="w-full bg-[#CBAACB] text-white font-semibold py-3 rounded-lg hover:bg-[#b899b8] transition-colors"
        >
          Войти
        </button>
      </form>
    </div>
  );
}

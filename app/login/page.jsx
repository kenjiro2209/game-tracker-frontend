"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiLogin } from "@/app/services/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const res = await apiLogin(email, password);

    if (res.token) {
      // Guardar token
      localStorage.setItem("token", res.token);

      // Redirigir a juegos
      router.push("/games");
    } else {
      setError(res.message || "Error al iniciar sesión");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-xl shadow-md w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Iniciar Sesión</h2>

        {error && (
          <p className="bg-red-200 text-red-700 p-2 rounded mb-3 text-center">
            {error}
          </p>
        )}

        <input
          type="email"
          placeholder="Correo"
          className="w-full p-2 border rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full p-2 border rounded mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          type="submit"
        >
          Entrar
        </button>
      </form>

    </div>
  );
}

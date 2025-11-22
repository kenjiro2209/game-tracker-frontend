"use client";

import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="w-full bg-black text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">GameTracker</h1>

      <div className="flex gap-6">
        <Link href="/">Inicio</Link>
        <Link href="/games">Juegos</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Registro</Link>
      </div>
    </nav>
  );
}

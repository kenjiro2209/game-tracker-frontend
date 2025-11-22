"use client"

import { useState } from "react"
import { Menu, X, LogOut, LogIn } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setIsOpen(false)
    // Aquí puedes agregar lógica de logout con tu backend
  }

  const handleLogin = () => {
    setIsLoggedIn(true)
    setIsOpen(false)
    // Aquí puedes agregar lógica de login con tu backend
  }

  return (
    <>
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            🎮 Games
          </Link>

          {/* Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-6 items-center">
            <Link href="/games" className="hover:text-primary-foreground/80 transition-colors">
              Juegos
            </Link>
            <Link href="/opinions" className="hover:text-primary-foreground/80 transition-colors">
              Opiniones
            </Link>
            <Link href="/favorites" className="hover:text-primary-foreground/80 transition-colors">
              Favoritos
            </Link>
            {isLoggedIn ? (
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 bg-transparent"
              >
                <LogOut size={18} />
                Cerrar sesión
              </Button>
            ) : (
              <Button onClick={handleLogin} size="sm" className="flex items-center gap-2">
                <LogIn size={18} />
                Iniciar sesión
              </Button>
            )}
          </nav>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden bg-primary-foreground/5 border-t border-primary-foreground/20">
            <div className="flex flex-col px-4 py-4 gap-3">
              <Link
                href="/games"
                className="block px-4 py-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Juegos
              </Link>
              <Link
                href="/opinions"
                className="block px-4 py-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Opiniones
              </Link>
              <Link
                href="/favorites"
                className="block px-4 py-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Favoritos
              </Link>
              <div className="pt-2 border-t border-primary-foreground/20">
                {isLoggedIn ? (
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="w-full flex items-center gap-2 bg-transparent"
                  >
                    <LogOut size={18} />
                    Cerrar sesión
                  </Button>
                ) : (
                  <Button onClick={handleLogin} className="w-full flex items-center gap-2">
                    <LogIn size={18} />
                    Iniciar sesión
                  </Button>
                )}
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}

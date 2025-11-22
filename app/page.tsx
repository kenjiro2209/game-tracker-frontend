import HamburgerMenu from "@/components/hamburger-menu"
import GamesPage from "./games/page";  // ruta depende de tu folder


import { API_URL } from "@/app/config";
import { apiGetGames } from "@/app/services/api";




export const metadata = {
  title: "Games Platform",
  description: "Descubre y comparte tus juegos favoritos",
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HamburgerMenu />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Catálogo de Juegos</h1>
          <p className="text-muted-foreground">Explora nuestros mejores juegos y encuentra tus favoritos</p>
        </div>

        <GamesPage />
      </main>
    </div>
  )
}

"use client";

import { useEffect, useState } from "react";
import { apiGetGames } from "@/app/services/api.js";
import Link from "next/link";

export default function GamesCards() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    apiGetGames(token).then((res) => {
      console.log("Juegos recibidos del backend:", res);
      setGames(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Cargando juegos...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Lista de Juegos</h1>

      {games.length === 0 && <p>No hay juegos registrados aún.</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: 20,
        }}
      >
        {games.map((game) => (
          <Link
            key={game._id}
            href={`/juego/${game._id}`}
            style={{
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: 10,
                overflow: "hidden",
                background: "#fafafa",
                cursor: "pointer",
                transition: "0.2s",
              }}
            >
              {/* Imagen del juego */}
              {game.imagen && (
                <img
                  src={game.imagen}
                  alt={game.nombre}
                  style={{
                    width: "100%",
                    height: 150,
                    objectFit: "cover",
                  }}
                />
              )}

              <div style={{ padding: 15 }}>
                <h2 style={{ fontSize: 20, marginBottom: 10 }}>
                  {game.nombre}
                </h2>

                <p><strong>Plataforma:</strong> {game.plataforma}</p>
                <p><strong>Género:</strong> {game.genero}</p>
                <p><strong>Fecha Lanzamiento:</strong> {new Date(game.fechaLanzamiento).toLocaleDateString()}</p>
                <p><strong>Puntuación:</strong> ⭐ {game.puntuacion}/10</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "../../services/axios";
import Link from "next/link";

export default function JuegoDetalle() {
  const { id } = useParams();
  const [juego, setJuego] = useState(null);

  useEffect(() => {
    const obtenerJuego = async () => {
      try {
        const { data } = await axios.get(`/juegos/${id}`);
        setJuego(data);
      } catch (error) {
        console.error("Error al obtener el juego:", error);
      }
    };

    obtenerJuego();
  }, [id]);

  if (!juego) {
    return (
      <div className="container mx-auto py-10 text-center">
        <p className="text-lg text-gray-500">Cargando información...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">

      {/* Botón volver */}
      <Link
        href="/games"
        className="text-blue-500 hover:underline mb-6 inline-block"
      >
        ← Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Imagen grande */}
        <div className="w-full h-80 rounded-lg overflow-hidden shadow-lg bg-gray-200">
          <img
            src={juego.imagen ? juego.imagen : "/default-game.jpg"}
            alt={juego.nombre}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Información del juego */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{juego.nombre}</h1>

          <p className="text-lg mb-2">
            <strong>Plataforma:</strong> {juego.plataforma}
          </p>

          <p className="text-lg mb-2">
            <strong>Género:</strong> {juego.genero}
          </p>

          <p className="text-lg mb-2">
            <strong>Fecha lanzamiento:</strong>{" "}
            {new Date(juego.fechaLanzamiento).toLocaleDateString()}
          </p>

          <p className="text-lg mb-2">
            <strong>Puntuación:</strong> ⭐ {juego.puntuacion}/10
          </p>

          {/* Si quieres agregar descripción la dejamos aquí */}
          {juego.descripcion && (
            <p className="mt-4 text-gray-700 text-justify">
              {juego.descripcion}
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

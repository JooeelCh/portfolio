import { notFound } from "next/navigation";

// Cualquier ruta desconocida dentro de un idioma muestra el not-found localizado.
export default function CatchAllPage() {
  notFound();
}

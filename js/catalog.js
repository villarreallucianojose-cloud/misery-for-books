export async function loadBooks(jsonPath = "./data/libros.json") {
  const res = await fetch(jsonPath);
  if (!res.ok) throw new Error("no se pudo cargar libros.json");
  return res.json();
}

export function sortBooks(books, mode = "apellido-anio") {
  const copy = [...books];
  if (mode === "anio") {
    return copy.sort((a, b) => a.anio - b.anio || a.titulo.localeCompare(b.titulo, "es"));
  }
  return copy.sort(
    (a, b) =>
      a.apellido.localeCompare(b.apellido, "es") ||
      a.anio - b.anio ||
      a.titulo.localeCompare(b.titulo, "es")
  );
}

export function filterBooks(books, { query = "", saga = "", estado = "" } = {}) {
  const q = query.trim().toLowerCase();
  return books.filter((b) => {
    const matchesSaga = !saga || b.saga === saga;
    const matchesEstado = !estado || b.estado === estado;
    const matchesQuery =
      !q ||
      b.titulo.toLowerCase().includes(q) ||
      b.autor.toLowerCase().includes(q) ||
      String(b.anio).includes(q);
    return matchesSaga && matchesEstado && matchesQuery;
  });
}

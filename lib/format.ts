// Muestra la fecha en formato corto, ej. 12 dic 2026
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("es-MX", {
    dateStyle: "medium",
    timeZone: "America/Mexico_City",
  });
}

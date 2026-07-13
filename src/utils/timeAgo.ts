export function timeAgo(date: string) {
  const now = Date.now();
  const then = new Date(date).getTime();

  const diff = Math.floor((now - then) / 1000);

  if (diff < 60)
    return "Hace unos segundos";

  const minutes = Math.floor(diff / 60);

  if (minutes < 60)
    return `Hace ${minutes} min`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24)
    return `Hace ${hours} h`;

  const days = Math.floor(hours / 24);

  if (days === 1)
    return "Ayer";

  if (days < 30)
    return `Hace ${days} días`;

  const months = Math.floor(days / 30);

  if (months < 12)
    return `Hace ${months} mes${months > 1 ? "es" : ""}`;

  const years = Math.floor(months / 12);

  return `Hace ${years} año${years > 1 ? "s" : ""}`;
}
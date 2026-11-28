/** Сегодняшняя дата в формате YYYY-MM-DD (локально) */
export function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Истёк ли срок (endDate < сегодня) */
export function isExpired(endDate) {
  return endDate < todayISO();
}

/** Статус абонемента: "active" | "expired" | "no-visits" | "none" */
export function getStatus(membership) {
  if (!membership) return "none";
  if (isExpired(membership.endDate)) return "expired";
  if (membership.visitsLeft === 0) return "no-visits";
  return "active";
}

export const statusLabels = {
  active: "Активен",
  expired: "Истёк",
  "no-visits": "Занятия закончились",
  none: "Нет абонемента",
};

/** Можно ли отмечать посещение */
export function isMembershipActive(membership) {
  return getStatus(membership) === "active";
}

/** YYYY-MM-DD → DD.MM.YYYY */
export function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

/** Поиск по имени или телефону (учитываем только цифры в телефоне) */
export function matchesSearch(client, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const digits = q.replace(/\D/g, "");
  const phoneDigits = client.phone.replace(/\D/g, "");
  return (
    client.name.toLowerCase().includes(q) ||
    client.phone.toLowerCase().includes(q) ||
    (digits.length > 0 && phoneDigits.includes(digits))
  );
}

/** Дата окончания: сегодня + days, в формате YYYY-MM-DD */
export function calcEndDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
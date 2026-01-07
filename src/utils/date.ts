export const formatDate = (iso: string | null | undefined) => {
  if (!iso) return "";
  return new Intl.DateTimeFormat("ro-RO", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).format(new Date(iso));
};

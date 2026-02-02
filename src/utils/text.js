export const stripHtml = (value = "") =>
  value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim()

export const formatDate = (value) =>
  new Date(value).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })

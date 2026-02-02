import axios from "axios"

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://klikbanggai.com/wp-json/wp/v2"

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
})

export const fetchPosts = async (params = {}) => {
  const { data } = await api.get("/posts", {
    params: { _embed: 1, per_page: 9, ...params },
  })
  return data
}

export const fetchPostById = async (id) => {
  const { data } = await api.get(`/posts/${id}`, { params: { _embed: 1 } })
  return data
}

export const fetchPostBySlug = async (slug) => {
  const { data } = await api.get("/posts", {
    params: { _embed: 1, slug },
  })
  return data?.[0] || null
}

export const fetchCategories = async () => {
  const { data } = await api.get("/categories", {
    params: { per_page: 100, orderby: "count", order: "desc" },
  })
  return data
}

export default api

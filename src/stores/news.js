import { defineStore } from "pinia"
import { fetchCategories, fetchPostById, fetchPostBySlug, fetchPosts } from "../services/api"

export const useNewsStore = defineStore("news", {
  state: () => ({
    posts: [],
    categories: [],
    loading: false,
    error: null,
    page: 1,
    hasMore: true,
  }),
  getters: {
    categoryMap(state) {
      return state.categories.reduce((acc, item) => {
        acc[item.id] = item.name
        return acc
      }, {})
    },
  },
  actions: {
    async loadCategories() {
      try {
        this.categories = await fetchCategories()
      } catch (error) {
        this.error = error
      }
    },
    async loadPosts({ reset = false, ...params } = {}) {
      if (this.loading) return
      if (reset) {
        this.page = 1
        this.hasMore = true
        this.posts = []
      }
      if (!this.hasMore) return
      this.loading = true
      this.error = null
      try {
        const pageSize = params.per_page || 9
        const data = await fetchPosts({ page: this.page, ...params })
        this.posts = reset ? data : [...this.posts, ...data]
        this.page += 1
        if (data.length < pageSize) this.hasMore = false
      } catch (error) {
        this.error = error
        this.hasMore = false
      } finally {
        this.loading = false
      }
    },
    async loadPostById(id) {
      return await fetchPostById(id)
    },
    async loadPostBySlug(slug) {
      return await fetchPostBySlug(slug)
    },
  },
})

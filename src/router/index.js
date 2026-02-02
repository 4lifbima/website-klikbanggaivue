import { createRouter, createWebHistory } from "vue-router"
import Home from "../views/Home.vue"
import NewsDetail from "../views/NewsDetail.vue"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: Home },
    { path: "/news/:slug", name: "news-detail", component: NewsDetail, props: true },
    { path: "/category/:categoryId", name: "category", component: Home, props: true },
    { path: "/search", name: "search", component: Home },
    { path: "/about", name: "about", component: () => import("../views/About.vue") },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: "smooth" }
    return { top: 0 }
  },
})

export default router

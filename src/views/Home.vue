<script setup>
import { computed, onMounted, watch } from "vue"
import { useRoute } from "vue-router"
import { PhArrowRight, PhSpinnerGap } from "@phosphor-icons/vue"
import { useNewsStore } from "../stores/news"
import CategorySidebar from "../components/CategorySidebar.vue"
import NewsCard from "../components/NewsCard.vue"
import SearchBar from "../components/SearchBar.vue"

const route = useRoute()
const store = useNewsStore()

const activeCategoryId = computed(() => route.params.categoryId || null)
const searchQuery = computed(() => route.query.q || "")

const titleText = computed(() => {
  if (searchQuery.value) return `Hasil pencarian: "${searchQuery.value}"`
  if (activeCategoryId.value) return "Berita per Kategori"
  return "Berita Terbaru"
})

const fetchData = async () => {
  if (!store.categories.length) {
    await store.loadCategories()
  }
  const params = {}
  if (activeCategoryId.value) params.categories = activeCategoryId.value
  if (searchQuery.value) params.search = searchQuery.value
  await store.loadPosts({ reset: true, ...params })
}

const loadMore = async () => {
  const params = {}
  if (activeCategoryId.value) params.categories = activeCategoryId.value
  if (searchQuery.value) params.search = searchQuery.value
  await store.loadPosts(params)
}

onMounted(fetchData)

watch([activeCategoryId, searchQuery], fetchData)
</script>

<template>
  <section class="mx-auto max-w-6xl px-6 py-12">
    <div class="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div class="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft">
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Portal Berita</p>
        <h1 class="mt-4 text-3xl font-bold text-ink md:text-4xl">
          Jelajahi berita KlikBanggai dalam tampilan premium.
        </h1>
        <p class="mt-4 text-base leading-relaxed text-slate-600">
          Nikmati pengalaman membaca yang bersih, cepat, dan responsif untuk semua kategori berita terbaru.
        </p>
        <div class="mt-8">
          <SearchBar />
        </div>
      </div>
      <div class="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-soft to-white p-10">
        <p class="text-sm font-semibold text-primary">Info Ringkas</p>
        <ul class="mt-4 space-y-3 text-sm text-slate-600">
          <li class="flex items-center justify-between">
            <span>Jumlah kategori</span>
            <span class="font-semibold text-ink">{{ store.categories.length || "-" }}</span>
          </li>
          <li class="flex items-center justify-between">
            <span>Status data</span>
            <span class="font-semibold text-ink">{{ store.loading ? "Memuat" : "Siap" }}</span>
          </li>
          <li class="flex items-center justify-between">
            <span>Tampilan</span>
            <span class="font-semibold text-ink">Clean UI</span>
          </li>
        </ul>
        <RouterLink
          to="/about"
          class="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white"
        >
          Pelajari lebih lanjut
          <PhArrowRight size="16" />
        </RouterLink>
      </div>
    </div>
  </section>

  <section id="kategori" class="mx-auto max-w-6xl px-6 pb-16">
    <div class="grid gap-10 lg:grid-cols-[1fr_3fr]">
      <CategorySidebar :categories="store.categories" :active-id="activeCategoryId" />

      <div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Koleksi Berita</p>
            <h2 class="mt-3 text-2xl font-bold text-ink">{{ titleText }}</h2>
          </div>
          <span class="text-sm text-slate-500">{{ store.posts.length }} artikel</span>
        </div>

        <div v-if="store.error" class="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-600">
          Gagal memuat data. Silakan coba lagi.
        </div>

        <div v-else class="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <RouterLink
            v-for="post in store.posts"
            :key="post.id"
            :to="`/news/${post.slug}`"
            class="block"
          >
            <NewsCard :post="post" :category-map="store.categoryMap" />
          </RouterLink>
        </div>

        <div class="mt-10 flex justify-center">
          <button
            v-if="store.hasMore"
            :disabled="store.loading"
            class="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            @click="loadMore"
          >
            <PhSpinnerGap v-if="store.loading" class="animate-spin" size="18" />
            {{ store.loading ? "Memuat..." : "Muat Lebih Banyak" }}
          </button>
          <p v-else class="text-sm text-slate-500">Tidak ada berita lain.</p>
        </div>
      </div>
    </div>
  </section>
</template>

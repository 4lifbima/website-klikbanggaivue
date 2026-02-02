<script setup>
import { computed, onMounted, ref, watch } from "vue"
import { useRoute, useRouter } from "vue-router"
import {
  PhArrowLeft,
  PhCalendarBlank,
  PhShareNetwork,
  PhFacebookLogo,
  PhTwitterLogo,
  PhWhatsappLogo,
} from "@phosphor-icons/vue"
import { useNewsStore } from "../stores/news"
import { fetchPosts } from "../services/api"
import { formatDate } from "../utils/text"
import NewsCard from "../components/NewsCard.vue"

const route = useRoute()
const router = useRouter()
const store = useNewsStore()

const post = ref(null)
const related = ref([])
const loading = ref(true)
const error = ref(null)

const postSlug = computed(() => route.params.slug)
const categories = computed(() =>
  (post.value?.categories || []).map((id) => store.categoryMap[id]).filter(Boolean)
)

const featuredImage = computed(() => {
  const media = post.value?._embedded?.["wp:featuredmedia"]?.[0]
  return media?.source_url || null
})

const shareUrl = computed(() => window.location.href)
const shareText = computed(() => post.value?.title?.rendered || "Berita KlikBanggai")

const shareLinks = computed(() => ({
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl.value)}`,
  twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl.value)}&text=${encodeURIComponent(
    shareText.value
  )}`,
  whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareText.value} ${shareUrl.value}`)}`,
}))

const loadPost = async () => {
  loading.value = true
  error.value = null
  try {
    if (!store.categories.length) {
      await store.loadCategories()
    }
    post.value = await store.loadPostBySlug(postSlug.value)
    if (!post.value) {
      throw new Error("Post not found")
    }
    const categoryId = post.value?.categories?.[0]
    related.value = await fetchPosts({
      per_page: 3,
      categories: categoryId,
      exclude: post.value?.id,
    })
  } catch (err) {
    error.value = err
  } finally {
    loading.value = false
  }
}

onMounted(loadPost)
watch(postSlug, loadPost)
</script>

<template>
  <section class="mx-auto max-w-6xl px-6 py-12">
    <button
      class="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-80"
      @click="router.back()"
    >
      <PhArrowLeft size="18" />
      Kembali ke Beranda
    </button>

    <div v-if="loading" class="mt-10 rounded-3xl border border-slate-200 bg-white p-10 shadow-soft">
      <p class="text-sm text-slate-600">Memuat berita...</p>
    </div>

    <div v-else-if="error" class="mt-10 rounded-3xl border border-red-200 bg-red-50 p-10 text-sm text-red-600">
      Gagal memuat berita. Silakan coba lagi.
    </div>

    <article v-else class="mt-10 rounded-3xl border border-slate-200 bg-white p-10 shadow-soft">
      <div class="flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span class="inline-flex items-center gap-1">
          <PhCalendarBlank size="16" />
          {{ formatDate(post.date) }}
        </span>
        <span v-if="categories.length" class="text-primary">{{ categories.join(", ") }}</span>
      </div>
      <h1 class="mt-4 text-3xl font-bold text-ink md:text-4xl">
        {{ post.title?.rendered }}
      </h1>
      <div v-if="featuredImage" class="mt-8 overflow-hidden rounded-3xl">
        <img :src="featuredImage" :alt="post.title?.rendered" class="h-full w-full object-cover" />
      </div>
      <div class="article-content mt-8 text-sm leading-relaxed text-slate-700 md:text-base">
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div v-html="post.content?.rendered"></div>
      </div>

      <div class="mt-10 rounded-2xl border border-slate-200 bg-soft p-6">
        <div class="flex items-center gap-2 text-sm font-semibold text-primary">
          <PhShareNetwork size="18" />
          Bagikan
        </div>
        <div class="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
          <a :href="shareLinks.facebook" target="_blank" rel="noopener" class="rounded-xl bg-primary px-4 py-2 text-white">
            <span class="inline-flex items-center gap-2">
              <PhFacebookLogo size="16" />
              Facebook
            </span>
          </a>
          <a :href="shareLinks.twitter" target="_blank" rel="noopener" class="rounded-xl border border-primary px-4 py-2 text-primary">
            <span class="inline-flex items-center gap-2">
              <PhTwitterLogo size="16" />
              Twitter
            </span>
          </a>
          <a
            :href="shareLinks.whatsapp"
            target="_blank"
            rel="noopener"
            class="rounded-xl bg-emerald-500 px-4 py-2 text-white"
          >
            <span class="inline-flex items-center gap-2">
              <PhWhatsappLogo size="16" />
              WhatsApp
            </span>
          </a>
        </div>
      </div>
    </article>

    <section v-if="related.length" class="mt-12">
      <h2 class="text-xl font-bold text-ink">Berita Terkait</h2>
      <div class="mt-6 grid gap-6 md:grid-cols-3">
        <RouterLink v-for="item in related" :key="item.id" :to="`/news/${item.slug}`" class="block">
          <NewsCard :post="item" :category-map="store.categoryMap" />
        </RouterLink>
      </div>
    </section>
  </section>
</template>

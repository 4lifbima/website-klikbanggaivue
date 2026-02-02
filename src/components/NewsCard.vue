<script setup>
import { PhCalendarBlank, PhTag } from "@phosphor-icons/vue"
import { computed } from "vue"
import { formatDate, stripHtml } from "../utils/text"

const props = defineProps({
  post: { type: Object, required: true },
  categoryMap: { type: Object, default: () => ({}) },
})

const featuredImage = computed(() => {
  const media = props.post?._embedded?.["wp:featuredmedia"]?.[0]
  return media?.source_url || null
})

const excerptText = computed(() => stripHtml(props.post?.excerpt?.rendered || ""))

const categories = computed(() =>
  (props.post?.categories || [])
    .map((id) => props.categoryMap[id])
    .filter(Boolean)
    .slice(0, 2)
)
</script>

<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-xl"
  >
    <div class="relative h-48 overflow-hidden bg-soft md:h-52">
      <img
        v-if="featuredImage"
        :src="featuredImage"
        :alt="post.title?.rendered"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div v-else class="flex h-full items-center justify-center bg-gradient-to-br from-soft to-white">
        <span class="text-sm font-semibold text-primary">KlikBanggai</span>
      </div>
    </div>
    <div class="flex flex-1 flex-col p-6">
      <div class="flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span class="inline-flex items-center gap-1">
          <PhCalendarBlank size="16" />
          {{ formatDate(post.date) }}
        </span>
        <span v-if="categories.length" class="inline-flex items-center gap-1">
          <PhTag size="16" />
          {{ categories.join(", ") }}
        </span>
      </div>
      <h3 class="mt-4 line-clamp-2 text-lg font-semibold text-ink">
        {{ post.title?.rendered }}
      </h3>
      <p class="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
        {{ excerptText || "Ringkasan berita belum tersedia." }}
      </p>
      <div class="mt-6">
        <span class="text-sm font-semibold text-primary">Baca selengkapnya</span>
      </div>
    </div>
  </article>
</template>

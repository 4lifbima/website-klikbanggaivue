<script setup>
import { PhMagnifyingGlass } from "@phosphor-icons/vue"
import { ref, watch } from "vue"
import { useRoute, useRouter } from "vue-router"

const router = useRouter()
const route = useRoute()
const query = ref(route.query.q || "")

watch(
  () => route.query.q,
  (value) => {
    query.value = value || ""
  }
)

const submitSearch = () => {
  const value = query.value.trim()
  if (!value) {
    router.push({ path: "/" })
    return
  }
  router.push({ path: "/search", query: { q: value } })
}
</script>

<template>
  <form
    class="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
    @submit.prevent="submitSearch"
  >
    <PhMagnifyingGlass class="text-primary" size="20" />
    <input
      v-model="query"
      type="text"
      placeholder="Cari berita terbaru..."
      class="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
    />
    <button
      type="submit"
      class="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
    >
      Cari
    </button>
  </form>
</template>

<script setup>
import { PhStack } from "@phosphor-icons/vue"

defineProps({
  categories: { type: Array, default: () => [] },
  activeId: { type: [String, Number], default: null },
})
</script>

<template>
  <aside class="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
    <div class="flex items-center gap-2 text-sm font-semibold text-primary">
      <PhStack size="18" />
      Kategori
    </div>
    <nav class="mt-5 flex flex-col gap-2 text-sm">
      <RouterLink
        to="/"
        class="rounded-xl px-3 py-2 transition"
        :class="!activeId ? 'bg-primary text-white' : 'text-slate-600 hover:bg-soft'"
      >
        Semua Berita
      </RouterLink>
      <RouterLink
        v-for="category in categories"
        :key="category.id"
        :to="`/category/${category.id}`"
        class="flex items-center justify-between rounded-xl px-3 py-2 text-slate-600 transition hover:bg-soft"
        :class="Number(activeId) === category.id ? 'bg-primary text-white hover:bg-primary' : ''"
      >
        <span>{{ category.name }}</span>
        <span class="text-xs opacity-70">{{ category.count }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup>
import { PhNewspaper, PhList, PhInfo } from "@phosphor-icons/vue"
import FooterSection from "./components/Footer.vue"
</script>

<template>
  <div class="min-h-screen bg-white text-ink">
    <header class="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <RouterLink to="/" class="flex items-center gap-2">
          <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-soft">
            <PhNewspaper size="20" />
          </div>
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-primary">KlikBanggai</p>
            <p class="text-xs text-slate-500">Newsroom</p>
          </div>
        </RouterLink>
        <nav class="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
          <RouterLink class="flex items-center gap-2 hover:text-primary" to="/">
            <PhNewspaper size="16" />
            Beranda
          </RouterLink>
          <RouterLink class="flex items-center gap-2 hover:text-primary" to="/#kategori">
            <PhList size="16" />
            Kategori
          </RouterLink>
          <RouterLink class="flex items-center gap-2 hover:text-primary" to="/about">
            <PhInfo size="16" />
            Tentang
          </RouterLink>
        </nav>
        <RouterLink
          to="/search"
          class="hidden rounded-xl border border-primary px-4 py-2 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white md:inline-flex"
        >
          Cari Berita
        </RouterLink>
      </div>
    </header>

    <main>
      <RouterView />
    </main>

    <FooterSection />
  </div>
</template>

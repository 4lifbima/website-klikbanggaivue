<script setup>
import { PhCopyright } from "@phosphor-icons/vue"
</script>

<template>
  <footer class="border-t border-slate-200 bg-white">
    <div class="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-lg font-semibold text-primary">KlikBanggai News</p>
        <p class="mt-2 text-sm text-slate-600">Portal berita terbaru Banggai dalam tampilan modern.</p>
      </div>
      <div class="flex flex-col items-start gap-3 text-sm text-slate-600 md:items-end">
        <div class="flex items-center gap-2">
          <PhCopyright size="16" />
          <span>2026 KlikBanggai. All rights reserved.</span>
        </div>
        <div class="flex gap-4 text-xs">
          <a href="https://klikbanggai.com" class="font-semibold text-primary hover:opacity-80">Situs Utama</a>
          <a href="https://klikbanggai.com/kontak" class="font-semibold text-primary hover:opacity-80"
            >Kontak</a
          >
        </div>
      </div>
    </div>
  </footer>
</template>

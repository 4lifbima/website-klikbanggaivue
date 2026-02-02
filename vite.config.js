import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import { VitePWA } from "vite-plugin-pwa"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["pwa.svg", "vite.svg"],
      manifest: {
        name: "KlikBanggai News",
        short_name: "KlikBanggai",
        description: "Berita terbaru dari KlikBanggai.com",
        theme_color: "#260087",
        background_color: "#ffffff",
        display: "standalone",
        icons: [
          {
            src: "/pwa.svg",
            sizes: "512x512",
            type: "image/svg+xml",
          },
        ],
      },
    }),
  ],
})

import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/MetroDash/",
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["assets/*", "icons/*"],
      manifest: {
        name: "Metro Dash",
        short_name: "Metro Dash",
        description: "A bright, fast, offline-ready urban endless runner.",
        theme_color: "#07182d",
        background_color: "#07182d",
        display: "standalone",
        orientation: "any",
        start_url: "/MetroDash/",
        scope: "/MetroDash/",
        icons: [
          { src: "/MetroDash/icons/metro-mark.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
          { src: "/MetroDash/icons/metro-mark-maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,webp,woff2}"],
        navigateFallback: "index.html",
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024
      }
    })
  ],
  build: { target: "es2022", sourcemap: true }
});

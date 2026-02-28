import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  ssr: true,
  devtools: { enabled: true },
  css: ['./app/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  modules: [
    '@nuxt/a11y',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/seo'
  ],
  fonts: {
    providers: {
      google: false,
    },
  },
  routeRules: {
    '/dashboard': { proxy: 'http://127.0.0.1:3001/dashboard' },
    '/dashboard/**': { proxy: 'http://127.0.0.1:3001/dashboard/**' }
  }
});
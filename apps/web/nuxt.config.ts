export default defineNuxtConfig({
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      webOrigin: process.env.WEB_ORIGIN || "http://localhost:3000",
      apiOrigin: process.env.API_ORIGIN || "http://localhost:4000"
    }
  }
});
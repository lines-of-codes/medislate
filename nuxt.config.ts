import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	css: ["~/assets/css/main.css"],

	runtimeConfig: {
		public: {
			meilisearchUrl: "http://localhost:7700",
			meilisearchApiKey: "",
		},
        databaseUrl: ""
	},

	vite: {
		plugins: [tailwindcss()],
	},

    i18n: {
        defaultLocale: "en",
        detectBrowserLanguage: {
            useCookie: false
        },
        locales: [
            { code: "en", name: "English", language: "en-US", file: "en.json" },
            { code: "th", name: "ไทย", language: "th-TH", file: "th.json" }
        ]
    },

	modules: ["@nuxtjs/i18n"],
});

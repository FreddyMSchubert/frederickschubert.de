import { defineConfig } from "vite";

export default defineConfig({
	define: {
		"import.meta.env.CONTACT_YEAR": JSON.stringify(new Date().getFullYear()),
	},
});

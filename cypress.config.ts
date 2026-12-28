import { defineConfig } from "cypress";

// Placeholder so Firebase can start; component tests never contact it
process.env.VITE_APP_API_KEY = "test";

export default defineConfig({
  e2e: {},

  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    },
  },
});

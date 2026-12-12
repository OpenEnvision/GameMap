import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const base =
  "/" +
  (process.env.PAGES_BASE_PATH || "").split("/").filter(Boolean).join("/") +
  "/";

export default defineConfig({
  base: base.replace(/\/+/g, "/"),
  publicDir: fileURLToPath(new URL("./website/public", import.meta.url)),
  optimizeDeps: {
    // Fumadocs serves its ESM modules as source. Prepare the shared UI runtime
    // together so lazy imports cannot replace the React chunks.
    include: [
      "lucide-react",
      "next-themes",
      "@fuma-translate/react",
      "class-variance-authority",
      "scroll-into-view-if-needed",
      "hast-util-to-jsx-runtime",
      "cn",
      "zbsearch",
      "zod",
      "@radix-ui/react-accordion",
      "@radix-ui/react-collapsible",
      "@radix-ui/react-dialog",
      "@radix-ui/react-direction",
      "@radix-ui/react-navigation-menu",
      "@radix-ui/react-popover",
      "@radix-ui/react-presence",
      "@radix-ui/react-scroll-area",
      "@radix-ui/react-slot",
      "@radix-ui/react-tabs",
    ],
  },
  plugins: [tailwindcss(), reactRouter()],
});

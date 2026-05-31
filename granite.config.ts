import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "harufriend",
  brand: {
    displayName: "하루",
    primaryColor: "#9333EA",
    icon: "https://static.toss.im/appsintoss/44741/d4a87d39-c213-43da-8d62-a3b9826d3cd5.png",
  },
  web: {
    host: "0.0.0.0",
    port: 5173,
    commands: {
      dev: "npx vite",
      build: "npx tsc -b && npx vite build",
    },
  },
  permissions: [],
  outdir: "dist",
});

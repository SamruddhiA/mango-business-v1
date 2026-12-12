import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  corePlugins: { preflight: false }, // brand CSS lives in app/globals.css
  theme: { extend: { colors: { mango: "#FFC928", orange: "#F28C28", leaf: "#315C35", cream: "#FFF8E8", earth: "#654321" } } },
  plugins: [],
};
export default config;

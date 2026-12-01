import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import svgr from 'vite-plugin-svgr'
import { defineConfig } from 'vite';
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    tailwindcss(),
    react(),
    svgr(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})

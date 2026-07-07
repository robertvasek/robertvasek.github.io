import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // IMPORTANT: Set this to your GitHub Pages repo path
    // For a User/Org page (username.github.io) use '/'
    // For a project page (username.github.io/repo-name) use '/repo-name/'
    base: '/',
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
});

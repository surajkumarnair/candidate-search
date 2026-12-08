import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	server: {
		// Listen on all local interfaces so both localhost and 127.0.0.1 work.
		// (host: '127.0.0.1' alone breaks localhost when Windows resolves it to ::1.)
		host: true,
		port: 3000,
		strictPort: true,
	},
});

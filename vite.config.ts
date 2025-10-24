import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import ui from '@nuxt/ui/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	const isDev = mode === 'development'

	return {
		plugins: [
			vue(),
			(isDev && vueDevTools()),
			ui(),
			VueI18nPlugin({
				include: resolve(__dirname, './src/shared/config/i18n/messages/**')
			})
		],
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('./src', import.meta.url))
			},
		},
		define: (isDev ? { __VUE_PROD_DEVTOOLS__: true } : {}),
		server: {
			allowedHosts: [
				'0.fit-flow.theomnia.ru',
				'1.fit-flow.theomnia.ru',
				'stage.fit-flow.theomnia.ru',
				'fit-flow.theomnia.ru',
			]
		}
	}
})

<template>
	<u-app :locale="locales[locale]" :toaster="toaster">
		<div class="overflow-x max-w-md h-full p-5 mt-0 mb-0 ml-auto mr-auto relative">
			<auth-layout>
				<template v-if="router.currentRoute.value.name === 'auth'">
					<router-view />
				</template>

				<template v-else-if="router.currentRoute.value.name === 'on-boarding'">
					<on-boarding-layout>
						<router-view />
					</on-boarding-layout>
				</template>

				<template v-else-if="router.currentRoute.value.name === 'current-chat'">
					<on-boarding-layout>
						<router-view />
					</on-boarding-layout>
				</template>

				<template v-else>
					<on-boarding-layout>
						<navigation-layout>
							<page-layout>
								<router-view />
							</page-layout>
						</navigation-layout>
					</on-boarding-layout>
				</template>
			</auth-layout>
		</div>
	</u-app>
</template>

<script lang="ts" setup>
import { i18n } from '@/shared/config/i18n'
import { useRouter } from 'vue-router'
import { provideTheme } from '@/shared/lib/ThemeManager.ts'
import { providePanel } from '@/shared/lib/providePanel.ts'
import type { ToasterProps } from '@nuxt/ui/components/Toaster.vue'
import AuthLayout from '@/app/layouts/AuthLayout.vue'
import OnBoardingLayout from '@/app/layouts/OnBoardingLayout.vue'
import NavigationLayout from '@/app/layouts/NavigationLayout.vue'
import PageLayout from '@/app/layouts/PageLayout.vue'
import * as locales from '@nuxt/ui/locale'

const router = useRouter()
const appConfig = useAppConfig()
const locale = i18n.global.locale
const toaster: ToasterProps = { position: 'top-center' }

provideTheme(appConfig)
providePanel()
</script>

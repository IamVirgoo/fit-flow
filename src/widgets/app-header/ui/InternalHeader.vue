<template>
	<header class="w-full flex items-center justify-between h-[50px]">
		<button
			class="flex items-center gap-1 cursor-pointer text-gray-200 hover:text-white transition-colors py-2"
			@click="goBack"
		>
			<UIcon name="i-lucide-arrow-left" class="text-xl" />
			<span class="text-base">
				{{ t('action.back') }}
			</span>
		</button>

		<h1 class="text-base font-bold text-gray-200 m-0 text-right flex-grow pl-4">
			{{ title }}
		</h1>
	</header>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { i18n } from '@/shared/config/i18n'

defineProps({
	title: {
		type: String,
		default: 'Title',
	},
})

const t = i18n.global.t
const router = useRouter()

const goBack = () => {
	router.back()
}
</script>

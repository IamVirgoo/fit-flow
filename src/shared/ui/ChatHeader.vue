<template>
	<header class="w-full flex items-center justify-center h-[60px]">
		<div
			class="w-full backdrop-blur-xl rounded-full px-4 py-4 shadow-lg border border-gray-200/50 bg-white/10"
		>
			<div class="w-full max-w-[600px] flex items-center gap-3">
				<!-- Back Button -->
				<u-button
					variant="ghost"
					color="neutral"
					size="sm"
					icon="i-lucide-arrow-left"
					@click="goBack"
					aria-label="Назад"
					square
					class="transition-all duration-200"
				/>

				<!-- Chat Info -->
				<div class="flex-1 min-w-0 flex flex-col items-center px-2">
					<h1
						class="text-base font-semibold text-gray-900 dark:text-gray-100 m-0 whitespace-nowrap overflow-hidden text-ellipsis w-full text-center"
					>
						{{ title }}
					</h1>
					<p v-if="isSystem" class="text-xs text-red-600 m-0 mt-0.5">Системный чат</p>
				</div>

				<!-- Settings Button -->
				<u-button
					variant="ghost"
					color="neutral"
					size="sm"
					icon="i-lucide-settings"
					@click="openSettings"
					aria-label="Настройки чата"
					square
					class="transition-all duration-200"
				/>
			</div>
		</div>
	</header>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

const props = defineProps({
	title: {
		type: String,
		required: true,
	},
	chatId: {
		type: [String, Number],
		required: true,
	},
	isSystem: {
		type: Boolean,
		default: false,
	},
})

const emit = defineEmits(['open-settings'])
const router = useRouter()

const goBack = () => {
	router.back()
}

const openSettings = () => {
	emit('open-settings', props.chatId)
}
</script>

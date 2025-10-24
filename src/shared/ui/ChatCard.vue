<template>
	<u-card
		class="cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
		:class="{ 'border-l-4 border-l-red-600': isSystem }"
		@click="navigateToChat"
		role="link"
		tabindex="0"
		@keydown.enter="navigateToChat"
	>
		<div class="flex justify-between items-center gap-3">
			<!-- Content -->
			<div class="flex-1 min-w-0">
				<!-- Header with Title and Badge -->
				<div class="flex items-center gap-3 mb-1.5">
					<h3 class="text-lg font-semibold text-gray-200 m-0 truncate">
						{{ title }}
					</h3>
					<u-badge
						v-if="isSystem"
						label="Системный"
						color="neutral"
						variant="soft"
						size="xs"
					/>
				</div>

				<!-- Description -->
				<p class="text-sm text-gray-400 m-0 leading-snug line-clamp-2">
					{{ description }}
				</p>
			</div>

			<!-- Icon -->
			<div
				class="flex items-center justify-center w-8 h-8 text-gray-400 flex-shrink-0 group-hover:text-gray-200 transition-colors"
			>
				<u-icon name="i-heroicons-chevron-right-20-solid" class="text-2xl" />
			</div>
		</div>
	</u-card>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

const props = defineProps({
	id: {
		type: [Number, String],
		required: true,
	},
	title: {
		type: String,
		required: true,
	},
	description: {
		type: String,
		default: '',
	},
	isSystem: {
		type: Boolean,
		default: false,
	},
})

const router = useRouter()

const navigateToChat = () => {
	router.push(`/chat/${props.id}`)
}
</script>

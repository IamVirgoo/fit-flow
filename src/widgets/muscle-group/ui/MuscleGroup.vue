<template>
	<u-card class="w-full bg-gray-900 shadow-lg overflow-hidden">
		<div
			class="flex justify-between items-center cursor-pointer select-none transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600/50"
			@click="toggleCollapse"
			:aria-expanded="isOpen"
			role="button"
			tabindex="0"
			@keydown.enter="toggleCollapse"
			@keydown.space.prevent="toggleCollapse"
		>
			<div class="flex items-center gap-3">
				<u-avatar :src="imageUrl" alt="Мышечная группа" size="xl" />

				<div class="flex flex-col gap-1">
					<h3 class="text-base font-bold text-gray-200 m-0">
						{{ title }}
					</h3>
					<p class="text-sm text-gray-400 m-0">
						{{ exercisesCount }} {{ getExercisesText(exercisesCount) }}
					</p>
				</div>
			</div>

			<div class="size-12 flex justify-center items-center">
				<u-icon
					name="i-heroicons-chevron-down-20-solid"
					class="text-gray-200 text-xl transition-transform duration-300"
					:class="{ 'rotate-180': isOpen }"
				/>
			</div>
		</div>

		<Transition
			enter-active-class="transition-all duration-300 ease-out"
			enter-from-class="opacity-0 -translate-y-2"
			enter-to-class="opacity-100 translate-y-0"
			leave-active-class="transition-all duration-200 ease-in"
			leave-from-class="opacity-100 translate-y-0"
			leave-to-class="opacity-0 -translate-y-2"
		>
			<div v-if="isOpen">
				<slot />
			</div>
		</Transition>
	</u-card>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

defineProps({
	title: {
		type: String,
		required: true,
	},
	exercisesCount: {
		type: Number,
		required: true,
	},
	imageUrl: {
		type: String,
		default: 'https://via.placeholder.com/40',
	},
})

const isOpen = ref(false)

function toggleCollapse() {
	isOpen.value = !isOpen.value
}

function getExercisesText(count: number): string {
	if (count === 1) return 'упражнение'
	if (count >= 2 && count <= 4) return 'упражнения'
	return 'упражнений'
}
</script>

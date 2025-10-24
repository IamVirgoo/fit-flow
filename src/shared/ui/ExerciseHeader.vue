<template>
	<div class="flex flex-col gap-3">
		<h2 class="text-xl font-bold text-gray-200 m-0">
			{{ title }}
		</h2>

		<div class="flex gap-2">
			<u-badge :label="tag" color="neutral" variant="solid" size="md" />

			<u-badge
				v-if="getDifficultyText"
				:label="getDifficultyText"
				:color="getDifficultyColor"
				variant="solid"
				size="md"
			/>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps({
	title: {
		type: String,
		default: '',
	},
	tag: {
		type: String,
		default: '',
	},
	difficulty: {
		type: String,
		default: '',
	},
})

const getDifficultyText = computed(() => {
	const difficulty = props.difficulty
	if (difficulty === 'easy') return 'Легкий'
	if (difficulty === 'medium') return 'Средний'
	if (difficulty === 'hard') return 'Сложный'
	return ''
})

const getDifficultyColor = computed(() => {
	const difficulty = props.difficulty
	if (difficulty === 'easy') return 'success'
	if (difficulty === 'medium') return 'warning'
	if (difficulty === 'hard') return 'error'
	return 'neutral'
})
</script>

<template>
	<div class="flex items-center gap-2">
		<u-button
			variant="soft"
			icon="i-lucide-arrow-left"
			color="neutral"
			square
			:disabled="currentNumber === 1"
			@click="$emit('back')"
		/>
		<u-progress :model-value="currentNumber" :max="10" color="neutral" />
	</div>
</template>

<script lang="ts" setup>
type Props = {
	currentNumber: number
}

type Emits = {
	(e: 'back'): void
}

defineProps<Props>()
defineEmits<Emits>()
</script>

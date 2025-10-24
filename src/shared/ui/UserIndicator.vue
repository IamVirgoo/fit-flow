<template>
	<div class="flex items-center gap-2">
		<u-avatar :src="imageUrl" :alt="name" class="size-12" />

		<div class="flex flex-col gap-1">
			<p class="text-gray-400 text-base">Добро пожаловать</p>
			<p class="text-gray-200 text-xl font-bold">{{ name }}👋</p>
		</div>
	</div>
</template>

<script lang="ts" setup>
type Props = {
	name?: string
	imageUrl?: string
	loading?: boolean
}

withDefaults(defineProps<Props>(), {
	name: '',
	imageUrl: '',
	loading: false,
})
</script>

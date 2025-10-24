<template>
	<div class="flex flex-col gap-6 w-full">
		<!-- Photos Carousel -->
		<u-carousel
			v-if="photoUrls && photoUrls.length > 0"
			v-slot="{ item }"
			:items="photoUrls"
			class="overflow-hidden shadow-md"
			dots
		>
			<img :src="item" alt="" class="w-full h-[200px] object-cover rounded-xl" />
		</u-carousel>

		<!-- Video Player -->
		<div v-if="videoUrl" class="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-800">
			<video
				:src="getVideoUrl(videoUrl)"
				class="w-full h-full object-contain bg-black"
				controls
				preload="metadata"
			>
				<source :src="getVideoUrl(videoUrl)" type="video/mp4" />
				Ваш браузер не поддерживает видео.
			</video>
		</div>
	</div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'

defineProps({
	photoUrls: {
		type: Array as PropType<string[]>,
		default: () => [],
	},
	videoUrl: {
		type: String,
		default: '',
	},
})

function getVideoUrl(url: string): string {
	// Для случая, когда URL уже является прямой ссылкой на видео-файл
	if (url.match(/\.(mp4|webm|ogg|mov)($|\?)/i)) {
		return url
	}

	// Если URL не соответствует ни одному из условий, возвращаем исходный URL
	return url
}
</script>

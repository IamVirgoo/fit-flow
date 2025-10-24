<template>
	<div
		class="bg-gray-900 rounded-xl overflow-hidden shadow-lg cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 flex items-center justify-between"
		@click="navigateToExercise"
		role="link"
		tabindex="0"
		@keydown.enter="navigateToExercise"
	>
		<div class="flex-1 pr-3">
			<h3 class="text-base font-semibold text-gray-200 m-0 leading-snug line-clamp-2">
				{{ title }}
			</h3>
		</div>

		<div class="size-10 rounded-lg overflow-hidden flex-shrink-0">
			<u-avatar
				:src="imageUrl"
				:alt="title"
				class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
			/>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

type Props = {
	id: number
	title: string
	imageUrl?: string
	training?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	imageUrl: '',
	training: false,
})

const router = useRouter()

const navigateToExercise = () => {
	router.push(`/exercise/${props.id}?training=${props.training}`)
}
</script>

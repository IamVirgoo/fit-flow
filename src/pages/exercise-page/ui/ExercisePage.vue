<template>
	<template v-if="getExerciseState === 'pending'"></template>

	<template v-else-if="exercise">
		<u-container class="p-0 flex flex-col gap-6">
			<exercise-header
				:title="exercise.name"
				:difficulty="exercise.difficulty"
				:tag="exercise.type === 'compound' ? 'Комплексное' : 'Изолированное'"
			/>

			<exercise-media :photo-urls="exercise.photo_urls" :video-url="exercise.video_url" />

			<template v-if="!isTraining">
				<exercise-details
					:description="exercise.description"
					:equipment="exercise.equipment"
					:muscles="exercise.muscles as IMuscle[]"
				/>
			</template>
		</u-container>
	</template>
</template>

<script lang="ts" setup>
import { useExercisePage } from '@/pages/exercise-page/model'
import ExerciseHeader from '@/shared/ui/ExerciseHeader.vue'
import ExerciseMedia from '@/shared/ui/ExerciseMedia.vue'
import ExerciseDetails from '@/shared/ui/ExerciseDetails.vue'
import type { IMuscle } from '@/entities/muscle'

const { exercise, isTraining, getExerciseState } = useExercisePage()
</script>

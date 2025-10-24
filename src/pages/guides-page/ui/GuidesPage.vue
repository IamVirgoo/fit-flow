<template>
	<u-container class="p-0 pt-5">
		<p class="text-xl font-bold pb-4">
			{{ t('meta.pages.guides.title') }}
		</p>

		<div class="flex flex-col gap-4">
			<template v-if="getMusclesState === 'pending'"></template>
			<template v-else>
				<muscle-group
					v-for="(muscle, index) in muscles"
					:key="`muscle-group-${muscle.name}-${index}`"
					:title="t(`guides.muscles.${muscle.name.toLocaleLowerCase()}`)"
					:image-url="muscle.photo"
					:exercises-count="muscle.exercises ? muscle.exercises.length : 0"
				>
					<template v-if="muscle.exercises && muscle.exercises.length !== 0">
						<div class="flex flex-col gap-4 pt-4">
							<template
								v-for="(exercise, exercise_index) in muscle.exercises"
								:key="`${muscle.name}-exercise-${exercise_index}`"
							>
								<exercise-card
									:id="exercise.id"
									:title="exercise.name"
									:image-url="exercise.photo_urls[0]"
								/>
							</template>
						</div>
					</template>
				</muscle-group>
			</template>
		</div>
	</u-container>
</template>

<script lang="ts" setup>
import { useGuidesPage } from '@/pages/guides-page/model'
import { MuscleGroup } from '@/widgets/muscle-group'
import ExerciseCard from '@/shared/ui/ExerciseCard.vue'

const {
	t,

	muscles,
	getMusclesState,
} = useGuidesPage()
</script>

<template>
	<div class="flex flex-col gap-6">
		<!-- Description Section -->
		<div class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold m-0 text-white">Описание</h2>
			<p class="text-base leading-relaxed m-0 text-gray-200">
				{{ description }}
			</p>
		</div>

		<!-- Equipment Section -->
		<div class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold m-0 text-white">Оборудование</h2>
			<p class="text-base leading-relaxed m-0 text-gray-200">
				{{ equipment }}
			</p>
		</div>

		<!-- Muscles Section -->
		<div class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold m-0 text-white">Задействованные мышцы</h2>

			<div class="flex flex-col gap-4">
				<UCard v-for="(muscle, index) in muscles" :key="index" class="bg-gray-800">
					<div class="flex gap-3">
						<!-- Muscle Photo -->
						<div
							class="w-[60px] h-[60px] rounded-lg overflow-hidden bg-gray-700 flex-shrink-0"
						>
							<img
								:src="getMusclePhotoUrl(muscle.name)"
								:alt="getMuscleNameTranslate(muscle.name)"
								class="w-full h-full object-cover"
							/>
						</div>

						<!-- Muscle Info -->
						<div class="flex-1 flex flex-col gap-2">
							<h3 class="text-base font-semibold m-0 text-white">
								{{ getMuscleNameTranslate(muscle.name) }}
							</h3>

							<!-- Progress Bar -->
							<div class="flex items-center gap-2">
								<u-progress
									:model-value="
										getMuscleInvolvementPercentage(muscle.muscles_involved)
									"
									color="neutral"
									size="sm"
									class="flex-1"
								/>
								<span class="text-sm min-w-[40px] text-right text-gray-200">
									{{ getMuscleInvolvementPercentage(muscle.muscles_involved) }}%
								</span>
							</div>
						</div>
					</div>

					<!-- Muscle Description -->
					<p
						v-if="muscle.description"
						class="mt-3 mb-0 text-sm leading-snug text-gray-300"
					>
						{{ muscle.description }}
					</p>
				</UCard>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { i18n } from '@/shared/config/i18n'

const props = defineProps({
	description: {
		type: String,
		default: '',
	},
	equipment: {
		type: String,
		default: '',
	},
	muscles: {
		type: Array as PropType<
			{
				description: string
				id: number
				muscles_involved: number
				name: string
				photo: string
			}[]
		>,
		default: () => [],
	},
})

const t = i18n.global.t

function getMuscleNameTranslate(muscleName: string | null): string {
	if (!muscleName) return ''

	return t(`guides.muscles.${muscleName.toLowerCase()}`)
}

function getMuscleInvolvementPercentage(muscleInvolvement: number | null): number {
	if (muscleInvolvement === null) return 0
	return Math.round(muscleInvolvement * 100)
}

function getMusclePhotoUrl(muscleName: string | null): string {
	if (!muscleName) return ''

	return props.muscles.filter((el) => el.name === muscleName)[0].photo || ''
}
</script>

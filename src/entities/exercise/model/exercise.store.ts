import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { IExerciseWithMuscles } from '@/entities/exercise'
import type { RequestState } from '@/shared/types'
import * as api from '../api'

export const useExerciseStore = defineStore('exercise', () => {
	const _exercises = ref<IExerciseWithMuscles[]>([])
	const _exercise = ref<IExerciseWithMuscles | null>(null)

	const _getExercisesState = ref<RequestState>(null)
	const _getExerciseState = ref<RequestState>(null)

	const exercises = computed<IExerciseWithMuscles[]>(() => _exercises.value)
	const exercise = computed<IExerciseWithMuscles | null>(() => _exercise.value)

	const getExercisesState = computed(() => _getExercisesState.value)
	const getExerciseState = computed(() => _getExerciseState.value)

	const getExercises = async () => {
		_getExercisesState.value = 'pending'

		try {
			const result = await api.getExercises()

			if (result.status === 200) {
				_exercises.value = result.data
				_getExercisesState.value = 'success'
			} else {
				_getExercisesState.value = 'error'
			}

			return result
		} catch (e) {
			console.error(e)
			_getExercisesState.value = 'error'
		}
	}

	const getExercise = async (id: number) => {
		_getExerciseState.value = 'pending'

		try {
			const result = await api.getExercise(id)

			if (result.status === 200) {
				_exercise.value = result.data
				_getExerciseState.value = 'success'
			} else {
				_getExerciseState.value = 'error'
			}

			return result
		} catch (e) {
			console.error(e)
			_getExerciseState.value = 'error'
		}
	}

	return {
		exercises,
		exercise,

		getExercisesState,
		getExerciseState,

		getExercises,
		getExercise,
	}
})

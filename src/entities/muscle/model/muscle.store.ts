import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { IMuscleWithExercises } from '@/entities/muscle/model/interfaces'
import type { RequestState } from '@/shared/types'
import * as api from '../api'

export const useMuscleStore = defineStore('muscle', () => {
	const _muscles = ref<IMuscleWithExercises[]>([])
	const _getMusclesState = ref<RequestState>(null)

	const muscles = computed(() => _muscles.value)
	const getMusclesState = computed(() => _getMusclesState.value)

	const getMuscles = async () => {
		_getMusclesState.value = 'pending'

		try {
			const result = await api.getMuscles()

			if (result.status === 200) {
				_muscles.value = result.data
				_getMusclesState.value = 'success'
			} else {
				_getMusclesState.value = 'error'
			}

			return result
		} catch (e) {
			console.error(e)
			_getMusclesState.value = 'error'
		}
	}

	return {
		muscles,
		getMusclesState,

		getMuscles,
	}
})

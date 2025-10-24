import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { IWorkout } from '@/entities/workout'
import type { RequestState } from '@/shared/types'
import * as api from '../api'

export const useWorkoutStore = defineStore('workout', () => {
	const _workouts = ref<IWorkout[]>([])
	const _workout = ref<IWorkout | null>(null)

	const _getWorkoutsState = ref<RequestState>(null)
	const _getWorkoutState = ref<RequestState>(null)

	const workouts = computed<IWorkout[]>(() => _workouts.value)
	const workout = computed<IWorkout | null>(() => _workout.value)

	const getWorkoutsState = computed<RequestState>(() => _getWorkoutsState.value)
	const getWorkoutState = computed<RequestState>(() => _getWorkoutState.value)

	const updateWorkout = (workout: IWorkout | null) => {
		_workout.value = workout
	}

	const updateWorkouts = (workouts: IWorkout[]) => {
		_workouts.value = workouts
	}

	const getWorkout = async (id: number) => {
		_getWorkoutState.value = 'pending'

		try {
			const result = await api.getWorkout(id)

			if (result.status === 200) {
				updateWorkout(result.data)
				_getWorkoutState.value = 'success'
			} else {
				_getWorkoutState.value = 'error'
			}

			return result
		} catch (e) {
			console.error(e)
			_getWorkoutState.value = 'error'
		}
	}

	return {
		workouts,
		workout,

		getWorkoutsState,
		getWorkoutState,

		updateWorkouts,
		updateWorkout,

		getWorkout,
	}
})

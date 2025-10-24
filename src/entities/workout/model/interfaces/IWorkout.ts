import type { IWorkoutExercise } from '@/entities/workout'

export interface IWorkout {
	id: number
	name: string
	description: string
	date_time: string
	status: boolean
	notes: string
	exercises: IWorkoutExercise[]
}

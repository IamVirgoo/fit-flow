import type { IWorkout } from '@/entities/workout'

export interface IProgram {
	id: number
	user_id: number
	name: string
	description: string
	workouts: IWorkout[]
}

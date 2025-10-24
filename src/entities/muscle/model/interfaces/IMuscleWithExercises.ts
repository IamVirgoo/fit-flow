import type { IExercise } from '@/entities/exercise'

export interface IMuscleWithExercises {
	id: number
	name: string
	photo: string
	description: string
	exercises: IExercise[]
}

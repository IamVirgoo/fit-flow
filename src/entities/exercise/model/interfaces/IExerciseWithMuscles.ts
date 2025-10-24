import type { IMuscle } from '@/entities/muscle'

export interface IExerciseWithMuscles {
	id: number
	name: string
	photo_urls: string[]
	type: string
	video_url: string
	muscles_involved: number
	description: string
	difficulty: string
	equipment: string
	muscles: IMuscle[]
}

import type { Gender, Level, Placement, Purpose } from '@/entities/user'

export interface IUser {
	id: number
	first_name: string
	last_name: string
	weight: number
	height: number
	gender: Gender
	birthday: string
	purpose: Purpose
	placement: Placement
	level: Level
	trainCount: number
	foodPrompt: string
}

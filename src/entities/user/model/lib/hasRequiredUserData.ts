import type { IUser } from '@/entities/user'

export const hasRequiredUserData = (userData: IUser): boolean => {
	const requiredFields = [
		'weight',
		'height',
		'gender',
		'birthday',
		'training_count',
		'level',
		'purpose',
		'placement',
	]

	return requiredFields.every((field) => Boolean(userData[field as keyof IUser]))
}

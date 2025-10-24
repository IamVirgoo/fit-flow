import { http } from '@/shared/api/http.ts'

export const getExercises = async () => {
	return await http().get('/api/gym/exercises')
}

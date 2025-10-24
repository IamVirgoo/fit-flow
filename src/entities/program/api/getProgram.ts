import { http } from '@/shared/api/http.ts'

export const getProgram = async () => {
	return await http().get('/api/gym/program/workouts')
}

import { http } from '@/shared/api/http.ts'

export const getWorkout = async (id: number) => {
	return await http().get(`/api/gym/workouts/${id}`)
}

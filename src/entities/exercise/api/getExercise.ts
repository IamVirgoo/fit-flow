import { http } from '@/shared/api/http.ts'

export const getExercise = (id: number) => {
	return http().get(`/api/gym/exercises/${id}`)
}

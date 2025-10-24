import { http } from '@/shared/api/http.ts'

export const getMuscles = async () => {
	return http().get(`/api/gym/muscles/with-exercises`)
}

import { http } from '@/shared/api/http.ts'

export const getUser = async () => {
	return http().get('/api/gym/users/profile')
}

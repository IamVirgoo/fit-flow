import { http } from '@/shared/api/http.ts'

export const refresh = async () => {
	return http().get('/api/auth/refresh')
}

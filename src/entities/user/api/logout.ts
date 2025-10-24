import { http } from '@/shared/api/http.ts'

export const logout = async () => {
	return http().get('/api/auth/logout')
}

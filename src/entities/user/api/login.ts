import { http } from '@/shared/api/http.ts'
import type { AxiosResponse } from 'axios'

export const login = async () => {
	return http().get('/api/auth/google/login')
}

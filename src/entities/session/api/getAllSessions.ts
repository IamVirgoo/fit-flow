import { http } from '@/shared/api/http.ts'

export const getAllSessions = async (id: number) => {
	return await http().get(`/api/gpt/users/${id}/sessions`)
}

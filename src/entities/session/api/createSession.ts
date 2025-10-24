import { http } from '@/shared/api/http.ts'

export const createSession = async (input: {
	session_name: string
	session_description: string
}) => {
	return await http().post(`/api/gym/gpt/session`, input)
}

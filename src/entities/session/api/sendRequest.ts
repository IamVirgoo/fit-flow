import { http } from '@/shared/api/http.ts'

export const sendRequest = async (sessionId: string, prompt: string) => {
	return await http().post(`/api/gym/gpt/sessions/${sessionId}/prompt`, { prompt: prompt })
}

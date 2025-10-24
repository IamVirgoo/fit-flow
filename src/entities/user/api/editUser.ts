import { http } from '@/shared/api/http.ts'
import type { EditUserInput } from '@/entities/user'

export const editUser = async (input: EditUserInput) => {
	try {
		return await http().put('/api/gym/users', input)
	} catch (e) {
		console.error(e)
	}
}

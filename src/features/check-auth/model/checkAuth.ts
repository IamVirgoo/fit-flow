import { useUserStore } from '@/entities/user'

export const checkAuth = async () => {
	const { getUser } = useUserStore()

	await getUser()
}

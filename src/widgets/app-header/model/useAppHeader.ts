import { storeToRefs } from 'pinia'
import { useUserStore } from '@/entities/user'

export function useAppHeader() {
	const { user, getUserState } = storeToRefs(useUserStore())

	return {
		user,
		getUserState,
	}
}

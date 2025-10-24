import { i18n } from '@/shared/config/i18n'
import { useUserStore } from '@/entities/user'

export function useLoginWithGoogle() {
	const t = i18n.global.t

	const { login } = useUserStore()

	const handleLogin = async () => {
		await login()
	}

	return {
		t,

		handleLogin,
	}
}

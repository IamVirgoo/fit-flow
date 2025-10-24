import { i18n } from '@/shared/config/i18n'

export function useHomePage() {
	const t = i18n.global.t

	return {
		t,
	}
}

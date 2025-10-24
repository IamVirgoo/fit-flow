import { i18n } from '@/shared/config/i18n'
import { onMounted, ref } from 'vue'

export function useAuthForm() {
	const t = i18n.global.t

	const showContent = ref(false)

	onMounted(() => {
		setTimeout(() => {
			showContent.value = true
		}, 200)
	})

	return {
		t,

		showContent,
	}
}

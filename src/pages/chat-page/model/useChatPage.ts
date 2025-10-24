import { i18n } from '@/shared/config/i18n'
import { storeToRefs } from 'pinia'
import { useSessionStore } from '@/entities/session/model/session.store.ts'
import { useUserStore } from '@/entities/user'
import { useRoute } from 'vue-router'
import { computed, onMounted, watch } from 'vue'

export function useChatPage() {
	const t = i18n.global.t

	const { sessions, getSessionsState } = storeToRefs(useSessionStore())
	const { user } = storeToRefs(useUserStore())
	const { getSessions } = useSessionStore()

	const { params } = useRoute()

	const currentSession = computed(
		() => sessions.value.filter((el) => el.session_id === params.id)[0],
	)

	onMounted(async () => {
		if (user.value && getSessionsState.value === null) {
			await getSessions(user.value.id)
		}
	})

	watch(
		user,
		async (newUser) => {
			if (newUser && getSessionsState.value === null) {
				await getSessions(newUser.id)
			}
		},
		{ immediate: false },
	)

	return {
		t,

		getSessionsState,
		currentSession,
	}
}

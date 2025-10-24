import { storeToRefs } from 'pinia'
import { useUserStore } from '@/entities/user'
import { useSessionStore } from '@/entities/session/model/session.store.ts'
import { onMounted, watch } from 'vue'
import { i18n } from '@/shared/config/i18n'

export function useChatsPage() {
	const t = i18n.global.t

	const { user } = storeToRefs(useUserStore())
	const { sessions, getSessionsState, createSessionState } = storeToRefs(useSessionStore())
	const { createSession, getSessions } = useSessionStore()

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

	watch([sessions, getSessionsState, user], async ([currentSessions, state, currentUser]) => {
		if (
			currentUser &&
			state === 'success' &&
			currentSessions.length === 0 &&
			createSessionState.value === null
		) {
			await createSession({
				session_name: 'Тренировочный ассистент',
				session_description: 'Получите персональные рекомендации по тренировкам',
			})

			if (createSessionState.value === 'success') {
				await getSessions(user.value?.id as number)
			}
		}
	})

	return {
		t,

		sessions,

		getSessionsState,
		createSessionState,
	}
}

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { ISession } from '@/entities/session'
import type { RequestState } from '@/shared/types'
import * as api from '../api'

export const useSessionStore = defineStore('session', () => {
	const _sessions = ref<ISession[]>([])
	const _session = ref<ISession | null>(null)

	const _getSessionsState = ref<RequestState>(null)
	const _getSessionState = ref<RequestState>(null)
	const _createSessionState = ref<RequestState>(null)

	const sessions = computed(() => _sessions.value)
	const session = computed(() => _session.value)

	const getSessionsState = computed(() => _getSessionsState.value)
	const getSessionState = computed(() => _getSessionState.value)
	const createSessionState = computed(() => _createSessionState.value)

	const getSessions = async (id: number) => {
		_getSessionsState.value = 'pending'

		try {
			const result = await api.getAllSessions(id)

			if (result.status === 200) {
				_sessions.value = result.data
				_getSessionsState.value = 'success'
			} else {
				_getSessionsState.value = 'error'
			}
		} catch (e) {
			_getSessionsState.value = 'error'
			console.error(e)
		}
	}

	const createSession = async (input: { session_name: string; session_description: string }) => {
		_createSessionState.value = 'pending'

		try {
			const result = await api.createSession(input)

			if (result.status === 201 || result.status === 200) {
				_session.value = result.data
				_createSessionState.value = 'success'
			} else {
				_createSessionState.value = 'error'
			}
		} catch (e) {
			_createSessionState.value = 'error'
			console.error(e)
		}
	}

	return {
		sessions,
		session,

		getSessionsState,
		getSessionState,
		createSessionState,

		getSessions,
		createSession,
	}
})

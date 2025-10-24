import type { IUser } from './interfaces'
import type { RequestState } from '@/shared/types'
import type { AxiosError } from 'axios'
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useErrorStore } from '@/entities/error/model'
import { i18n } from '@/shared/config/i18n'
import * as api from '@/entities/user/api'
import type { EditUserInput } from '@/entities/user'

export const useUserStore = defineStore('user', () => {
	const t = i18n.global.t
	const router = useRouter()

	const { addError, removeError } = useErrorStore()

	const _user = ref<IUser | null>(null)
	const _getUserState = ref<RequestState>(null)
	const _loginState = ref<RequestState>(null)
	const _logoutState = ref<RequestState>(null)
	const _refreshState = ref<RequestState>(null)
	const _editUserState = ref<RequestState>(null)

	const user = computed<IUser | null>(() => _user.value)
	const getUserState = computed<RequestState>(() => _getUserState.value)
	const loginState = computed<RequestState>(() => _loginState.value)
	const logoutState = computed<RequestState>(() => _logoutState.value)
	const refreshState = computed<RequestState>(() => _refreshState.value)
	const editUserState = computed<RequestState>(() => _editUserState.value)

	const editUser = async (input: EditUserInput) => {
		_editUserState.value = 'pending'

		try {
			const result = await api.editUser(input)

			if (result && result.status === 200) {
				_user.value = result.data
				_editUserState.value = 'success'

				await router.push('/')
			} else {
				_editUserState.value = 'error'
			}

			return result
		} catch (e) {
			_editUserState.value = 'error'
		}
	}

	const refresh = async () => {
		_refreshState.value = 'pending'
		try {
			const result = await api.refresh()

			if (result.status === 200) {
				_refreshState.value = 'success'
			} else {
				_refreshState.value = 'error'
			}

			return result
		} catch (e) {
			_refreshState.value = 'error'
			console.error(e)
		}
	}

	const getUser = async () => {
		_getUserState.value = 'pending'

		try {
			const result = await api.getUser()

			if (result.status === 200) {
				_user.value = result.data
				_getUserState.value = 'success'
			} else {
				_getUserState.value = 'error'
				return
			}

			return result
		} catch (e) {
			if ((e as AxiosError).response?.status === 401) {
				await refresh().then(async (result) => {
					if (result?.status === 200) {
						await api.getUser().then((result) => {
							if (result.status === 200) {
								_user.value = result.data
								_getUserState.value = 'success'
							}
						})
					} else {
						_getUserState.value = 'error'
						await router.push('/auth')
					}
				})
			} else {
				_getUserState.value = 'error'
				console.error(e)
			}
		}
	}

	const login = async () => {
		_loginState.value = 'pending'
		try {
			const result = await api.login()

			if (result.status === 401) {
				_loginState.value = 'error'
				return
			} else if (result.status === 200) {
				removeError({
					code: 401,
					namespace: 'AUTH',
					message: t('auth.request_errors.invalid'),
					field: '',
				})
				_loginState.value = 'success'

				window.location.href = result.data.redirect_url
			}

			return result
		} catch (e) {
			_loginState.value = 'error'

			if ((e as AxiosError).status === 401) {
				addError({
					code: (e as AxiosError).status as number,
					namespace: 'AUTH',
					message: t('auth.request_errors.invalid'),
					field: '',
				})
			}

			console.error(e)
		}
	}

	const logout = async () => {
		_logoutState.value = 'pending'
		try {
			const result = await api.logout()

			if (result.status === 200) {
				_logoutState.value = 'success'
				window.location.reload()
			} else {
				_logoutState.value = 'error'
			}

			return result
		} catch (e) {
			console.error(e)
			_logoutState.value = 'error'
		}
	}

	return {
		user,
		getUserState,
		loginState,
		logoutState,
		refreshState,
		editUserState,
		login,
		logout,
		getUser,
		editUser,
	}
})

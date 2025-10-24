import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { IProgram } from '@/entities/program'
import type { RequestState } from '@/shared/types'
import * as api from '../api'

export const useProgramStore = defineStore('program', () => {
	const _program = ref<IProgram | null>(null)
	const _getProgramState = ref<RequestState>(null)

	const program = computed<IProgram | null>(() => _program.value)
	const getProgramState = computed<RequestState>(() => _getProgramState.value)

	const getProgram = async () => {
		_getProgramState.value = 'pending'

		try {
			const result = await api.getProgram()

			if (result.status === 200) {
				_program.value = result.data
				_getProgramState.value = 'success'
			} else {
				_getProgramState.value = 'error'
			}

			return result
		} catch (e) {
			console.error(e)
			_getProgramState.value = 'error'
		}
	}

	return {
		program,
		getProgramState,

		getProgram,
	}
})

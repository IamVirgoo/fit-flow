import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { IError } from '@/entities/error/model/interfaces'

export const useErrorStore = defineStore('error', () => {
	const errors = ref<IError[]>([])

	const addError = (error: IError) => {
		const isDuplicate = errors.value.some(
			(existingError) => existingError.message === error.message,
		)

		if (!isDuplicate) {
			errors.value.push(error)
		}
	}

	const removeError = (error: IError) => {
		errors.value = errors.value.filter((el) => el !== error)
	}

	return {
		errors,
		addError,
		removeError,
	}
})

import { i18n } from '@/shared/config/i18n'
import { useUserStore } from '@/entities/user'
import { storeToRefs } from 'pinia'
import { reactive, ref, computed } from 'vue'
import {
	genderOptions,
	levelOptions,
	placeOptions,
	purposeOptions,
	trainCountOptions,
} from '@/shared/lib'

type SettingsFormData = {
	firstName: string
	lastName: string
	birthday: string
	gender: string
	weight: number | undefined
	height: number | undefined
	purpose: string
	place: string
	level: string
	trainCount: number
	comment: string
}

export function useSettingsForm() {
	const t = i18n.global.t
	const toast = useToast()

	const { user, logoutState } = storeToRefs(useUserStore())
	const { editUser, logout } = useUserStore()

	const isSaving = ref(false)

	const formData = reactive<SettingsFormData>({
		firstName: user.value?.first_name || '',
		lastName: user.value?.last_name || '',
		birthday: user.value?.birthday || '',
		gender: user.value?.gender || 'male',
		weight: user.value?.weight,
		height: user.value?.height,
		purpose: user.value?.purpose || 'gain',
		place: user.value?.placement || 'home',
		level: user.value?.level || 'new',
		trainCount: user.value?.trainCount || 3,
		comment: user.value?.foodPrompt || '',
	})

	// Сохраняем начальное состояние для сравнения
	const initialFormData = reactive<SettingsFormData>({
		firstName: user.value?.first_name || '',
		lastName: user.value?.last_name || '',
		birthday: user.value?.birthday || '',
		gender: user.value?.gender || 'male',
		weight: user.value?.weight,
		height: user.value?.height,
		purpose: user.value?.purpose || 'gain',
		place: user.value?.placement || 'home',
		level: user.value?.level || 'new',
		trainCount: user.value?.trainCount || 3,
		comment: user.value?.foodPrompt || '',
	})

	// Вычисляемое свойство для проверки изменений
	const hasChanges = computed(() => {
		return Object.keys(formData).some((key) => {
			const formKey = key as keyof SettingsFormData
			return formData[formKey] !== initialFormData[formKey]
		})
	})

	const saveSettings = async () => {
		isSaving.value = true

		try {
			console.log('Сохранение настроек:', formData)

			await editUser({
				birthday: formData.birthday,
				first_name: user.value?.first_name as string,
				food_prompt: formData.comment || '',
				gender: formData.gender as string,
				height: formData.height as number,
				last_name: user.value?.last_name as string,
				level: formData.level as string,
				placement: formData.place as string,
				purpose: formData.purpose as string,
				training_count: formData.trainCount as number,
				weight: formData.weight as number,
			})

			// Обновляем начальное состояние после успешного сохранения
			Object.assign(initialFormData, formData)

			toast.add({
				description: t('settings.messages.saveSuccess'),
				color: 'success',
			})
		} catch (error) {
			console.error('Ошибка сохранения настроек:', error)
		} finally {
			isSaving.value = false
		}
	}

	const handleLogout = async () => {
		await logout()
	}

	return {
		t,
		formData,
		isSaving,
		hasChanges,
		logoutState,
		saveSettings,
		handleLogout,
	}
}

import { i18n } from '@/shared/config/i18n'
import { useUserStore } from '@/entities/user'
import { storeToRefs } from 'pinia'
import { computed, reactive, ref } from 'vue'
import { questions } from '@/widgets/on-boarding/lib'

type FormData = {
	birthday?: string
	gender?: string
	weight?: number
	height?: number
	purpose?: string
	place?: string
	level?: string
	train_count?: number
	comment?: string
}

export function useOnBoarding() {
	const t = i18n.global.t

	const { user } = storeToRefs(useUserStore())
	const { editUser } = useUserStore()

	const currentQuestion = ref<number>(1)
	const currentQuestionData = computed(
		() => questions().filter((el) => el.id === currentQuestion.value)[0],
	)

	const formData = reactive<FormData>({
		birthday: undefined,
		gender: 'male',
		weight: undefined,
		height: undefined,
		purpose: 'gain',
		place: 'home',
		level: 'new',
		train_count: undefined,
		comment: undefined,
	})

	const isCurrentQuestionValid = computed(() => {
		const type = currentQuestionData.value.type
		const value = formData[type]

		if (type === 'birthday' || type === 'weight' || type === 'height') {
			return !!value
		}

		if (type === 'gender' || type === 'place' || type === 'level' || type === 'purpose') {
			return true
		}

		return true
	})

	const prevQuestion = () => {
		if (currentQuestion.value !== 1) {
			currentQuestion.value = currentQuestion.value - 1
		}
	}

	const nextQuestion = async () => {
		if (isCurrentQuestionValid.value) {
			if (currentQuestion.value === questions().length) {
				await submitForm()
			} else {
				currentQuestion.value = currentQuestion.value + 1
			}
		}
	}

	const submitForm = async () => {
		console.log('Отправка формы:', formData)

		await editUser({
			birthday: `${formData.birthday}T00:00:00Z`,
			first_name: user.value?.first_name as string,
			food_prompt: formData.comment || '',
			gender: formData.gender as string,
			height: formData.height as number,
			last_name: user.value?.last_name as string,
			level: formData.level as string,
			placement: formData.place as string,
			purpose: formData.purpose as string,
			training_count: formData.train_count as number,
			weight: formData.weight as number,
		})
	}

	return {
		t,

		user,

		currentQuestion,
		currentQuestionData,
		formData,
		isCurrentQuestionValid,

		prevQuestion,
		nextQuestion,
	}
}

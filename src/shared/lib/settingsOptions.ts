import { ref } from 'vue'
import { i18n } from '@/shared/config/i18n'
import type { RadioGroupItem } from '@nuxt/ui/components/RadioGroup.vue'

const t = i18n.global.t

export const genderOptions = ref<RadioGroupItem[]>([
	{
		value: 'male',
		label: t('onboarding.questions.gender.options.male'),
	},
	{
		value: 'female',
		label: t('onboarding.questions.gender.options.female'),
	},
])

export const purposeOptions = ref<RadioGroupItem[]>([
	{
		value: 'gain',
		label: t('onboarding.questions.purpose.options.gain'),
	},
	{
		value: 'slim',
		label: t('onboarding.questions.purpose.options.slim'),
	},
	{
		value: 'stable',
		label: t('onboarding.questions.purpose.options.stable'),
	},
])

export const placeOptions = ref<RadioGroupItem[]>([
	{
		value: 'home',
		label: t('onboarding.questions.place.options.home'),
	},
	{
		value: 'gym',
		label: t('onboarding.questions.place.options.gym'),
	},
])

export const levelOptions = ref<RadioGroupItem[]>([
	{
		value: 'pro',
		label: t('onboarding.questions.level.options.pro'),
	},
	{
		value: 'medium',
		label: t('onboarding.questions.level.options.medium'),
	},
	{
		value: 'new',
		label: t('onboarding.questions.level.options.new'),
	},
])

export const trainCountOptions = ref<RadioGroupItem[]>([
	{
		value: 1,
		label: t('onboarding.questions.train_count.options.1-2'),
	},
	{
		value: 3,
		label: t('onboarding.questions.train_count.options.3-4'),
	},
	{
		value: 5,
		label: t('onboarding.questions.train_count.options.5-6'),
	},
	{
		value: 7,
		label: t('onboarding.questions.train_count.options.7+'),
	},
])

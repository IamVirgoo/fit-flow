import { i18n } from '@/shared/config/i18n'

type Question = {
	id: number
	text: string
	type:
		| 'birthday'
		| 'gender'
		| 'weight'
		| 'height'
		| 'purpose'
		| 'place'
		| 'level'
		| 'train_count'
		| 'comment'
}

const t = i18n.global.t

export const questions = (): Question[] => [
	{
		id: 1,
		text: t('onboarding.questions.birthday.label'),
		type: 'birthday',
	},
	{
		id: 2,
		text: t('onboarding.questions.gender.label'),
		type: 'gender',
	},
	{
		id: 3,
		text: t('onboarding.questions.weight.label'),
		type: 'weight',
	},
	{
		id: 4,
		text: t('onboarding.questions.height.label'),
		type: 'height',
	},
	{
		id: 5,
		text: t('onboarding.questions.purpose.label'),
		type: 'purpose',
	},
	{
		id: 6,
		text: t('onboarding.questions.place.label'),
		type: 'place',
	},
	{
		id: 7,
		text: t('onboarding.questions.level.label'),
		type: 'level',
	},
	{
		id: 8,
		text: t('onboarding.questions.train_count.label'),
		type: 'train_count',
	},
	{
		id: 9,
		text: t('onboarding.questions.comment.label'),
		type: 'comment',
	},
]

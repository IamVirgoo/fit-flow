import { createI18n } from 'vue-i18n'

import ru from '../messages/ru.json'
import en from '../messages/en.json'

export const i18n = createI18n({
	allowComposition: true,
	globalInjection: true,
	legacy: false,
	locale: 'ru',
	availableLocales: ['ru', 'en'],
	messages: {
		ru,
		en,
	},
})

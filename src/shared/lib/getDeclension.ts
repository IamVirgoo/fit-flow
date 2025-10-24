/**
 * Универсальная функция для склонения слов в русском языке
 * @param {number} count - количество
 * @param {string} form1 - форма для 1 (склад)
 * @param {string} form2 - форма для 2-4 (склада)
 * @param {string} form5 - форма для 5+ (складов)
 * @returns правильная форма слова
 */
export function getDeclension(count: number, form1: string, form2: string, form5: string) {
	const absCount = Math.abs(count)
	const lastDigit = absCount % 10
	const lastTwoDigits = absCount % 100

	if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
		return form5
	}

	if (lastDigit === 1) {
		return form1
	} else if (lastDigit >= 2 && lastDigit <= 4) {
		return form2
	} else {
		return form5
	}
}

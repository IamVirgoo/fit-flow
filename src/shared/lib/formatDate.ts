/**
 * Форматирует дату в строку формата YYYY-MM-DD
 * @param {(string | number | Date | null | undefined)} date - Значение даты для форматирования.
 * Может быть строкой ISO, timestamp (числом), объектом Date, null или undefined.
 * @returns {string | undefined} Строка с датой в формате YYYY-MM-DD или undefined, если:
 * - передан пустой аргумент (null/undefined)
 * - значение не может быть преобразовано в валидную дату
 * @example
 * // Возврат строки:
 * formatDate('2023-01-15T12:30:00Z'); // '2023-01-15'
 * formatDate(1673788800000); // '2023-01-15'
 * formatDate(new Date(2023, 0, 15)); // '2023-01-15'
 *
 * // Возврат undefined:
 * formatDate(null);
 * formatDate('invalid-date');
 */
export function formatDate(date: string | number | Date | undefined | null): string | undefined {
	if (!date) return undefined

	const dateObj = new Date(date)
	return !isNaN(dateObj.getTime()) ? dateObj.toISOString().split('T')[0] : undefined
}

/**
 * Форматирует дату в строку формата DD.MM.YYYY - HH:mm
 * @param {(string | number | Date | null | undefined)} date - Значение даты для форматирования.
 * Может быть строкой ISO, timestamp (числом), объектом Date, null или undefined.
 * @returns {string | undefined} Строка с датой и временем в формате DD.MM.YYYY - HH:mm или undefined, если:
 * - передан пустой аргумент (null/undefined)
 * - значение не может быть преобразовано в валидную дату
 * @example
 * // Возврат строки:
 * formatDateTime('2023-01-15T12:30:00Z'); // '15.01.2023 - 12:30'
 * formatDateTime(1673788800000); // '15.01.2023 - 12:30'
 * formatDateTime(new Date(2023, 0, 15, 12, 30)); // '15.01.2023 - 12:30'
 *
 * // Возврат undefined:
 * formatDateTime(null);
 * formatDateTime('invalid-date');
 */
export function formatDateTime(
	date: string | number | Date | undefined | null,
): string | undefined {
	if (!date) return undefined

	const dateObj = new Date(date)
	if (isNaN(dateObj.getTime())) return undefined

	const pad = (n: number) => n.toString().padStart(2, '0')

	const day = pad(dateObj.getDate())
	const month = pad(dateObj.getMonth() + 1)
	const year = dateObj.getFullYear()
	const hours = pad(dateObj.getHours())
	const minutes = pad(dateObj.getMinutes())

	return `${day}.${month}.${year} - ${hours}:${minutes}`
}

export function toLocalISODate(date: Date) {
	const pad = (n: number) => n.toString().padStart(2, '0')
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

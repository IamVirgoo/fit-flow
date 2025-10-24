export class LocalStorageService {
	/**
	 * Сохраняет значение в localStorage по указанному ключу
	 * @param key Ключ для хранения значения
	 * @param value Значение для сохранения (будет преобразовано в JSON строку)
	 */
	static setItem<T>(key: string, value: T): void {
		try {
			localStorage.setItem(key, JSON.stringify(value))
		} catch (error) {
			console.error(`Ошибка при сохранении в localStorage для ключа "${key}":`, error)
		}
	}

	/**
	 * Получает значение из localStorage по ключу
	 * @param key Ключ для получения значения
	 * @returns Разобранное значение или null, если значение не найдено или разбор не удался
	 */
	static getItem<T>(key: string): T | null {
		try {
			const value = localStorage.getItem(key)
			return value ? (JSON.parse(value) as T) : null
		} catch (error) {
			console.error(`Ошибка при получении данных из localStorage для ключа "${key}":`, error)
			return null
		}
	}

	/**
	 * Удаляет конкретный элемент из localStorage
	 * @param key Ключ для удаления
	 */
	static removeItem(key: string): void {
		try {
			localStorage.removeItem(key)
		} catch (error) {
			console.error(`Ошибка при удалении элемента из localStorage для ключа "${key}":`, error)
		}
	}

	/**
	 * Очищает все элементы из localStorage
	 */
	static clear(): void {
		try {
			localStorage.clear()
		} catch (error) {
			console.error('Ошибка при очистке localStorage:', error)
		}
	}
}

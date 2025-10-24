import { computed, provide, inject, watch, type InjectionKey } from 'vue'
import { i18n } from '@/shared/config/i18n'
import { useColorMode } from '@vueuse/core'
import { LocalStorageService } from '@/shared/lib'
import type { Ref, ComputedRef } from 'vue'

type AvailableLocale = 'ru' | 'en'

/**
 * Интерфейс контекста для управления темой, цветом и локализацией
 * @interface ThemeContext
 */
interface ThemeContext {
	t: typeof i18n.global.t
	colors: string[]
	themes: string[]
	locales: string[]
	primary: ComputedRef<string>
	theme: ComputedRef<string>
	locale: ComputedRef<AvailableLocale>
	isDark: ComputedRef<boolean>
	handleColor: (color: string) => void
	handleTheme: () => void
	handleLocale: (newLocale: AvailableLocale) => void
}

const ThemeProviderSymbol: InjectionKey<ThemeContext> = Symbol('mosaic_theme_provider')

/**
 * Предоставляет контекст управления темой, цветом и локализацией для компонентов Vue
 * @param appConfig - Конфигурация приложения, полученная из useAppConfig
 * @returns Контекст с настройками темы, цвета и локали
 */
export function provideTheme(appConfig: ReturnType<typeof useAppConfig>): ThemeContext {
	const t = i18n.global.t
	const colorMode = useColorMode()

	const storedPrimaryColor = LocalStorageService.getItem<string>('fit-flow-primary-color')
	const storedLanguage = LocalStorageService.getItem<string>('fit-flow-language')
	const theme = computed(() => colorMode.value)

	const primary = computed({
		get: () => appConfig.ui?.colors?.primary || 'blue',
		set: (value: string) => {
			if (appConfig.ui?.colors) {
				appConfig.ui.colors.primary = value
			}
		},
	})

	const locale = computed({
		get: () => i18n.global.locale.value as AvailableLocale,
		set: (value: AvailableLocale) => {
			i18n.global.locale.value = value
		},
	})

	const isDark = computed({
		get: () => colorMode.value === 'dark',
		set: (_isDark: boolean) => {
			colorMode.value = _isDark ? 'dark' : 'light'
		},
	})

	const colors: string[] = ['red', 'yellow', 'green', 'blue', 'pink', 'indigo']
	const themes: string[] = ['light', 'dark']
	const locales: string[] = ['ru', 'en']

	/**
	 * Устанавливает новый основной цвет
	 * @param color - Новый цвет
	 */
	const handleColor = (color: string) => {
		if (colors.includes(color)) {
			primary.value = color
		}
	}

	/**
	 * Переключает тему между светлой и тёмной
	 */
	const handleTheme = () => {
		isDark.value = !isDark.value
	}

	/**
	 * Устанавливает новую локаль
	 * @param newLocale - Новая локаль
	 */
	const handleLocale = (newLocale: AvailableLocale) => {
		if (locales.includes(newLocale)) {
			locale.value = newLocale
		}
	}

	watch(primary, (newColor) => {
		LocalStorageService.setItem('mosaic-primary-color', newColor)
	})

	watch(locale, (newLocale) => {
		LocalStorageService.setItem('mosaic-language', newLocale)
	})

	if (storedPrimaryColor && colors.includes(storedPrimaryColor)) {
		primary.value = storedPrimaryColor
	}
	if (storedLanguage && locales.includes(storedLanguage)) {
		locale.value = storedLanguage as AvailableLocale
	}

	const themeContext: ThemeContext = {
		t,
		colors,
		themes,
		locales,
		primary,
		theme,
		locale,
		isDark,
		handleColor,
		handleTheme,
		handleLocale,
	}

	provide(ThemeProviderSymbol, themeContext)

	return themeContext
}

/**
 * Хук для получения контекста управления темой, цветом и локализацией
 * @returns Контекст с настройками темы, цвета и локали
 * @throws {Error} Если используется вне provideTheme
 */
export function useTheme(): ThemeContext {
	const themeContext = inject(ThemeProviderSymbol)

	if (!themeContext) {
		throw new Error('useTheme должен использоваться внутри provideTheme')
	}
	return themeContext
}

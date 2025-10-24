<template>
	<u-popover>
		<u-button icon="lucide:swatch-book" variant="ghost" />

		<template #content>
			<div class="flex flex-col gap-4 px-6 py-4 w-72">
				<div class="flex flex-col gap-2">
					<p class="text-xs">
						{{ t('theme.title.primary') }}
					</p>
					<div class="grid grid-cols-2 gap-1">
						<u-button
							v-for="color in colors"
							:key="color"
							:size="'sm'"
							:variant="'outline'"
							:class="{ 'bg-elevated': primary === color }"
							class="capitalize text-default ring-default"
							@click="handleColor(color)"
						>
							<template #leading>
								<span
									:style="{
										'--chip-light': `var(--color-${color}-500)`,
										'--chip-dark': `var(--color-${color}-400)`,
									}"
									class="ms-0.5 size-2 rounded-full bg-(--chip-light) dark:bg-(--chip-dark)"
								/>
							</template>
							{{ t(`theme.color.${color}`) }}
						</u-button>
					</div>
				</div>
				<div class="flex flex-col gap-2">
					<p class="text-xs">
						{{ t('theme.title.color_mode') }}
					</p>
					<div class="grid grid-cols-2 gap-1">
						<u-button
							v-for="item in themes"
							:key="item"
							:size="'sm'"
							:variant="'outline'"
							:icon="item === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
							:class="{ 'bg-elevated': theme === item }"
							class="capitalize text-default ring-default"
							@click="handleTheme"
						>
							{{ t(`theme.mode.${item}`) }}
						</u-button>
					</div>
				</div>
				<div class="flex flex-col gap-2">
					<p class="text-xs">
						{{ t('theme.title.locale') }}
					</p>
					<div class="grid grid-cols-2 gap-1">
						<u-button
							v-for="item in locales"
							:key="item"
							:size="'sm'"
							:variant="'outline'"
							:class="{ 'bg-elevated': locale === item }"
							class="capitalize text-default ring-default"
							@click="handleLocale(item as 'ru' | 'en')"
						>
							{{ t(`theme.locale.${item}`) }}
						</u-button>
					</div>
				</div>
			</div>
		</template>
	</u-popover>
</template>

<script lang="ts" setup>
import { useTheme } from '@/shared/lib/ThemeManager.ts'

const {
	t,

	colors,
	themes,
	primary,
	theme,
	locales,
	locale,

	handleColor,
	handleTheme,
	handleLocale,
} = useTheme()
</script>

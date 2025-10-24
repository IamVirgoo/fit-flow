<template>
	<check-auth>
		<slot />
	</check-auth>
</template>

<script lang="ts" setup>
import { CheckAuth } from '@/features/check-auth'
import { onMounted } from 'vue'
import { useTheme } from '@/shared/lib/ThemeManager.ts'

onMounted(() => {
	const { isDark, handleTheme, handleColor } = useTheme()

	handleColor('red')

	if (!isDark) {
		handleTheme()
	}
})
</script>

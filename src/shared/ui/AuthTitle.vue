<template>
	<div
		class="relative z-[2] flex justify-center items-center gap-2 mt-[30vh] font-display text-[64px] font-bold text-gray-100"
	>
		<span>{{ t('intro.title.fit') }}</span>
		<span class="italic">{{ t('intro.title.flow') }}</span>
	</div>
</template>

<script setup lang="ts">
import { i18n } from '@/shared/config/i18n'

const t = i18n.global.t
</script>

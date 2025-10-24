<template>
	<u-error
		:error="{
			statusCode: 404,
			statusMessage: t('meta.pages.404.title'),
			message: t('meta.pages.404.message'),
		}"
	/>
</template>

<script lang="ts" setup>
import { i18n } from '@/shared/config/i18n'

const t = i18n.global.t
</script>

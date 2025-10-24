<template>
	<u-page>
		<template v-if="route.name === 'exercise'">
			<internal-header :title="t('meta.pages.exercise.title')" />
		</template>

		<template v-else>
			<app-header />
		</template>

		<div class="pb-[120px]">
			<slot />
		</div>
	</u-page>
</template>

<script lang="ts" setup>
import { AppHeader, InternalHeader } from '@/widgets/app-header'
import { useRoute } from 'vue-router'
import { i18n } from '@/shared/config/i18n'

const t = i18n.global.t
const route = useRoute()
</script>

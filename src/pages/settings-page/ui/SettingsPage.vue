<template>
	<u-container class="p-0 pt-5">
		<p class="text-xl font-bold pb-4">
			{{ t('meta.pages.settings.title') }}
		</p>

		<settings-form />
	</u-container>
</template>

<script lang="ts" setup>
import { useSettingsPage } from '@/pages/settings-page/model'
import { SettingsForm } from '@/widgets/settings-form'

const { t } = useSettingsPage()
</script>

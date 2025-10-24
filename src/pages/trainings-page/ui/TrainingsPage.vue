<template>
	<u-container class="p-0 pt-5">
		<p class="text-xl font-bold pb-4">
			{{ t('meta.pages.trainings.title') }}
		</p>

		<div>trainings</div>
	</u-container>
</template>

<script lang="ts" setup>
import { useTrainingsPage } from '@/pages/trainings-page/model'

const { t } = useTrainingsPage()
</script>

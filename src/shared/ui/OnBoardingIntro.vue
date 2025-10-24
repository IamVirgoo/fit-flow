<template>
	<div
		v-if="showWelcome"
		class="absolute left-0 right-0 top-0 bottom-0 text-center flex flex-col items-center justify-center z-1 bg-[var(--ui-bg)] transition-opacity duration-500 ease-in"
	>
		<h1
			class="text-2xl font-bold text-center text-gray-100 transition-opacity duration-500 ease-in"
			:class="{ 'opacity-100': welcomeVisible, 'opacity-0': !welcomeVisible }"
		>
			{{ currentMessage }}
		</h1>
	</div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { i18n } from '@/shared/config/i18n'

type Props = {
	name: string
}

const props = defineProps<Props>()

const t = i18n.global.t

const showWelcome = ref<boolean>(true)
const welcomeVisible = ref<boolean>(false)
const currentStep = ref<number>(0)

const currentMessage = computed(() => {
	if (currentStep.value === 0) {
		return `${t('onboarding.hello')} ${props.name}👋`
	} else {
		return t('onboarding.come')
	}
})

const nextStep = () => {
	welcomeVisible.value = false

	setTimeout(() => {
		if (currentStep.value < 1) {
			currentStep.value++
			welcomeVisible.value = true
		} else {
			showWelcome.value = false
		}
	}, 300)
}

onMounted(() => {
	setTimeout(() => {
		welcomeVisible.value = true
	}, 300)

	setTimeout(() => {
		nextStep()
	}, 1500)

	setTimeout(() => {
		nextStep()
	}, 3000)
})
</script>

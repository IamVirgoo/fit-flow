<template>
	<div class="h-[calc(100dvh-40px)] flex flex-col justify-between">
		<on-boarding-intro :name="user?.first_name || ''" />

		<div class="flex flex-col gap-3">
			<on-boarding-progress-bar :current-number="currentQuestion" @back="prevQuestion" />
			<p class="text-xl color-gray-100 font-bold">
				{{ currentQuestionData.text }}
			</p>

			<question-field
				:type="currentQuestionData.type"
				v-model="formData[currentQuestionData.type]"
			/>
		</div>

		<u-button
			class="w-full"
			size="xl"
			:disabled="!isCurrentQuestionValid"
			@click="nextQuestion"
		>
			<p class="w-full text-center font-bold">Дальше</p>
		</u-button>
	</div>
</template>

<script lang="ts" setup>
import { useOnBoarding } from '@/widgets/on-boarding/model'
import OnBoardingIntro from '@/shared/ui/OnBoardingIntro.vue'
import OnBoardingProgressBar from '@/shared/ui/OnBoardingProgressBar.vue'
import QuestionField from '@/shared/ui/QuestionField.vue'

const {
	user,

	currentQuestion,
	currentQuestionData,
	formData,
	isCurrentQuestionValid,

	prevQuestion,
	nextQuestion,
} = useOnBoarding()
</script>

<template>
	<UChatPalette class="h-[calc(100%-64px)]">
		<UChatMessages
			:messages="chat.messages"
			:status="chat.status"
			:user="{
				side: 'left',
				variant: 'naked',
				avatar: { src: 'https://github.com/benjamincanac.png' },
			}"
			:assistant="{ icon: 'i-lucide-bot' }"
		>
			<template #content="{ message }">
				<MDC
					:value="getTextFromMessage(message)"
					:canche-key="message.id"
					class="[&_.my-5]:my-2.5 *:first:!mt-0 *:last:!mb-0 [&_.leading-7]:!leading-6"
				/>
			</template>
		</UChatMessages>

		<template #prompt>
			<UChatPrompt
				v-model="input"
				icon="i-lucide-search"
				variant="outline"
				class="border-t-0 backdrop-blur-xl rounded-full shadow-lg border border-gray-200/50 bg-white/10"
				:error="chat.error"
				@submit="onSubmit"
			/>
		</template>
	</UChatPalette>
</template>

<script lang="ts" setup>
import { Chat } from '@ai-sdk/vue'
import type { UIMessage } from 'ai'
import { getTextFromMessage } from '@nuxt/ui/utils/ai'
import { ref } from 'vue'

const messages: UIMessage[] = []
const input = ref('')

const chat = new Chat({
	messages
})

function onSubmit() {
	chat.sendMessage({ text: input.value })

	input.value = ''
}
</script>
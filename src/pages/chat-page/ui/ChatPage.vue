<template>
	<u-container class="p-0 h-[calc(100dvh-40px)]">
		<template v-if="!getSessionsState || getSessionsState === 'pending'"></template>
		<template v-else>
			<chat-header :title="currentSession.session_name" :chat-id="currentSession.session_id" />
			<chat-pallet />
		</template>
	</u-container>
</template>

<script lang="ts" setup>
import ChatHeader from '@/shared/ui/ChatHeader.vue'
import { useChatPage } from '@/pages/chat-page/model'
import { ChatPallet } from '@/widgets/chat-pallet'

const { currentSession, getSessionsState } = useChatPage()
</script>

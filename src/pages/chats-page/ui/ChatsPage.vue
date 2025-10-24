<template>
	<u-container class="p-0 pt-5">
		<p class="text-xl font-bold pb-4">
			{{ t('meta.pages.chats.title') }}
		</p>

		<div class="flex flex-col gap-4">
			<template v-if="getSessionsState === 'pending'"></template>
			<template v-else>
				<chat-card
					v-for="(chat, index) in sessions"
					:key="`chat-${chat.session_id}-${index}`"
					:id="chat.session_id"
					:title="chat.session_name"
					:description="chat.session_description"
					:is-system="true"
					:click="() => {}"
				/>
			</template>
		</div>
	</u-container>
</template>

<script lang="ts" setup>
import { useChatsPage } from '@/pages/chats-page/model'
import ChatCard from '@/shared/ui/ChatCard.vue'

const { t, sessions, getSessionsState } = useChatsPage()
</script>

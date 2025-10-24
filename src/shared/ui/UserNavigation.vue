<template>
	<div class="fixed bottom-5 left-5 right-5">
		<div class="backdrop-blur-xl rounded-full px-6 py-3 shadow-lg border border-gray-200/50">
			<div class="flex items-center justify-between gap-2">
				<UButton
					v-for="(item, index) in items"
					:key="index"
					:icon="item.icon"
					:to="item.to"
					:variant="item.active ? 'soft' : 'ghost'"
					color="neutral"
					size="xl"
					class="transition-all duration-200"
					square
				/>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

interface NavItem {
	icon: string
	to: string
	active?: boolean
}

const route = useRoute()

const selectedPage = computed(() => route.name)

const items = computed<NavItem[]>(() => [
	{
		icon: 'i-lucide-home',
		to: '/',
		active: selectedPage.value === 'home',
	},
	{
		icon: 'i-lucide-dumbbell',
		to: '/trainings',
		active: selectedPage.value === 'trainings',
	},
	{
		icon: 'i-lucide-book-open',
		to: '/guides',
		active: selectedPage.value === 'guides',
	},
	{
		icon: 'i-lucide-message-circle',
		to: '/chats',
		active: selectedPage.value === 'chats',
	},
	{
		icon: 'i-lucide-user',
		to: '/settings',
		active: selectedPage.value === 'settings',
	},
])
</script>

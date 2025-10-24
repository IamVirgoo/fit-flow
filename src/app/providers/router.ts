import { createRouter, createWebHistory } from 'vue-router'
import { useHead } from '@unhead/vue'
import { AuthPage } from '@/pages/auth-page'
import { SettingsPage } from '@/pages/settings-page'
import { HomePage } from '@/pages/home-page'
import { ErrorPage } from '@/pages/error-page'
import { OnBoardingPage } from '@/pages/on-boarding-page'
import { TrainingsPage } from '@/pages/trainings-page'
import { GuidesPage } from '@/pages/guides-page'
import { ChatsPage } from '@/pages/chats-page'
import { ExercisePage } from '@/pages/exercise-page'
import { ChatPage } from '@/pages/chat-page'
import { useUserStore } from '@/entities/user'
import { i18n } from '@/shared/config/i18n'
import { checkAuth } from '@/features/check-auth/model'
import { storeToRefs } from 'pinia'

const t = i18n.global.t

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'home',
			component: HomePage,
			meta: {
				title: t('meta.pages.home.title'),
				description: t('meta.pages.home.description'),
			},
		},
		{
			path: '/auth',
			name: 'auth',
			component: AuthPage,
			meta: {
				title: t('meta.pages.auth.title'),
				description: t('meta.pages.auth.description'),
			},
		},
		{
			path: '/settings',
			name: 'settings',
			component: SettingsPage,
			meta: {
				title: t('meta.pages.settings.title'),
				description: t('meta.pages.settings.description'),
			},
		},
		{
			path: '/on-boarding',
			name: 'on-boarding',
			component: OnBoardingPage,
			meta: {
				title: t('meta.pages.on-boarding.title'),
				description: t('meta.pages.on-boarding.description'),
			},
		},
		{
			path: '/trainings',
			name: 'trainings',
			component: TrainingsPage,
			meta: {
				title: t('meta.pages.trainings.title'),
				description: t('meta.pages.trainings.description'),
			},
		},
		{
			path: '/guides',
			name: 'guides',
			component: GuidesPage,
			meta: {
				title: t('meta.pages.guides.title'),
				description: t('meta.pages.guides.description'),
			},
		},
		{
			path: '/chats',
			name: 'chats',
			component: ChatsPage,
			meta: {
				title: t('meta.pages.chats.title'),
				description: t('meta.pages.chats.description'),
			},
		},
		{
			path: '/chat/:id',
			name: 'current-chat',
			component: ChatPage,
			meta: {
				title: t('meta.pages.chat.title'),
				description: t('meta.pages.chat.description'),
			},
		},
		{
			path: '/exercise/:id',
			name: 'exercise',
			component: ExercisePage,
			meta: {
				title: t('meta.pages.exercise.title'),
				description: t('meta.pages.exercise.description'),
			},
		},
		{
			path: '/:pathMatch(.*)*',
			name: '404',
			component: ErrorPage,
			meta: {
				title: t('meta.pages.404.title'),
				description: t('meta.pages.404.description'),
			},
		},
	],
})

router.beforeEach(async (to, from, next) => {
	const { getUserState } = storeToRefs(useUserStore())

	if (to.path !== '/auth') {
		await checkAuth()
	}

	next()
})

router.afterEach((to) => {
	useHead({
		title: `${to.meta.title} | Fitflow`,
		meta: [
			{
				name: 'description',
				content: to.meta.description as string,
			},
		],
	})
})

export default router

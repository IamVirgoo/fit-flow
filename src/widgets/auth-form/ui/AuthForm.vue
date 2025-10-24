<template>
	<div
		class="transition-opacity duration-800 ease-in-out"
		:class="[showContent ? 'opacity-100 z-1' : 'opacity-0']"
	>
		<div class="flex flex-col gap-4 items-center">
			<h1 class="text-2xl font-bold text-center text-gray-100">
				{{ t('auth.title') }}
			</h1>

			<p class="text-base text-center text-gray-300">
				{{ t('auth.description') }}
			</p>

			<div class="flex flex-col w-full gap-3">
				<login-with-google />
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { useAuthForm } from '@/widgets/auth-form/model'
import { LoginWithGoogle } from '@/features/login-with-google'

const {
	t,

	showContent,
} = useAuthForm()
</script>

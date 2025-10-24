<template>
	<u-button size="xl" @click="handleLogin">
		<p class="w-full p-1 font-bold text-center">
			{{ t('auth.login-with-google') }}
		</p>
	</u-button>
</template>

<script lang="ts" setup>
import { useLoginWithGoogle } from '@/features/login-with-google/model'

const { t, handleLogin } = useLoginWithGoogle()
</script>

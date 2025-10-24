<template>
	<div class="relative flex flex-col h-[calc(100vh-128px)] justify-between">
		<auth-intro />
		<auth-title />
		<auth-form />
	</div>
</template>

<script lang="ts" setup>
import { AuthForm } from '@/widgets/auth-form'
import AuthIntro from '@/shared/ui/AuthIntro.vue'
import AuthTitle from '@/shared/ui/AuthTitle.vue'
</script>

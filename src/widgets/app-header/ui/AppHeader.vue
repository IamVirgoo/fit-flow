<template>
	<user-indicator :name="user?.first_name" :loading="getUserState === 'pending'" />
</template>

<script lang="ts" setup>
import { useAppHeader } from '@/widgets/app-header/model'
import UserIndicator from '@/shared/ui/UserIndicator.vue'

const { user, getUserState } = useAppHeader()
</script>

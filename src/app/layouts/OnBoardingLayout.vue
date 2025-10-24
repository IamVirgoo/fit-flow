<template>
	<slot />
</template>

<script lang="ts" setup>
import { watch } from 'vue'
import { hasRequiredUserData, useUserStore } from '@/entities/user'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

const { user, getUserState } = storeToRefs(useUserStore())
const router = useRouter()

const stopWatch = watch(getUserState, (newVal, oldVal) => {
	if (
		user.value &&
		newVal !== oldVal &&
		!hasRequiredUserData(user.value) &&
		router.currentRoute.value.name !== 'on-boarding'
	) {
		router.push('/on-boarding')
		stopWatch()
	}
})
</script>

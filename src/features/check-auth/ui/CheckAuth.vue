<template>
	<slot />
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { checkAuth } from '../model'

onMounted(() => {
	checkAuth()
})
</script>

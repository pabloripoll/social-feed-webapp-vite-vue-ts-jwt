<template src="./Home.html"></template>

<script setup lang="ts">
import { useHome } from './../composables/useHome'

// @ts-ignore - Variables are used in external template
const { posts, authStore, theme, toggleTheme } = useHome()
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style>
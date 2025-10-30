<template src="./Dashboard.html"></template>

<script setup lang="ts">
import { useDashboard } from './../../composables/account/useDashboard'

// @ts-ignore - Variables are used in external template
const {
  posts,
  loading,
  paginatedPosts,
  currentPage,
  totalPages,
  visiblePages,
  goToPage,
  formatDate
} = useDashboard()
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style>
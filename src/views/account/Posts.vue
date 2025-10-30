<template src="./Posts.html"></template>

<script setup lang="ts">
import { usePosts } from './../../composables/account/usePosts'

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
} = usePosts()
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style>
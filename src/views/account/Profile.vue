<template src="./Profile.html"></template>

<script setup lang="ts">
import { useProfile } from '../../composables/account/useProfile'

// @ts-ignore - Variables are used in external template
const {
  profile,
  error,
  loading,
  avatarUploading,
  fileInputRef,
  handleAvatarUpload,
  triggerFileInput
} = useProfile()
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style>
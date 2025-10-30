<template src="./Settings.html"></template>

<script setup lang="ts">
import { useSettings } from '../../composables/account/useSettings'

// @ts-ignore - Variables are used in external template
const {
  profile,
  nickname,
  password,
  passwordConfirm,
  showPassword,
  showPasswordConfirm,
  error,
  success,
  loading,
  avatarUploading,
  saving,
  fileInputRef,
  togglePasswordVisibility,
  togglePasswordConfirmVisibility,
  handleAvatarUpload,
  handleAvatarDelete,
  triggerFileInput,
  handleSaveNickname,
  handleSavePassword
} = useSettings()
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style>
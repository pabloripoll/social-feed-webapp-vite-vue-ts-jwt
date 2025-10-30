<template src="./SignIn.html"></template>

<script setup lang="ts">
import { useSignIn } from './../composables/useSignIn'

// @ts-ignore - Variables are used in external template
const {
  email,
  password,
  showPassword,
  message,
  loading,
  togglePasswordVisibility,
  handleSubmit
} = useSignIn()
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style>
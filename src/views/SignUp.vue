<template src="./SignUp.html"></template>

<script setup lang="ts">
import { useSignUp } from './../composables/useSignUp'

// @ts-ignore - Variables are used in external template
const {
    nickname,
    email,
    password,
    passwordConfirm,
    message,
    loading,
    messageType,
    handleSubmit
} = useSignUp()
</script>

<style scoped>
/* Add any component-specific styles here if needed */
</style>
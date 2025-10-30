<template src="./AccountLayout.html"></template>

<script setup lang="ts">
import { useAccountLayout } from './../composables/account/useAccountLayout'

// @ts-ignore - Variables are used in external template
const {
  theme,
  avatarUrl,
  authStore,
  toggleTheme,
  isActiveRoute,
  handleLogout
} = useAccountLayout()
</script>

<style scoped>
/* Sticky footer styles */
html, body, #app {
  height: 100%;
}

.account-layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.navbar {
  height: 60px;
  flex-shrink: 0;
}

.navbar-brand {
  font-size: 1.25rem;
  text-decoration: none;
}

.main-content-wrapper {
  flex: 1 0 auto;
}

.sidebar {
  position: sticky;
  top: 60px;
  height: calc(100vh - 60px);
  overflow-y: auto;
}

.sidebar .nav-link {
  color: #333;
  padding: 0.75rem 1rem;
  border-radius: 0.25rem;
  transition: all 0.2s;
}

.sidebar .nav-link:hover {
  background-color: rgba(13, 110, 253, 0.1);
  color: #0d6efd;
}

.sidebar .nav-link.active {
  background-color: #0d6efd;
  color: white;
}

.dropdown-item {
  cursor: pointer;
}

.dropdown-item:active {
  background-color: #0d6efd;
}

main {
  min-height: calc(100vh - 60px);
}

.blog-footer {
  flex-shrink: 0;
}

/* Dark theme adjustments */
[data-bs-theme="dark"] .sidebar {
  background-color: #212529 !important;
  border-color: #495057 !important;
}

[data-bs-theme="dark"] .sidebar .nav-link {
  color: #adb5bd;
}

[data-bs-theme="dark"] .sidebar .nav-link:hover {
  background-color: rgba(13, 110, 253, 0.2);
  color: #0d6efd;
}

[data-bs-theme="dark"] .sidebar .nav-link.active {
  background-color: #0d6efd;
  color: white;
}
</style>
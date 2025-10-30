<template>
  <div class="d-flex flex-column min-vh-100">
    <!-- Blog Header -->
    <header class="blog-header py-3 border-bottom mb-4 bg-body">
      <div class="container d-flex flex-wrap justify-content-between align-items-center">
        <router-link class="navbar-brand fs-3 fw-bold text-primary" to="/">
          <img
            src="/vue.svg"
            alt="Vue Logo"
            class="me-2"
            width="32"
            height="32"
          />
          <span class="fs-3 fw-bold text-primary">SocialFeed</span>
        </router-link>
        <ul class="nav">
          <li class="nav-item">
            <router-link class="nav-link link-secondary" to="/">
              Home
            </router-link>
          </li>
          <template v-if="!authStore.isAuthenticated">
            <li class="nav-item">
              <router-link class="nav-link link-secondary" to="/sign-up">
                Register
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link link-secondary" to="/sign-in">
                Sign-In
              </router-link>
            </li>
          </template>
          <li v-if="authStore.isAuthenticated" class="nav-item">
            <router-link class="nav-link link-primary" to="/account">
              My Account
            </router-link>
          </li>
          <li class="nav-item">
            <button
              type="button"
              class="btn btn-sm bg-transparent border-0 mt-1"
              @click="toggleTheme"
              aria-label="Toggle theme"
            >
              <i v-if="theme === 'light'" class="fa-solid fa-moon"></i>
              <i v-else class="fa-solid fa-sun"></i>
            </button>
          </li>
        </ul>
      </div>
    </header>

    <!-- Main body - This is where child components will be rendered -->
    <main class="container flex-grow-1">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="blog-footer py-4 mt-auto border-top">
      <div class="container text-center">
        <p class="mb-0">
          Blog template built for
          <a href="https://getbootstrap.com/">Bootstrap</a> &middot;
          <a href="#">Back to top</a>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useAuthStore } from './../stores/auth'

const authStore = useAuthStore()
const theme = ref<'light' | 'dark'>('dark')

// Set theme on mount
onMounted(() => {
  const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
  if (savedTheme) {
    theme.value = savedTheme
  }
  document.documentElement.setAttribute('data-bs-theme', theme.value)
})

// Watch theme changes
watch(theme, (newTheme) => {
  document.documentElement.setAttribute('data-bs-theme', newTheme)
  localStorage.setItem('theme', newTheme)
})

function toggleTheme(): void {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
</script>

<style scoped>
/* Ensure the layout takes full viewport height */
.d-flex {
  display: flex;
}

.flex-column {
  flex-direction: column;
}

.min-vh-100 {
  min-height: 100vh;
}

.flex-grow-1 {
  flex-grow: 1;
}

.mt-auto {
  margin-top: auto;
}
</style>
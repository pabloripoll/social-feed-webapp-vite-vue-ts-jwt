import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from './../stores/auth'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('./../layouts/PublicLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('./../views/Home.vue')
      },
      {
        path: 'sign-in',
        name: 'SignIn',
        component: () => import('./../views/SignIn.vue')
      },
      {
        path: 'sign-up',
        name: 'SignUp',
        component: () => import('./../views/SignUp.vue')
      },
      {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('./../views/NotFound.vue')
      }
    ]
  },
  {
    path: '/account',
    component: () => import('./../layouts/AccountLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('./../views/account/Dashboard.vue')
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('./../views/account/Profile.vue')
      },
      {
        path: 'posts',
        name: 'Posts',
        component: () => import('./../views/account/Posts.vue')
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('./../views/account/Settings.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Navigation guard for protected routes
router.beforeEach(async (to, _from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)

  if (requiresAuth && !authStore.isAuthenticated) {
    // Redirect to login if route requires auth and user is not authenticated
    next({
      name: 'SignIn',
      query: { redirect: to.fullPath } // Save intended destination
    })
  } else if (to.name === 'SignIn' && authStore.isAuthenticated) {
    // Redirect to account if already logged in and trying to access login
    next({ name: 'Dashboard' })
  } else {
    next()
  }
})

export default router
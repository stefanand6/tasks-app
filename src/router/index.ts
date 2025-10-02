import { createRouter, createWebHistory } from 'vue-router'
import TutorialsList from '@/components/TutorialsList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'tutorials',
      component: TutorialsList,
    },
    {
      path: '/tutorials/:id',
      name: 'tutorial-details',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('@/components/TutorialDetails.vue'),
    },
    {
      path: '/add',
      name: 'add',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('@/components/TutorialsList.vue'),
    },
  ],
})

export default router

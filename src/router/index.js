import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from '../views/DashboardView.vue';

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView
  },
  {
    path: '/garage',
    name: 'garage',
    component: () => import('../views/GarageView.vue') // Lazy loading for performance
  },
  {
    path: '/logs',
    name: 'logs',
    component: () => import('../views/ServiceLogsView.vue')
  },
  {
    path: '/parts',
    name: 'parts',
    component: () => import('../views/PartsLibraryView.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
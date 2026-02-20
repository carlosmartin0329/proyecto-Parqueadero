import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Public/HomePage.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/Auth/LoginView.vue')
    },
    {
      path: '/admin',
      component: () => import('@/views/AdminLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/Dashboard/DashboardView.vue')
        },
        {
          path: 'vehiculos',
          name: 'vehiculos',
          component: () => import('@/views/Vehiculos/VehiculosList.vue')
        },
        {
          path: 'registros',
          name: 'registros',
          component: () => import('@/views/Registros/RegistrosActivos.vue')
        },
        {
          path: 'registros/ingreso',
          name: 'ingreso',
          component: () => import('@/views/Registros/IngresarVehiculo.vue')
        },
        {
          path: 'registros/salida',
          name: 'salida',
          component: () => import('@/views/Registros/SalidaVehiculo.vue')
        },
        {
          path: 'clientes',
          name: 'clientes',
          component: () => import('@/views/Clientes/ClientesList.vue')
        },
        {
          path: 'usuarios',
          name: 'usuarios',
          component: () => import('@/views/Usuarios/UsuariosList.vue'),
          meta: { requiresAdmin: true }
        },
        {
          path: 'caja',
          name: 'caja',
          component: () => import('@/views/Caja/TurnoActual.vue')
        },
        {
          path: 'reportes',
          name: 'reportes',
          component: () => import('@/views/Reportes/ReportesView.vue')
        },
        {
          path: 'configuracion',
          name: 'configuracion',
          component: () => import('@/views/Configuracion/ConfiguracionView.vue'),
          meta: { requiresAdmin: true }  // Solo administradores
        }
      ]
    }
  ]
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.meta.requiresAdmin && authStore.user?.rol !== 'ADMIN') {
    next('/admin')
  } else if (to.path === '/login' && authStore.isAuthenticated) {
    next('/admin')
  } else {
    next()
  }
})

export default router

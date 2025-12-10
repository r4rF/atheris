import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '@/supabase'
import { useAuthStore } from '@/stores/authStore'   // 👈 IMPORTANTE

// views
import HomeView from '@/views/HomeView.vue'
import ProductView from '@/views/ProductView.vue'
import AuthView from '@/views/AuthView.vue'
import SellerDashboardView from '@/views/SellerDashboardView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },

  { path: '/product/:id', name: 'product', component: ProductView, props: true },

  { path: '/auth', name: 'auth', component: AuthView },

  // -------------------- SELLER --------------------
  {
    path: '/seller/products',
    name: 'SellerProducts',
    component: () => import('@/views/SellerProductsView.vue'),
    meta: { requiresAuth: true, requiresSeller: true }
  },

  {
    path: '/seller/new-product',
    name: 'NewProduct',
    component: () => import('@/views/NewProductView.vue'),
    meta: { requiresAuth: true, requiresSeller: true }
  },

  {
    path: '/dashboard',
    name: 'dashboard',
    component: SellerDashboardView,
    meta: { requiresAuth: true, requiresSeller: true }
  },

  // -------------------- ADMIN ---------------------
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/AdminDashboardView.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
  path: '/admin/users',
  name: 'adminUsers',
  component: () => import('@/views/AdminUsersView.vue'),
  meta: { requiresAuth: true, requiresAdmin: true }
},
{
    path: '/admin/products',
    name: 'adminProducts',
    component: () => import('@/views/AdminProductsView.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },


  // -------------------- USER ---------------------
  {
    path: '/wishlist',
    name: 'wishlist',
    component: () => import('@/views/WishlistView.vue'),
    meta: { requiresAuth: true }
  },

  // ------------------- PUBLICAS ---------------------
  {
    path: '/category/:name',
    name: 'Category',
    component: () => import('@/views/CategoryView.vue'),
    props: true
  },
  {
    path: '/search',
    name: 'Search',
    component: () => import('@/views/SearchView.vue')
  },
  {
  path: '/profile',
  name: 'profile',
  component: () => import('@/views/ProfileView.vue'),
  meta: { requiresAuth: true }
},
{
  path:'/profile/edit',
  name:'ProfileEdit',
  component: () => import('@/views/ProfileEdit.vue'),
}


]

const router = createRouter({
  history: createWebHistory(),
  routes
})


// 🚨 PROTECCIÓN REAL DE RUTAS (leyendo desde profiles)
router.beforeEach(async (to) => {

  const auth = useAuthStore()
  await auth.loadUser()

  // si necesita auth y no hay user
  if (to.meta.requiresAuth && !auth.user) {
    return '/auth'
  }

  // si la ruta requiere admin
  if (to.meta.requiresAdmin && auth.role !== 'admin') {
    return '/'
  }

  // si requiere seller
  if (to.meta.requiresSeller && !['seller','admin'].includes(auth.role)) {
    return '/'
  }
})

export default router

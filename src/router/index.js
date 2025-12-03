import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import ProductView from '@/views/ProductView.vue'
import AuthView from '@/views/AuthView.vue'
import SellerDashboardView from '@/views/SellerDashboardView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },

  { path: '/product/:id', name: 'product', component: ProductView, props: true },

  { path: '/auth', name: 'auth', component: AuthView },

  // 🟦 Productos del vendedor
  {
    path: '/seller/products',
    name: 'SellerProducts',
    component: () => import('@/views/SellerProductsView.vue')
  },

  // 🟦 Nueva publicación
  {
    path: '/seller/new-product',
    name: 'NewProduct',
    component: () => import('@/views/NewProductView.vue')
  },

  // 🟦 Categorías nuevas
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

  // 🟦 Dashboard viejo (por si lo usas todavía)
  {
    path: '/dashboard',
    name: 'dashboard',
    component: SellerDashboardView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

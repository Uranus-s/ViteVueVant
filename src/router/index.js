import { createRouter, createWebHistory } from 'vue-router'
// 移动端首页一般不做懒加载
import Layout from '@/layout/Index.vue';

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    children: [
      // 首页
      {
        path: 'home',
        name: 'Home',
        meta: {
          title: '首页',
          keepAlive: true,
          showTabbar: true,
          showHeader: true
        },
        component: () => import('@/views/Home.vue')
      },
    ]
  },

  // ==== 登录页 ====
  {
    path: '/login',
    name: 'login',
    meta: { title: '登录', showTabbar: false },
    component: () => import('@/views/Login.vue')
  },

  // ==== 404 页面 ====
  {
    path: '/:pathMatch(.*)*',
    name: '404',
    meta: { title: '页面未找到', showTabbar: false },
    component: () => import('@/views/404.vue')
  }
];

const router = createRouter({
  history: createWebHistory(), // hash 模式用 createWebHashHistory()
  routes
})

export default router

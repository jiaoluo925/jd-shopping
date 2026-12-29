import { createRouter, createWebHashHistory } from 'vue-router'
import HomeLayout from '@/views/layout/HomeLayout.vue'

const routes = [
  // 登录页
  {
    path: '/login',
    name: 'Login',
    //懒加载
    component: () => import('@/views/login/LoginPage.vue'),
    meta: { title: '登录' }
  },
  // 首页架子
  {
    path: '/',
    component: HomeLayout,
    redirect: '/home',
    children: [
      // 首页
      {
        path: '/home',
        name: 'Home',
        component: () => import('@/views/layout/HomePage.vue'),
        meta: { title: '首页' }
      },
      // 分类页
      {
        path: '/category',
        name: 'Category',
        component: () => import('@/views/layout/CategoryPage.vue'),
        meta: { title: '分类' }
      },
      // 购物车
      {
        path: '/cart',
        name: 'Cart',
        component: () => import('@/views/layout/CartPage.vue'),
        meta: { title: '购物车' }
      },
      // 我的
      {
        path: '/mine',
        name: 'Mine',
        component: () => import('@/views/layout/MinePage.vue'),
        meta: { title: '我的' }
      },
      // 消息页
      {
        path: '/message',
        name: 'Message',
        component: () => import('@/views/message/MessagePage.vue'),
        meta: { title: '消息' }
      }
    ]
  },
  // 搜索页
  {
    path: '/search',
    name: 'Search',
    component: () => import('@/views/search/SearchPage.vue'),
    meta: { title: '搜索' }
  },
  // 搜索列表页
  {
    path: '/searchlist',
    name: 'SearchList',
    component: () => import('@/views/search/SearchListPage.vue'),
    meta: { title: '搜索结果' }
  },
  // 商品详情页
  {
    path: '/prodetail/:id',
    name: 'ProDetail',
    component: () => import('@/views/prodetail/ProDetailPage.vue'),
    meta: { title: '商品详情' }
  },
  // 结算支付页
  {
    path: '/pay',
    name: 'Pay',
    component: () => import('@/views/pay/PayPage.vue'),
    meta: { title: '结算支付' }
  },
  // 我的订单页
  {
    path: '/myorder',
    name: 'MyOrder',
    component: () => import('@/views/myorder/MyOrderPage.vue'),
    meta: { title: '我的订单' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router

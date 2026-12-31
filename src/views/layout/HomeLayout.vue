<template>
  <div class="home-layout">
    <div class="layout-body">
      <router-view />
    </div>
    <van-tabbar route active-color="#e1251b" inactive-color="#333333">
      <van-tabbar-item replace to="/home" icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item replace to="/category" icon="search">分类</van-tabbar-item>
      <van-tabbar-item replace to="/message" icon="chat-o">消息</van-tabbar-item>
      <van-tabbar-item
        replace
        to="/cart"
        icon="shopping-cart-o"
        :badge="cart.totalCount || ''"
        :badge-props="{ color: '#e1251b' }"
      >购物车</van-tabbar-item>
      <van-tabbar-item replace to="/mine" icon="user-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
</script>

<style lang="less" scoped>
.home-layout {
  min-height: 100vh;

  .layout-body {
    padding-bottom: 50px;
  }
}
</style>

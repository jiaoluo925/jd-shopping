<template>
  <div class="cart-page">
    <!-- 顶部标题 -->
    <div class="cart-header">
      <span class="cart-title">购物车</span>
    </div>

    <!-- 空状态 -->
    <div v-if="!items.length" class="cart-empty">
      <p class="empty-text">购物车还是空的</p>
      <van-button round color="#e1251b" size="small" @click="router.push('/home')">
        去首页
      </van-button>
    </div>

    <!-- 商品列表 -->
    <div v-else class="cart-shop">
      <div class="cart-item" v-for="item in items" :key="item.id">
        <van-checkbox
          shape="round"
          icon-size="20"
          checked-color="#e1251b"
          :model-value="item.checked"
          @change="toggleCheck(item.id)"
        />
        <img v-if="item.image" class="item-pic" :src="item.image" :alt="item.title" />
        <div v-else class="item-pic item-pic-empty"></div>
        <div class="item-info">
          <p class="item-title">{{ item.title }}</p>
          <div class="item-bottom">
            <span class="item-price">￥{{ item.price }}</span>
            <div class="item-qty">
              <button
                class="qty-btn"
                :disabled="item.quantity <= 1"
                @click="updateQuantity(item.id, item.quantity - 1)"
              >
                -
              </button>
              <span class="qty-num">{{ item.quantity }}</span>
              <button class="qty-btn" @click="updateQuantity(item.id, item.quantity + 1)">
                +
              </button>
            </div>
          </div>
        </div>
        <button class="item-del" @click="removeItem(item.id)">删除</button>
      </div>
    </div>

    <!-- 底部固定结算栏 -->
    <div v-if="items.length" class="cart-settle">
      <span class="settle-count">共 {{ totalCount }} 件</span>
      <div class="settle-right">
        <span class="settle-total">
          合计：<em>￥{{ totalPrice.toFixed(2) }}</em>
        </span>
        <van-button class="settle-btn" color="#e1251b" @click="router.push('/pay')">
          去结算
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
// 直接解构 store 的 state / computed / actions
const { items, totalCount, totalPrice, removeItem, updateQuantity, toggleCheck } =
  useCartStore()
</script>

<style scoped>
.cart-page {
  min-height: 100vh;
  padding-bottom: 60px;
  background: #f5f5f5;
}

/* 顶部标题 */
.cart-header {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 46px;
  background: #c81623;
}

.cart-title {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #fff;
}

/* 空状态 */
.cart-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 0;
}

.empty-text {
  margin-bottom: 18px;
  font-size: 14px;
  color: #999;
}

/* 商品列表 */
.cart-shop {
  padding: 4px 12px;
  background: #fff;
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.cart-item:last-child {
  border-bottom: none;
}

.item-pic {
  flex-shrink: 0;
  width: 76px;
  height: 76px;
  margin-left: 10px;
  object-fit: cover;
  border-radius: 4px;
  background: linear-gradient(135deg, #f4f4f4, #e2e6ea);
}

.item-info {
  flex: 1;
  min-width: 0;
  margin-left: 10px;
}

.item-title {
  display: -webkit-box;
  overflow: hidden;
  font-size: 13px;
  line-height: 1.45;
  color: #333;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}

.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
}

.item-price {
  font-size: 15px;
  color: #e1251b;
}

/* 数量加减 */
.item-qty {
  display: flex;
  align-items: center;
}

.qty-btn {
  width: 24px;
  height: 24px;
  font-size: 14px;
  line-height: 1;
  color: #333;
  background: #f5f5f5;
  border: none;
  border-radius: 3px;
}

.qty-btn:disabled {
  color: #ccc;
}

.qty-num {
  min-width: 28px;
  font-size: 13px;
  text-align: center;
  color: #333;
}

/* 删除 */
.item-del {
  flex-shrink: 0;
  margin-left: 8px;
  padding: 4px 6px;
  font-size: 12px;
  color: #999;
  background: none;
  border: none;
}

/* 底部固定结算栏（在 tabbar 之上） */
.cart-settle {
  position: fixed;
  right: 0;
  bottom: 50px;
  left: 0;
  z-index: 9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
  padding: 0 12px;
  background: #fff;
  border-top: 1px solid #f0f0f0;
}

.settle-count {
  font-size: 13px;
  color: #666;
}

.settle-right {
  display: flex;
  align-items: center;
}

.settle-total {
  margin-right: 10px;
  font-size: 13px;
  color: #333;
}

.settle-total em {
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  color: #e1251b;
}

.settle-btn {
  width: 96px;
  height: 38px;
  font-size: 15px;
  border-radius: 4px;
}
</style>

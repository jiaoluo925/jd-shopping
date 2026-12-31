<template>
  <div class="detail-page">
    <!-- 返回：使用 router.back() 回到上一页 -->
    <van-nav-bar title="商品详情" left-arrow @click-left="router.back()" />

    <p v-if="loading" class="detail-tip">加载中...</p>
    <p v-else-if="error" class="detail-tip">{{ error }}</p>

    <template v-else>
      <!-- 商品大图（1:1，image 字段来自 api） -->
      <div class="goods-pic">
        <img class="goods-img" :src="product.image" :alt="product.name" />
      </div>

      <div class="goods-base">
        <p class="price-row">
          <span class="price">￥{{ product.price }}</span>
          <del class="origin">￥{{ product.originalPrice }}</del>
          <span class="sold">已售{{ product.sales }}件</span>
        </p>
        <p class="goods-title">{{ product.name }}</p>
      </div>

      <!-- 服务行：services 字段来自 api -->
      <div class="service-row" v-if="product.services && product.services.length">
        <span class="service-item" v-for="s in product.services" :key="s">
          <van-icon name="passed" class="service-icon" />
          {{ s }}
        </span>
        <van-icon name="arrow" class="service-arrow" />
      </div>

      <!-- 商品评价列表 -->
      <div class="review-block">
        <div class="review-head">
          <span class="review-title">商品评价 ({{ product.reviewCount }}条)</span>
          <span class="review-more">查看更多 <van-icon name="arrow" /></span>
        </div>
        <div class="review-item" v-for="item in product.reviews" :key="item.id">
          <div class="review-user">
            <img class="review-avatar" :src="item.avatar" :alt="item.username" />
            <span class="review-name">{{ item.username }}</span>
            <van-rate
              class="review-rate"
              readonly
              :model-value="item.rating"
              size="13"
              color="#ffd21e"
              void-color="#e5e5e5"
            />
          </div>
          <p class="review-content">{{ item.content }}</p>
          <p class="review-time">{{ item.createdAt }}</p>
        </div>
      </div>

      <!-- 底部操作栏：首页/购物车图标 + 加入购物车 + 立即购买 -->
      <div class="detail-bar">
        <div class="bar-nav" @click="router.push('/home')">
          <van-icon name="wap-home-o" size="20" />
          <span>首页</span>
        </div>
        <div class="bar-nav" @click="router.push('/cart')">
          <!-- 购物车角标：有商品时显示红底白字数量，无商品不显示 -->
          <van-badge v-if="cart.totalCount" :content="cart.totalCount" color="#e1251b">
            <van-icon name="shopping-cart-o" size="20" />
          </van-badge>
          <van-icon v-else name="shopping-cart-o" size="20" />
          <span>购物车</span>
        </div>
        <van-button class="cart-btn" round @click="addToCart">加入购物车</van-button>
        <van-button class="buy-btn" round @click="buyNow">立即购买</van-button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { getProductById } from '@/api/products'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()

// 数据流：onMounted -> getProductById(route.params.id) -> product
// 可手改：字段展示在模板，接口逻辑在 @/api/products
const product = ref(null)
// 初始为 true：避免首帧 v-else 分支读到 product=null
const loading = ref(true)
const error = ref('')

const loadProduct = async () => {
  loading.value = true
  error.value = ''
  try {
    // route.params.id 是字符串，直接交给 getProductById，内部会 Number(id) 转换
    product.value = await getProductById(route.params.id)
  } catch (e) {
    // 商品不存在等异常在这里展示文案
    error.value = e.message || '商品加载失败，请稍后重试'
  } finally {
    loading.value = false
  }
}

onMounted(loadProduct)

// 同一路由内切换商品（/prodetail/1 -> /prodetail/999）时组件被复用，需要手动重新拉取
watch(() => route.params.id, loadProduct)

// 加入购物车：调用 Pinia action，items 变化后角标/合计/购物车列表自动更新
const addToCart = () => {
  if (!product.value) return
  cart.addItem(product.value)
  showToast('已加入购物车')
}

// 占位：立即购买，暂时也打日志
const buyNow = () => {
  console.log('buyNow', product.value)
}
</script>

<style lang="less" scoped>
.detail-page {
  min-height: 100vh;
  padding-bottom: 68px;
  background: #fff;

  :deep(.van-nav-bar__title) {
    font-size: 17px;
    font-weight: 500;
    color: #222;
  }
}

.detail-tip {
  padding: 60px 0;
  font-size: 14px;
  color: #999;
  text-align: center;
}

/* 商品大图 */
.goods-pic {
  width: 100%;
  aspect-ratio: 1 / 1;
  background: #f5f5f5;
}

.goods-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 价格与文案 */
.goods-base {
  padding: 12px 14px;

  .price-row {
    display: flex;
    align-items: baseline;
  }

  .price {
    font-size: 22px;
    font-weight: 600;
    color: #e1251b;
  }

  .origin {
    margin-left: 8px;
    font-size: 13px;
    color: #999;
  }

  .sold {
    margin-left: auto;
    font-size: 13px;
    color: #999;
  }

  .goods-title {
    margin-top: 8px;
    font-size: 15px;
    line-height: 1.5;
    color: #222;
  }

  .goods-desc {
    margin-top: 10px;
    font-size: 13px;
    line-height: 1.6;
    color: #888;
  }
}

/* 服务行 */
.service-row {
  display: flex;
  align-items: center;
  padding: 12px 14px;
  margin-top: 8px;
  background: #f7f7f7;

  .service-item {
    display: flex;
    align-items: center;
    margin-right: 16px;
    font-size: 13px;
    color: #333;
  }

  .service-icon {
    margin-right: 4px;
    font-size: 15px;
    color: #e1251b;
  }

  .service-arrow {
    margin-left: auto;
    font-size: 13px;
    color: #999;
  }
}

/* 商品评价 */
.review-block {
  padding: 0 14px 14px;

  .review-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 0 10px;
    border-bottom: 1px solid #f5f5f5;
  }

  .review-title {
    font-size: 15px;
    font-weight: 600;
    color: #222;
  }

  .review-more {
    display: flex;
    align-items: center;
    font-size: 13px;
    color: #999;
  }

  .review-item {
    padding: 12px 0;
    border-bottom: 1px solid #f5f5f5;

    &:last-child {
      border-bottom: none;
    }
  }

  .review-user {
    display: flex;
    align-items: center;
  }

  .review-avatar {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    object-fit: cover;
    background: #f0f0f0;
  }

  .review-name {
    margin-left: 8px;
    font-size: 14px;
    color: #333;
  }

  .review-rate {
    margin-left: 10px;
  }

  .review-content {
    margin-top: 8px;
    font-size: 14px;
    line-height: 1.5;
    color: #333;
  }

  .review-time {
    margin-top: 6px;
    font-size: 12px;
    color: #999;
  }
}

/* 底部操作栏：首页/购物车图标 + 两个并排按钮 */
.detail-bar {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9;
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 8px;
  background: #fff;
  border-top: 1px solid #f0f0f0;
}

/* 首页 / 购物车 图标入口 */
.bar-nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 52px;
  color: #333;

  span {
    margin-top: 2px;
    font-size: 11px;
    line-height: 1.2;
  }
}

.detail-bar .van-button {
  flex: 1;
  height: 40px;
  margin-left: 6px;
  font-size: 15px;
  border: none;
}

/* 加入购物车：橙色渐变 */
.cart-btn {
  color: #fff;
  background: linear-gradient(90deg, #ffb000, #ff8f00);
}

/* 立即购买：红色实底 */
.buy-btn {
  color: #fff;
  background: #e1251b;
}
</style>

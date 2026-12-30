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
        <p class="goods-desc">{{ product.description }}</p>
      </div>

      <div class="detail-bar">
        <van-button class="cart-btn" block round @click="addToCart">加入购物车</van-button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductById } from '@/api/products'

const route = useRoute()
const router = useRouter()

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

// 占位：暂不接 Pinia，后续在此替换为真实加购逻辑
const addToCart = () => {
  console.log(product.value)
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

/* 底部加入购物车 */
.detail-bar {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9;
  padding: 8px 14px;
  background: #fff;
  border-top: 1px solid #f0f0f0;

  .cart-btn {
    height: 44px;
    font-size: 16px;
    color: #fff;
    background: linear-gradient(90deg, #f5453a, #e1251b);
    border: none;
  }
}
</style>

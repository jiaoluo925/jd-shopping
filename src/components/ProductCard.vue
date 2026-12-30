<template>
  <!-- 数据流：product 由父组件传入（HomePage 中 list 的每一项），点击整卡跳详情 -->
  <router-link :to="`/prodetail/${product.id}`" class="product-card">
    <div class="card-pic">
      <img class="card-img" :src="product.image" :alt="product.name" />
    </div>
    <div class="card-info">
      <p class="card-title">{{ product.name }}</p>
      <p class="card-price">¥{{ product.price }}</p>
    </div>
  </router-link>
</template>

<script setup>
// props 约定：product 必传；可手改的位置是下方字段展示（name / price / image）
defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.product-card {
  display: block;
  overflow: hidden;
  background: #fff;
  border-radius: 8px;
  transition: box-shadow 0.2s;
}

/* hover 轻微阴影 */
.product-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* 375 设计稿下两列：卡片宽约 170px，图片按 1:1 裁切 */
.card-pic {
  width: 100%;
  aspect-ratio: 1 / 1;
  background: #f5f5f5;
}

.card-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-info {
  padding: 8px;
}

.card-title {
  display: -webkit-box;
  overflow: hidden;
  font-size: 13px;
  line-height: 1.4;
  color: #222;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.card-price {
  margin-top: 6px;
  font-size: 16px;
  font-weight: 600;
  color: #e1251b;
}
</style>

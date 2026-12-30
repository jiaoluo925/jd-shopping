<template>
  <div class="searchlist-page">
    <!-- 返回 + 当前关键词 -->
    <van-nav-bar title="搜索结果" left-arrow @click-left="router.back()" />

    <p v-if="loading" class="list-tip">加载中...</p>
    <p v-else-if="!filteredList.length" class="list-tip">暂无相关商品</p>
    <div v-else class="product-grid">
      <ProductCard v-for="item in filteredList" :key="item.id" :product="item" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProducts } from '@/api/products'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()

const list = ref([])
const loading = ref(true)

// route.query.keyword 来自分类页跳转（/searchlist?keyword=手机），可能为空
const keyword = computed(() => String(route.query.keyword || '').trim())

onMounted(async () => {
  try {
    list.value = await getProducts()
  } catch (e) {
    list.value = []
  } finally {
    loading.value = false
  }
})

// computed：关键词为空返回全部，否则按 标题 / 分类 匹配
// 说明：商品字段里 title 对应 name，category / subCategory 对应 categoryName
const filteredList = computed(() => {
  const kw = keyword.value
  if (!kw) return list.value
  return list.value.filter((item) =>
    item.name.includes(kw) || item.categoryName === kw
  )
})
</script>

<style scoped>
.searchlist-page {
  min-height: 100vh;
  padding-bottom: 12px;
  background: #f5f5f5;

  :deep(.van-nav-bar__title) {
    font-size: 17px;
    font-weight: 500;
    color: #222;
  }
}

.keyword-bar {
  padding: 10px 12px;
  font-size: 13px;
  color: #666;
  background: #fff;
}

.list-tip {
  padding: 40px 0;
  font-size: 13px;
  color: #999;
  text-align: center;
  background: #fff;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  padding: 8px;
}
</style>

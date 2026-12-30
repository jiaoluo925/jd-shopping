<template>
  <div class="category-page">
    <div class="category-header">全部分类</div>
    <van-search
      class="category-search"
      shape="round"
      background="#fff"
      placeholder="请在此输入搜索关键词"
      @click="router.push('/search')"
    />

    <div class="category-body">
      <!-- 左侧一级分类：点击切换 activeCategoryId -->
      <div class="category-side">
        <div
          v-for="item in categories"
          :key="item.id"
          class="side-item"
          :class="{ active: item.id === activeCategoryId }"
          @click="activeCategoryId = item.id"
        >
          {{ item.name }}
        </div>
      </div>

      <!-- 右侧二级分类：由 computed 的 currentChildren 提供；点击带 keyword 跳到搜索结果 -->
      <div class="category-content">
        <div
          class="cat-item"
          v-for="item in currentChildren"
          :key="item.id"
          @click="goSearchList(item.name)"
        >
          <div class="cat-pic">
            <img v-if="item.image" class="cat-img" :src="item.image" :alt="item.name" />
            <van-icon v-else name="photo-o" size="22" color="#d9d9d9" />
          </div>
          <span class="cat-text">{{ item.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { categories } from '@/mock/categories'

const router = useRouter()

// 当前选中的一级分类 id，默认第一个「热门推荐」
const activeCategoryId = ref(categories[0].id)

// computed：根据 activeCategoryId 找到对应一级分类的 children
const currentChildren = computed(() => {
  const current = categories.find((item) => item.id === activeCategoryId.value)
  return current ? current.children : []
})

// 点击二级项：带上 keyword 去搜索结果页
const goSearchList = (name) => {
  router.push({ path: '/searchlist', query: { keyword: name } })
}
</script>

<style scoped>
.category-page {
  height: calc(100vh - 50px);
  overflow: hidden;
  background: #fff;
}

.category-header {
  height: 46px;
  line-height: 46px;
  font-size: 18px;
  font-weight: 600;
  color: #222;
  text-align: center;
}

.category-search {
  padding: 0 10px 8px;
  background: #fff;
}

.category-body {
  display: flex;
  height: calc(100vh - 138px);
}

/* 左侧：独立纵向滚动 */
.category-side {
  flex-shrink: 0;
  width: 84px;
  overflow-y: auto;
  background: #f7f7f7;
}

.side-item {
  position: relative;
  padding: 14px 8px;
  font-size: 13px;
  color: #333;
  text-align: center;
}

.side-item.active {
  font-weight: 600;
  color: #e1251b;
  background: #fff;
}

.side-item.active::before {
  position: absolute;
  top: 50%;
  left: 0;
  width: 3px;
  height: 16px;
  content: '';
  background: #e1251b;
  transform: translateY(-50%);
}

/* 右侧：独立纵向滚动 */
.category-content {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-content: flex-start;
  overflow-y: auto;
  padding: 6px 0;
}

.cat-item {
  width: 33.33%;
  padding: 8px 0;
  text-align: center;
}

.cat-pic {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  margin: 0 auto;
  overflow: hidden;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
}

.cat-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cat-text {
  display: block;
  margin-top: 6px;
  font-size: 13px;
  color: #333;
}
</style>

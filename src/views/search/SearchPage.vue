<template>
  <div class="search-page">
    <van-nav-bar title="商品搜索" left-arrow @click-left="router.back()" />

    <div class="search-bar">
      <div class="search-input">
        <van-icon name="search" size="16" color="#bbbbbb" />
        <input v-model="keyword" class="search-ipt" placeholder="请在此输入搜索关键词" />
      </div>
      <button class="search-btn">搜索</button>
    </div>

    <div class="recent">
      <div class="recent-head">
        <span class="recent-title">最近搜索</span>
        <van-icon name="delete-o" size="18" color="#333" />
      </div>
      <div class="recent-list">
        <span class="recent-tag" v-for="word in recentWords" :key="word">{{ word }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const keyword = ref('')
const recentWords = ref(['ktc'])
</script>

<style lang="less" scoped>
.search-page {
  min-height: 100vh;
  background: #fff;

  :deep(.van-nav-bar__title) {
    font-size: 17px;
    font-weight: 500;
    color: #222;
  }
}

.search-bar {
  display: flex;
  padding: 4px 12px 12px;

  .search-input {
    display: flex;
    flex: 1;
    align-items: center;
    height: 40px;
    padding: 0 10px;
    background: #f2f2f2;
    border-radius: 4px 0 0 4px;
  }

  .search-ipt {
    flex: 1;
    min-width: 0;
    margin-left: 6px;
    font-size: 14px;
    color: #333;
    background: transparent;
    border: none;
    outline: none;

    &::placeholder {
      color: #b8b8b8;
    }
  }

  .search-btn {
    width: 74px;
    height: 40px;
    font-size: 15px;
    color: #fff;
    background: #c81623;
    border: none;
    border-radius: 0 4px 4px 0;
  }
}

.recent {
  padding: 4px 14px 0;

  .recent-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .recent-title {
    font-size: 16px;
    font-weight: 600;
    color: #222;
  }

  .recent-list {
    display: flex;
    flex-wrap: wrap;
    margin-top: 14px;
  }

  .recent-tag {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 132px;
    height: 38px;
    margin: 0 12px 12px 0;
    font-size: 14px;
    color: #333;
    border: 1px solid #e8e8e8;
    border-radius: 20px;
  }
}
</style>

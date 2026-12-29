<template>
  <div class="category-page">
    <div class="category-header">全部分类</div>
    <van-search
      class="category-search"
      shape="round"
      background="#fff"
      placeholder="请在此输入搜索关键词"
    />

    <div class="category-body">
      <van-sidebar v-model="activeKey" class="category-side">
        <van-sidebar-item v-for="item in categories" :key="item" :title="item" />
      </van-sidebar>

      <div class="category-content">
        <div class="cat-item" v-for="item in subList" :key="item">
          <div class="cat-pic">
            <van-icon name="photo-o" size="22" color="#d9d9d9" />
          </div>
          <span class="cat-text">{{ item }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeKey = ref(0)

const categories = [
  '热门推荐',
  '手机',
  '空调',
  '冰箱',
  '洗衣机',
  '电视',
  '生活家电',
  '电脑办公',
  '厨卫大电',
  '智能数码',
  '食品酒饮',
  '家装建材'
]

const subList = [
  '手机',
  '平板电脑',
  '热水器',
  '冰箱',
  '电风扇',
  '奶粉',
  '白酒',
  '电火锅',
  '牛奶',
  '纸尿裤',
  '抽纸',
  '护肤套装'
]
</script>

<style lang="less" scoped>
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

  :deep(.van-search__content) {
    background: #f2f2f2;
  }
}

.category-body {
  display: flex;
  height: calc(100vh - 138px);

  .category-side {
    --van-sidebar-width: 84px;
    --van-sidebar-padding: 14px 12px;
    --van-sidebar-background: #f7f7f7;
    --van-sidebar-selected-background: #fff;
    --van-sidebar-selected-text-color: #e1251b;
    --van-sidebar-selected-border-color: #e1251b;
    flex-shrink: 0;
    overflow-y: auto;
    background: #f7f7f7;
  }

  .category-content {
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    align-content: flex-start;
    overflow-y: auto;
    padding: 6px 0;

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
      background: #fff;
      border: 1px solid #ebeef5;
      border-radius: 4px;
    }

    .cat-text {
      display: block;
      margin-top: 6px;
      font-size: 13px;
      color: #333;
    }
  }
}
</style>

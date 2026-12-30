<template>
  <div class="home-page">
    <!-- 顶部标题 + 搜索 -->
    <div class="home-header">
      <div class="home-title">京东商城</div>
      <van-search
        class="home-search"
        shape="round"
        background="#f5f5f5"
        placeholder="请在此输入搜索关键词"
        @click="$router.push('/search')"
      />
    </div>

    <!-- 轮播活动 -->
    <van-swipe class="home-banner" :autoplay="3000" indicator-color="#ffffff">
      <van-swipe-item v-for="item in banners" :key="item.id">
        <div class="banner">
          <div class="banner-info">
            <p class="banner-title">{{ item.title }}</p>
            <p class="banner-desc">{{ item.desc }}</p>
            <span class="banner-btn">立即抢购 &gt;</span>
          </div>
          <div class="banner-goods">
            <p class="goods-label">{{ item.goods }}</p>
            <div class="goods-pic"></div>
          </div>
        </div>
      </van-swipe-item>
    </van-swipe>

    <!-- 金刚区 -->
    <van-grid class="home-grid" :column-num="5" :border="false">
      <van-grid-item v-for="(item, index) in navList" :key="index">
        <div class="nav-icon" :style="{ background: item.bg }">
          <van-icon :name="item.icon" :color="item.color" size="26" />
        </div>
        <span class="nav-text">新品首发</span>
      </van-grid-item>
    </van-grid>

    <!-- 活动会场 -->
    <div class="home-activity">
      <div class="activity-side">
        <div class="activity-pic pic-kitchen"></div>
        <span class="activity-tag tag-red">厨卫尚新</span>
      </div>
      <div class="activity-main">
        <span class="activity-ribbon">主会场</span>
        <p class="activity-title">每满200减30</p>
        <span class="activity-sub">春尚新 &gt;</span>
      </div>
      <div class="activity-side">
        <div class="activity-pic pic-phone"></div>
        <span class="activity-tag tag-red">手机电脑</span>
      </div>
    </div>

    <!-- 猜你喜欢：数据流 onMounted -> getProducts -> list -> ProductCard -->
    <div class="guess-title">
      <span class="line"></span>
      <span class="text">猜你喜欢</span>
      <span class="line"></span>
    </div>
    <p v-if="loading" class="list-tip">加载中...</p>
    <p v-else-if="error" class="list-tip">{{ error }}</p>
    <div v-else class="product-grid">
      <ProductCard v-for="item in list" :key="item.id" :product="item" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProducts } from '@/api/products'
import ProductCard from '@/components/ProductCard.vue'

// 数据流：onMounted 时调用 getProducts()，结果存入 list 交给 ProductCard 渲染
// 可手改：接口地址/返回结构在 @/api/products，字段映射在 ProductCard
const list = ref([])
const loading = ref(false)
const error = ref('')

onMounted(async () => {
  loading.value = true
  error.value = ''
  try {
    list.value = await getProducts()
  } catch (e) {
    error.value = e.message || '商品加载失败，请稍后重试'
  } finally {
    loading.value = false
  }
})

const banners = [
  { id: 1, title: '六折封顶限时疯抢', desc: '品牌清仓品质保障', goods: '全麦欧包' },
  { id: 2, title: '新品首发低至五折', desc: '大牌新品抢鲜体验', goods: '春季新品' },
  { id: 3, title: '满200减30', desc: '春尚新主会场', goods: '家电会场' }
]

const navList = [
  { icon: 'gift-o', bg: '#fff0e6', color: '#ff6b35' },
  { icon: 'bag-o', bg: '#fdeef0', color: '#e56b7f' },
  { icon: 'shirt-o', bg: '#eaf3ff', color: '#5b8ff9' },
  { icon: 'coupon-o', bg: '#fff7e0', color: '#f5a623' },
  { icon: 'flower-o', bg: '#f3f0ff', color: '#8e7cf5' },
  { icon: 'smile-o', bg: '#eaf1ff', color: '#5b6ef9' },
  { icon: 'tv-o', bg: '#f0f0f0', color: '#666666' },
  { icon: 'fire-o', bg: '#fdeef0', color: '#e1576b' },
  { icon: 'clock-o', bg: '#f6f0e6', color: '#b58b4c' },
  { icon: 'flash-o', bg: '#ffecec', color: '#ff4d4f' }
]
</script>

<style lang="less" scoped>
.home-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部标题 + 搜索 */
.home-header {
  background: #f5f5f5;

  .home-title {
    height: 46px;
    line-height: 46px;
    font-size: 18px;
    font-weight: 600;
    color: #fff;
    text-align: center;
    letter-spacing: 1px;
    background: #c81623;
  }
}

.home-search {
  padding: 8px 10px;
  background: #f5f5f5;

  :deep(.van-search__content) {
    background: #fff;
  }
}

/* 轮播活动 */
.home-banner {
  .banner {
    position: relative;
    display: flex;
    justify-content: space-between;
    height: 148px;
    padding: 18px 14px;
    overflow: hidden;
    background: linear-gradient(120deg, #fbd05a 0%, #f5a623 100%);

    &::after {
      position: absolute;
      top: -30px;
      right: 42%;
      width: 160px;
      height: 220px;
      content: '';
      background: rgba(255, 255, 255, 0.12);
      transform: rotate(22deg);
    }
  }

  .banner-info {
    position: relative;
    z-index: 1;

    .banner-title {
      font-size: 21px;
      font-weight: 700;
      color: #2b2b2b;
    }

    .banner-desc {
      margin-top: 6px;
      font-size: 13px;
      color: #5b3c00;
    }

    .banner-btn {
      display: inline-block;
      padding: 5px 14px;
      margin-top: 14px;
      font-size: 12px;
      color: #fff;
      background: #d81e06;
      border-radius: 14px;
    }
  }

  .banner-goods {
    position: relative;
    z-index: 1;
    width: 104px;
    height: 96px;
    padding: 6px;
    margin-top: 8px;
    background: #fffdf2;
    border-radius: 6px;

    .goods-label {
      padding-left: 2px;
      font-size: 11px;
      color: #8a6d3b;
    }

    .goods-pic {
      height: 62px;
      margin-top: 4px;
      background:
        radial-gradient(circle at 30% 32%, #f7d9b6 0 8px, transparent 9px),
        radial-gradient(circle at 68% 40%, #e8c39a 0 10px, transparent 11px),
        radial-gradient(circle at 50% 72%, #f0dcc4 0 12px, transparent 13px),
        linear-gradient(135deg, #fdf3e6, #f6e3cd);
      border-radius: 4px;
    }
  }
}

/* 金刚区 */
.home-grid {
  :deep(.van-grid-item__content) {
    padding: 10px 0 8px;
    background: #fff;
  }

  .nav-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
  }

  .nav-text {
    margin-top: 6px;
    font-size: 12px;
    color: #333;
  }
}

/* 活动会场 */
.home-activity {
  display: flex;
  padding: 8px;
  margin-top: 8px;
  background: #fff;

  .activity-side {
    width: 88px;
    height: 96px;
    overflow: hidden;
    background: #f6fbf4;
    border: 1px solid #cdeed6;
    border-radius: 6px;

    .activity-pic {
      height: 68px;
    }

    .pic-kitchen {
      background:
        linear-gradient(160deg, rgba(0, 0, 0, 0.06), rgba(0, 0, 0, 0) 60%),
        linear-gradient(135deg, #d9dde0, #aeb6bb);
    }

    .pic-phone {
      background:
        linear-gradient(160deg, rgba(0, 0, 0, 0.06), rgba(0, 0, 0, 0) 60%),
        linear-gradient(135deg, #f2f0ea, #cdc7bb);
    }

    .activity-tag {
      display: block;
      height: 24px;
      line-height: 24px;
      font-size: 12px;
      color: #fff;
      text-align: center;

      &.tag-red {
        background: #ff5e6c;
      }
    }
  }

  .activity-main {
    position: relative;
    flex: 1;
    height: 96px;
    padding-top: 20px;
    margin: 0 6px;
    text-align: center;
    background: linear-gradient(135deg, #d9f7c4 0%, #c8f0a8 60%, #f8f0c4 100%);
    border-radius: 6px;

    .activity-ribbon {
      position: absolute;
      top: 0;
      left: 50%;
      padding: 1px 16px;
      font-size: 11px;
      color: #fff;
      background: #ff5e8a;
      border-radius: 0 0 4px 4px;
      transform: translateX(-50%);
    }

    .activity-title {
      font-size: 19px;
      font-weight: 700;
      color: #3d3d3d;
    }

    .activity-sub {
      display: inline-block;
      padding: 3px 12px;
      margin-top: 8px;
      font-size: 12px;
      color: #333;
      background: #fff;
      border-radius: 12px;
    }
  }
}

/* 猜你喜欢 */
.guess-title {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 0 10px;
  background: #fff;

  .line {
    width: 34px;
    height: 1px;
    background: #999;
  }

  .text {
    margin: 0 8px;
    font-size: 16px;
    color: #333;
  }
}

/* 商品列表：两列网格（375 设计稿下每列约 176px） */
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  padding: 0 8px 12px;
  background: #f5f5f5;
}

/* 加载中 / 错误文案 */
.list-tip {
  padding: 24px 0;
  font-size: 13px;
  color: #999;
  text-align: center;
  background: #fff;
}
</style>

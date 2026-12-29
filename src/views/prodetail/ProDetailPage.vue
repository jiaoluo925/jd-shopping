<template>
  <div class="detail-page">
    <van-nav-bar title="商品详情页" left-arrow @click-left="router.back()" />

    <!-- 商品主图 -->
    <div class="goods-pic">
      <van-icon name="photo-o" size="40" color="#dcdcdc" />
    </div>

    <!-- 价格与标题 -->
    <div class="goods-base">
      <p class="price-row">
        <span class="price">￥0.01</span>
        <del class="origin">￥0.01</del>
        <span class="sold">已售1000994件</span>
      </p>
      <p class="goods-title">
        三星手机 SAMSUNG Galaxy S23 8GB+256GB 超视觉夜拍系统 超清夜景 悠雾紫 5G手机 游戏拍...
      </p>
    </div>

    <!-- 服务 -->
    <div class="service-row">
      <span class="service">
        <van-icon name="checked" size="15" color="#e1251b" />
        <em>七天无理由退货</em>
      </span>
      <span class="service">
        <van-icon name="checked" size="15" color="#e1251b" />
        <em>48小时发货</em>
      </span>
      <van-icon name="arrow" class="arrow" size="14" color="#999" />
    </div>

    <!-- 商品评价 -->
    <div class="comment-block">
      <div class="comment-head">
        <span class="comment-title">商品评价 (30条)</span>
        <span class="more">查看更多 <van-icon name="arrow" size="12" /></span>
      </div>

      <div class="comment-item" v-for="item in comments" :key="item.time">
        <div class="comment-user">
          <div class="avatar"></div>
          <span class="username">{{ item.name }}</span>
          <van-rate
            readonly
            :model-value="item.star"
            :size="14"
            color="#f5b93b"
            void-color="#e6e6e6"
          />
        </div>
        <p class="comment-content">{{ item.content }}</p>
        <p class="comment-time">{{ item.time }}</p>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="detail-bar">
      <div class="bar-icon">
        <van-icon name="wap-home-o" size="20" color="#333" />
        <span>首页</span>
      </div>
      <div class="bar-icon">
        <van-icon name="shopping-cart-o" size="20" color="#333" />
        <span>购物车</span>
      </div>
      <van-button class="bar-btn btn-add" round>加入购物车</van-button>
      <van-button class="bar-btn btn-buy" round>立刻购买</van-button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const comments = [
  { name: '谷神不死', star: 2, content: '质量很不错 挺喜欢的', time: '2023-03-21 15:01:35' },
  { name: '谷神不死', star: 2, content: '又买了一台 真的很喜欢', time: '2023-03-21 15:02:52' },
  { name: '谷神不死', star: 2, content: '这个手机很不错', time: '2023-03-24 09:20:38' }
]
</script>

<style lang="less" scoped>
.detail-page {
  min-height: 100vh;
  padding-bottom: 56px;
  background: #fff;

  :deep(.van-nav-bar__title) {
    font-size: 17px;
    font-weight: 500;
    color: #222;
  }
}

/* 商品主图：固定 1:1 比例，避免图片缺失时占位塌陷 */
.goods-pic {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: linear-gradient(135deg, #f6f7f9, #e8ecf0);
}

/* 价格与标题 */
.goods-base {
  padding: 12px 14px 10px;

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
    display: -webkit-box;
    margin-top: 8px;
    overflow: hidden;
    font-size: 15px;
    line-height: 1.5;
    color: #222;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
}

/* 服务 */
.service-row {
  display: flex;
  align-items: center;
  padding: 11px 14px;
  border-top: 1px solid #f2f2f2;
  border-bottom: 8px solid #f5f5f5;

  .service {
    display: flex;
    align-items: center;
    margin-right: 16px;

    em {
      margin-left: 4px;
      font-size: 13px;
      font-style: normal;
      color: #333;
    }
  }

  .arrow {
    margin-left: auto;
  }
}

/* 商品评价 */
.comment-block {
  padding: 12px 14px 0;

  .comment-head {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .comment-title {
      font-size: 15px;
      color: #222;
    }

    .more {
      display: flex;
      align-items: center;
      font-size: 13px;
      color: #999;
    }
  }

  .comment-item {
    padding: 14px 0;
    border-bottom: 1px solid #f5f5f5;

    &:last-child {
      border-bottom: none;
    }
  }

  .comment-user {
    display: flex;
    align-items: center;

    .avatar {
      flex-shrink: 0;
      width: 24px;
      height: 24px;
      background: #ececec;
      border-radius: 50%;
    }

    .username {
      margin: 0 8px;
      font-size: 14px;
      color: #333;
    }
  }

  .comment-content {
    margin-top: 10px;
    font-size: 14px;
    color: #333;
  }

  .comment-time {
    margin-top: 8px;
    font-size: 13px;
    color: #999;
  }
}

/* 底部操作栏 */
.detail-bar {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9;
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 10px;
  background: #fff;
  border-top: 1px solid #f0f0f0;

  .bar-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 50px;

    span {
      margin-top: 2px;
      font-size: 10px;
      color: #333;
    }
  }

  .bar-btn {
    flex: 1;
    height: 38px;
    margin-left: 8px;
    font-size: 15px;
    color: #fff;
    border: none;
  }

  .btn-add {
    background: linear-gradient(90deg, #f7a51c, #ff8c1a);
  }

  .btn-buy {
    background: linear-gradient(90deg, #f5453a, #e1251b);
  }
}
</style>

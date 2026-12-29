<template>
  <div class="cart-page">
    <!-- 顶部标题 -->
    <div class="cart-header">
      <span class="cart-title">购物车</span>
      <div class="cart-actions">
        <van-icon name="ellipsis" size="20" />
        <van-icon name="aim" size="18" />
      </div>
    </div>

    <!-- 收货地址 -->
    <div class="cart-address">
      <van-button class="address-btn" color="#3cb371" size="small" round>
        请选择收货地址+
      </van-button>
    </div>

    <!-- 红蓝条纹分隔 -->
    <div class="cart-tape"></div>

    <!-- 商品列表 -->
    <div class="cart-shop">
      <p class="shop-title">
        <van-icon name="shop-o" size="14" />
        <span>购物车</span>
      </p>
      <div class="cart-item" v-for="item in cartList" :key="item.title">
        <van-checkbox
          v-model="item.checked"
          shape="round"
          icon-size="20"
          checked-color="#e1251b"
        />
        <div class="item-pic" :style="{ background: item.bg }"></div>
        <div class="item-info">
          <p class="item-title">{{ item.title }}</p>
          <div class="item-bottom">
            <span class="item-price">￥{{ item.price }}</span>
            <van-stepper v-model="item.num" :min="1" />
          </div>
        </div>
      </div>
    </div>

    <!-- 结算栏 -->
    <div class="cart-settle">
      <van-checkbox v-model="allChecked" shape="round" checked-color="#e1251b">
        全选
      </van-checkbox>
      <div class="settle-right">
        <span class="settle-total">
          合计：<em>￥158.00</em>
        </span>
        <van-button class="settle-btn" color="#e1251b">结算(2)</van-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const allChecked = ref(false)

const cartList = reactive([
  {
    title: '新款休闲板鞋韩版运动鞋女明显同款小白鞋女平底系带单鞋松糕跟',
    price: '139.00',
    num: 1,
    checked: false,
    bg: 'linear-gradient(135deg, #f4f4f4, #e2e6ea)'
  },
  {
    title: '安踏女鞋休闲鞋2017夏季新款正品女士高帮板鞋硫化鞋运动鞋女 黑/安踏白 38',
    price: '119.00',
    num: 1,
    checked: true,
    bg: 'linear-gradient(135deg, #f7f7f7, #dfe3e6)'
  },
  {
    title: '麦车饰 汽车手机支架 车载手机架塑料出风口吸盘多功能导航仪支架 车用导...',
    price: '39.00',
    num: 1,
    checked: true,
    bg: 'linear-gradient(135deg, #eef1f0, #d9e2dd)'
  }
])
</script>

<style lang="less" scoped>
.cart-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部标题 */
.cart-header {
  display: flex;
  align-items: center;
  height: 46px;
  padding: 0 14px;
  background: #c81623;

  .cart-title {
    flex: 1;
    font-size: 17px;
    font-weight: 600;
    color: #fff;
    text-align: center;
    letter-spacing: 1px;
  }

  .cart-actions {
    display: flex;
    align-items: center;
    color: #fff;

    .van-icon + .van-icon {
      margin-left: 14px;
    }
  }
}

/* 收货地址 */
.cart-address {
  padding: 10px 0 12px;
  text-align: center;
  background: #fff;

  .address-btn {
    height: 32px;
    padding: 0 16px;
    font-size: 13px;
  }
}

/* 红蓝条纹分隔 */
.cart-tape {
  height: 8px;
  background: repeating-linear-gradient(
    45deg,
    #d32f2f 0 8px,
    #ffffff 8px 16px,
    #1a237e 16px 24px,
    #ffffff 24px 32px
  );
}

/* 商品列表 */
.cart-shop {
  padding: 10px 12px 110px;
  background: #fff;

  .shop-title {
    display: flex;
    align-items: center;
    padding-bottom: 10px;
    font-size: 13px;
    color: #666;

    span {
      margin-left: 4px;
    }
  }

  .cart-item {
    display: flex;
    align-items: center;
    padding: 10px 0;
    border-top: 1px solid #f5f5f5;

    .item-pic {
      flex-shrink: 0;
      width: 76px;
      height: 76px;
      margin-left: 10px;
      border-radius: 4px;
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
  }
}

/* 结算栏 */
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

  .settle-right {
    display: flex;
    align-items: center;
  }

  .settle-total {
    margin-right: 10px;
    font-size: 13px;
    color: #333;

    em {
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      color: #e1251b;
    }
  }

  .settle-btn {
    width: 96px;
    height: 38px;
    font-size: 15px;
    border-radius: 4px;
  }
}
</style>

<template>
  <div class="mine-page">
    <!-- 用户信息 -->
    <div class="mine-header">
      <div class="avatar">
        <van-icon name="user-o" size="30" color="#fff" />
      </div>
      <div class="user-info">
        <p class="user-name">未登录</p>
        <p class="user-tip">点击登录账号</p>
      </div>
    </div>

    <!-- 账户数据 -->
    <div class="mine-card wallet-card">
      <div class="wallet-item" v-for="item in wallets" :key="item.label">
        <span class="wallet-num">0</span>
        <span class="wallet-label">{{ item.label }}</span>
      </div>
      <div class="wallet-item">
        <van-icon name="balance-o" size="22" color="#333" class="wallet-icon" />
        <span class="wallet-label">我的钱包</span>
      </div>
    </div>

    <!-- 我的订单 -->
    <div class="mine-card order-card">
      <div class="order-item" v-for="item in orders" :key="item.text">
        <van-icon :name="item.icon" size="24" color="#333" />
        <span class="order-text">{{ item.text }}</span>
      </div>
    </div>

    <!-- 我的服务 -->
    <div class="mine-card service-card">
      <p class="service-title">我的服务</p>
      <div class="service-grid">
        <div class="service-item" v-for="item in services" :key="item.text">
          <van-icon :name="item.icon" size="24" color="#e1251b" />
          <span class="service-text">{{ item.text }}</span>
        </div>
      </div>
    </div>

    <!-- 退出登录 -->
    <div class="logout-wrap">
      <van-button class="logout-btn" round block>退出登录</van-button>
    </div>
  </div>
</template>

<script setup>
const wallets = [
  { label: '账户余额' },
  { label: '积分' },
  { label: '优惠券' }
]

const orders = [
  { icon: 'orders-o', text: '全部订单' },
  { icon: 'clock-o', text: '待支付' },
  { icon: 'logistics', text: '待发货' },
  { icon: 'phone-o', text: '待收货' }
]

const services = [
  { icon: 'location-o', text: '收货地址' },
  { icon: 'gift-o', text: '领券中心' },
  { icon: 'coupon-o', text: '优惠券' },
  { icon: 'question-o', text: '我的帮助' },
  { icon: 'gold-coin-o', text: '我的积分' },
  { icon: 'refund-o', text: '退换/售后' }
]
</script>

<style lang="less" scoped>
.mine-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 用户信息 */
.mine-header {
  display: flex;
  align-items: center;
  padding: 22px 18px 26px;
  background: #ededed;

  .avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 62px;
    height: 62px;
    overflow: hidden;
    background: #cfcfcf;
    border-radius: 50%;
  }

  .user-info {
    margin-left: 12px;

    .user-name {
      font-size: 17px;
      font-weight: 600;
      color: #8a6a2f;
    }

    .user-tip {
      margin-top: 4px;
      font-size: 15px;
      color: #222;
    }
  }
}

.mine-card {
  margin: 10px 8px;
  padding: 14px 6px;
  background: #fff;
  border-radius: 8px;
}

/* 账户数据 */
.wallet-card {
  display: flex;

  .wallet-item {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;

    .wallet-num {
      font-size: 16px;
      font-weight: 600;
      color: #e1251b;
    }

    .wallet-icon {
      height: 20px;
      line-height: 20px;
    }

    .wallet-label {
      margin-top: 6px;
      font-size: 12px;
      color: #333;
    }
  }
}

/* 我的订单 */
.order-card {
  display: flex;
  padding: 16px 6px;

  .order-item {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;

    .order-text {
      margin-top: 8px;
      font-size: 12px;
      color: #333;
    }
  }
}

/* 我的服务 */
.service-card {
  padding: 14px 12px 6px;

  .service-title {
    font-size: 15px;
    font-weight: 600;
    color: #222;
  }

  .service-grid {
    display: flex;
    flex-wrap: wrap;
    margin-top: 6px;
  }

  .service-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 25%;
    padding: 12px 0;

    .service-text {
      margin-top: 8px;
      font-size: 12px;
      color: #c81623;
    }
  }
}

/* 退出登录 */
.logout-wrap {
  padding: 18px 40px 24px;

  .logout-btn {
    height: 40px;
    font-size: 15px;
    color: #666;
    background: #fff;
    border: 1px solid #e5e5e5;
  }
}
</style>

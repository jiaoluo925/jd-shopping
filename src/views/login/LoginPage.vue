<template>
  <div class="login-page">
    <van-nav-bar title="登录" left-arrow @click-left="router.back()" />

    <div class="login-content">
      <p class="login-title">手机号登录</p>
      <p class="login-desc">未注册的手机号登录后将自动注册</p>

      <div class="login-form">
        <div class="form-item">
          <input v-model="form.phone" class="form-input" placeholder="请输入手机号码" />
        </div>

        <!-- 图形验证码 需要修改成图片-->
        <div class="form-item">
          <input v-model="form.captcha" class="form-input" placeholder="请输入图形验证码" />
          <div class="captcha">
            <span>W</span>
            <span>N</span>
            <span>R</span>
            <span>M</span>
          </div>
        </div>

        <div class="form-item">
          <input v-model="form.code" class="form-input" placeholder="请输入短信验证码" />
          <span class="get-code">获取验证码</span>
        </div>
      </div>

      <van-button class="login-btn" block round>登录</van-button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  phone: '',
  captcha: '',
  code: ''
})
</script>

<style lang="less" scoped>
.login-page {
  min-height: 100vh;
  background: #fff;

  :deep(.van-nav-bar) {
    --van-nav-bar-icon-color: #e1251b;

    &::after {
      border-bottom-color: #f2f2f2;
    }
  }

  :deep(.van-nav-bar__title) {
    font-size: 17px;
    font-weight: 500;
    color: #222;
  }
}

.login-content {
  padding: 0 24px;
}

.login-title {
  margin-top: 46px;
  font-size: 30px;
  font-weight: 600;
  color: #222;
}

.login-desc {
  margin-top: 30px;
  font-size: 15px;
  color: #c8c8c8;
}

.login-form {
  margin-top: 18px;

  .form-item {
    display: flex;
    align-items: center;
    height: 56px;
    border-bottom: 1px solid #f0f0f0;
  }

  .form-input {
    flex: 1;
    min-width: 0;
    font-size: 15px;
    color: #333;
    background: transparent;
    border: none;
    outline: none;

    &::placeholder {
      color: #999;
    }
  }

  .captcha {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 112px;
    height: 42px;
    overflow: hidden;
    background: #eff7f7;
    border-radius: 4px;

    span {
      font-family: Georgia, serif;
      font-size: 18px;
      font-style: italic;
      font-weight: 600;

      &:nth-child(1) {
        color: #4a4a4a;
        transform: rotate(-6deg);
      }

      &:nth-child(2) {
        color: #7b5ea7;
        transform: rotate(8deg);
      }

      &:nth-child(3) {
        color: #3b6fd4;
        transform: rotate(-4deg);
      }

      &:nth-child(4) {
        color: #8b5fc4;
        transform: rotate(6deg);
      }
    }
  }

  .get-code {
    flex-shrink: 0;
    margin-left: 10px;
    font-size: 15px;
    color: #e1251b;
  }
}

.login-btn {
  height: 46px;
  margin-top: 44px;
  font-size: 16px;
  color: #fff;
  background: #c81623;
  border: none;
}
</style>

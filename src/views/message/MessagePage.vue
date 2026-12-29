<template>
  <div class="message-page">
    <!-- 顶部标题 -->
    <div class="msg-header">
      <span class="msg-title">消息</span>
      <van-icon name="delete-o" class="header-icon" size="20" />
      <van-icon name="ellipsis" class="header-icon" size="20" />
    </div>

    <!-- 消息分类入口 -->
    <div class="msg-entries">
      <div class="entry" v-for="entry in entries" :key="entry.text">
        <div class="entry-icon" :style="{ background: entry.bg }">
          <van-icon :name="entry.icon" :color="entry.color" size="26" />
        </div>
        <span class="entry-text">{{ entry.text }}</span>
      </div>
    </div>

    <!-- 筛选 -->
    <div class="msg-tabs">
      <span
        v-for="tab in tabs"
        :key="tab.text"
        class="tab"
        :class="{ active: tab.text === '全部' }"
      >
        {{ tab.text }}
        <i v-if="tab.tag" class="tab-tag">{{ tab.tag }}</i>
      </span>
    </div>

    <!-- 消息列表 -->
    <div class="msg-list">
      <template v-for="section in sections" :key="section.title">
        <div v-if="section.title" class="section-title">{{ section.title }}</div>
        <div class="msg-item" v-for="item in section.items" :key="item.name">
          <div class="avatar" :style="{ background: item.bg }">{{ item.mark }}</div>
          <div class="item-main">
            <div class="item-title">
              <span class="name">{{ item.name }}</span>
              <span v-if="item.join" class="join-btn">加入群聊 &gt;</span>
              <span v-if="item.badge" class="badge">{{ item.badge }}</span>
            </div>
            <p class="item-desc">{{ item.desc }}</p>
          </div>
          <span v-if="item.time" class="item-time">{{ item.time }}</span>
          <van-icon v-if="item.closable" name="cross" class="item-close" size="10" />
        </div>
      </template>
      <p class="msg-end">没有更多消息了</p>
    </div>
  </div>
</template>

<script setup>
const entries = [
  { text: '会话', icon: 'smile-o', color: '#ffffff', bg: 'linear-gradient(135deg, #ff7a6b, #f5453a)' },
  { text: '物流', icon: 'logistics', color: '#4d9bff', bg: '#f3f7ff' },
  { text: '提醒', icon: 'bell', color: '#f5b93b', bg: '#fffaf0' },
  { text: '优惠', icon: 'coupon-o', color: '#f2673f', bg: '#fff4f0' },
  { text: '互动', icon: 'chat-o', color: '#8e7cf5', bg: '#f6f3ff' }
]

const tabs = [
  { text: '全部' }
]

const sections = [
  {
    title: '',
    items: [
      {
        name: '京东客服',
        mark: '客服',
        bg: 'linear-gradient(135deg, #f9d7c8, #e8a07f)',
        badge: '官方',
        desc: '京东客服很高兴为您服务'
      }
    ]
  },
  {
    title: '一天前的消息',
    items: [
      {
        name: 'KTC京东自营旗舰店',
        mark: 'KTC',
        bg: 'linear-gradient(135deg, #4a2a6b, #1b0f2b)',
        desc: 'KTC显示器年终钜惠！',
        time: '2026-12-22'
      },
      {
        name: '惠普（HP）OMEN暗影精灵...',
        mark: 'HP',
        bg: 'linear-gradient(135deg, #e8443f, #b01c18)',
        desc: '欢迎您光临本店',
        time: '2026-10-20'
      }
    ]
  }
]
</script>

<style lang="less" scoped>
.message-page {
  min-height: 100vh;
  background: #fff;
}

/* 顶部标题 */
.msg-header {
  display: flex;
  align-items: center;
  height: 46px;
  padding: 0 14px;
  background: #fff;

  .msg-title {
    flex: 1;
    font-size: 18px;
    font-weight: 600;
    color: #222;
  }

  .header-icon {
    margin-left: 16px;
    color: #333;
  }
}

/* 消息入口 */
.msg-entries {
  display: flex;
  padding: 14px 0 12px;
  background: #fff;

  .entry {
    flex: 1;
    text-align: center;
  }

  .entry-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    margin: 0 auto;
    border-radius: 14px;
  }

  .entry-text {
    display: block;
    margin-top: 8px;
    font-size: 12px;
    color: #333;
  }
}

/* 筛选 */
.msg-tabs {
  display: flex;
  align-items: center;
  padding: 12px 14px;
  background: #fff;

  .tab {
    position: relative;
    margin-right: 26px;
    font-size: 15px;
    color: #666;

    &.active {
      font-weight: 600;
      color: #222;
    }

    &.active::after {
      position: absolute;
      bottom: -6px;
      left: 50%;
      width: 20px;
      height: 2px;
      content: '';
      background: #222;
      border-radius: 2px;
      transform: translateX(-50%);
    }
  }

  .tab-tag {
    display: inline-block;
    padding: 0 3px;
    margin-left: 3px;
    font-size: 10px;
    font-style: normal;
    color: #fff;
    background: #ff4d2d;
    border-radius: 3px;
  }
}

/* 消息列表 */
.msg-list {
  background: #fff;

  .section-title {
    padding: 8px 14px;
    font-size: 13px;
    color: #666;
    background: #f5f5f5;
  }

  .msg-item {
    display: flex;
    align-items: flex-start;
    padding: 12px 14px;
    border-top: 1px solid #f7f7f7;
  }

  .avatar {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    font-size: 13px;
    font-weight: 600;
    color: #fff;
    border-radius: 10px;
  }

  .item-main {
    flex: 1;
    min-width: 0;
    margin-left: 10px;
  }

  .item-title {
    display: flex;
    align-items: center;

    .name {
      overflow: hidden;
      font-size: 15px;
      font-weight: 500;
      color: #222;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .join-btn {
      flex-shrink: 0;
      padding: 1px 8px;
      margin-left: 6px;
      font-size: 11px;
      color: #7b4dff;
      background: #f3ecff;
      border-radius: 10px;
    }

    .badge {
      flex-shrink: 0;
      padding: 0 4px;
      margin-left: 6px;
      font-size: 10px;
      line-height: 16px;
      color: #999;
      border: 1px solid #ddd;
      border-radius: 3px;
    }
  }

  .item-desc {
    margin-top: 6px;
    overflow: hidden;
    font-size: 13px;
    color: #999;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .item-time {
    flex-shrink: 0;
    margin-left: 8px;
    font-size: 12px;
    color: #bbb;
  }

  .item-close {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-left: 8px;
    color: #fff;
    background: #dcdcdc;
    border-radius: 50%;
  }

  .msg-end {
    padding: 18px 0 24px;
    font-size: 12px;
    color: #bbb;
    text-align: center;
  }
}
</style>

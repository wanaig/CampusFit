<template>
  <div class="top-bar">
    <div class="top-greeting">
      <h1><span class="wave">👋</span> 嗨，{{ userName }}，今天也要加油鸭！</h1>
      <div class="date-text">{{ currentDate }}</div>
    </div>
    <div class="top-actions">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="搜索运动、课程..." v-model="searchText" />
      </div>
      <button class="top-btn" @click="$router.push('/notice')">
        🔔
        <span v-if="hasNotice" class="dot"></span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '@/store/user'
import dayjs from 'dayjs'

const userStore = useUserStore()
const searchText = ref('')
const hasNotice = ref(true)

const userName = computed(() => userStore.userInfo.realName || '同学')

const currentDate = computed(() => {
  const now = dayjs()
  const weekNames = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  const weekNum = Math.ceil(now.date() / 7)
  return `${now.year()}年${now.month() + 1}月${now.date()}日 ${weekNames[now.day()]} · 第${weekNum}周`
})
</script>

<style lang="scss" scoped>
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  animation: slideUp 0.6s ease both;
}

.top-greeting {
  h1 {
    font-size: 28px;
    font-weight: 900;
    line-height: 1.3;
    margin-bottom: 4px;

    .wave {
      display: inline-block;
      animation: wave 2.5s ease-in-out infinite;
      transform-origin: 70% 70%;
    }
  }

  .date-text {
    font-size: 14px;
    color: var(--text-muted);
  }
}

@keyframes wave {
  0%, 100% { transform: rotate(0deg); }
  10% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
  30% { transform: rotate(14deg); }
  40% { transform: rotate(-4deg); }
  50% { transform: rotate(10deg); }
  60%, 100% { transform: rotate(0deg); }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--surface);
  border-radius: 14px;
  padding: 10px 16px;
  box-shadow: var(--shadow-soft);
  border: 2px solid transparent;
  transition: all 0.3s ease;
  min-width: 220px;

  &:focus-within {
    border-color: var(--pink-light);
    box-shadow: var(--shadow-float);
  }

  input {
    border: none;
    outline: none;
    background: none;
    font-size: 13px;
    font-family: inherit;
    color: var(--text-primary);
    width: 100%;

    &::placeholder { color: var(--text-muted); }
  }

  .search-icon { font-size: 16px; }
}

.top-btn {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: var(--surface);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  cursor: pointer;
  box-shadow: var(--shadow-soft);
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-float);
  }

  .dot {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 8px;
    height: 8px;
    background: var(--pink-bright);
    border-radius: 50%;
    border: 2px solid var(--surface);
  }
}
</style>

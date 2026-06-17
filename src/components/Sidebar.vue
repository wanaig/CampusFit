<template>
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="sidebar-logo-icon">🏃‍♀️</div>
      <div class="sidebar-logo-text">Campus<span>Fit</span></div>
    </div>

    <div class="nav-group-label">主要功能</div>
    <nav class="sidebar-nav">
      <router-link
        v-for="item in mainMenus"
        :key="item.path"
        :to="item.path"
        :class="['nav-link', { active: isActive(item.path) }]"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        {{ item.title }}
        <span v-if="item.badge" class="nav-badge">{{ item.badge }}</span>
      </router-link>
    </nav>

    <div class="nav-group-label">其他</div>
    <nav class="sidebar-nav">
      <router-link
        v-for="item in otherMenus"
        :key="item.path"
        :to="item.path"
        :class="['nav-link', { active: isActive(item.path) }]"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        {{ item.title }}
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <div class="user-card" @click="showUserMenu = !showUserMenu">
        <div class="user-avatar">🌸</div>
        <div>
          <div class="user-name">{{ userInfo.realName || '用户' }}</div>
          <div class="user-dept">{{ userInfo.deptName || '未分配' }}</div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/store/user'

const route = useRoute()
const userStore = useUserStore()
const showUserMenu = ref(false)

const userInfo = computed(() => userStore.userInfo)

const mainMenus = [
  { path: '/dashboard', icon: '🏠', title: '仪表盘' },
  { path: '/checkin', icon: '✏️', title: '运动打卡', badge: 'New' },
  { path: '/analysis', icon: '📊', title: '数据分析' },
  { path: '/challenge', icon: '🏅', title: '运动挑战' },
  { path: '/community', icon: '👥', title: '运动社区' }
]

const otherMenus = [
  { path: '/health-knowledge', icon: '💡', title: '健康知识' },
  { path: '/settings', icon: '⚙️', title: '系统设置' },
  { path: '/help', icon: '❓', title: '帮助反馈' }
]

const isActive = (path) => {
  return route.path.startsWith(path)
}
</script>

<style lang="scss" scoped>
.sidebar {
  width: 260px;
  height: 100vh;
  background: var(--surface);
  border-right: 1px solid rgba(255, 107, 157, 0.08);
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  flex-shrink: 0;
  z-index: 50;
  animation: slideRight 0.6s ease both;
}

@keyframes slideRight {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
  padding: 0 4px;
}

.sidebar-logo-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 6px 20px rgba(255, 107, 157, 0.35);
  animation: bounceIn 0.8s ease both 0.2s;
}

.sidebar-logo-text {
  font-family: 'Quicksand', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);

  span {
    color: var(--pink);
  }
}

@keyframes bounceIn {
  from { opacity: 0; transform: scale(0.3); }
  50% { transform: scale(1.08); }
  70% { transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.nav-group-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  padding: 0 16px;
  margin-bottom: 10px;
  margin-top: 28px;

  &:first-of-type { margin-top: 0; }
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  text-decoration: none;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
  border: none;
  background: none;
  width: 100%;
  text-align: left;

  &:hover {
    background: var(--pink-pale);
    color: var(--pink);
  }

  &.active {
    background: linear-gradient(135deg, var(--pink-pale), #ffe8f0);
    color: var(--pink-bright);
    font-weight: 600;
    box-shadow: 0 2px 12px rgba(255, 107, 157, 0.1);
  }

  .nav-icon {
    font-size: 20px;
    width: 24px;
    text-align: center;
  }

  .nav-badge {
    margin-left: auto;
    background: var(--pink);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 20px;
    min-width: 22px;
    text-align: center;
  }
}

.sidebar-footer {
  margin-top: auto;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 107, 157, 0.08);
}

.user-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: var(--pink-pale); }
}

.user-avatar {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--pink-light), var(--lavender-light));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
}

.user-dept {
  font-size: 12px;
  color: var(--text-muted);
}
</style>

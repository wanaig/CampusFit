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

    <div class="sidebar-footer" ref="footerRef">
      <transition name="user-menu">
        <div v-show="userMenuOpen" class="user-menu-popover">
          <button class="menu-item" @click="onMenuClick('profile')">
            <span class="menu-icon-wrap pink">
              <el-icon><UserFilled /></el-icon>
            </span>
            <span class="menu-text">个人信息</span>
            <el-icon class="menu-arrow"><ArrowRight /></el-icon>
          </button>
          <button class="menu-item" @click="onMenuClick('settings')">
            <span class="menu-icon-wrap purple">
              <el-icon><Setting /></el-icon>
            </span>
            <span class="menu-text">账户设置</span>
            <el-icon class="menu-arrow"><ArrowRight /></el-icon>
          </button>
          <div class="menu-divider"></div>
          <button class="menu-item danger" @click="onMenuClick('logout')">
            <span class="menu-icon-wrap red">
              <el-icon><SwitchButton /></el-icon>
            </span>
            <span class="menu-text">退出登录</span>
            <el-icon class="menu-arrow"><ArrowRight /></el-icon>
          </button>
        </div>
      </transition>

      <div class="user-card" :class="{ active: userMenuOpen }" @click="toggleUserMenu">
        <div class="user-avatar">{{ avatarEmoji }}</div>
        <div class="user-info">
          <div class="user-name">{{ userInfo.realName || '用户' }}</div>
          <div class="user-dept">{{ userInfo.deptName || '未分配' }}</div>
        </div>
        <el-icon :class="['user-arrow', { rotated: userMenuOpen }]">
          <ArrowUp />
        </el-icon>
      </div>
    </div>
  </aside>

  <!-- 个人信息弹窗 (自定义) -->
  <transition name="profile-fade">
    <div v-if="profileVisible" class="profile-mask" @click.self="profileVisible = false">
      <div class="profile-modal" @click.stop>
        <div class="modal-decoration">
          <div class="deco-circle c1"></div>
          <div class="deco-circle c2"></div>
          <div class="deco-circle c3"></div>
        </div>

        <button class="modal-close" @click="profileVisible = false" aria-label="关闭">
          <el-icon><Close /></el-icon>
        </button>

        <div class="profile-content" v-if="userInfo && userInfo.id">
          <div class="profile-banner">
            <div class="profile-avatar-ring">
              <div class="profile-avatar">{{ avatarEmoji }}</div>
              <div class="avatar-sparkle s1"></div>
              <div class="avatar-sparkle s2"></div>
              <div class="avatar-sparkle s3"></div>
            </div>
            <h2 class="profile-name">{{ userInfo.realName || '用户' }}</h2>
            <div class="profile-tag">
              <span class="role-dot" :class="userInfo.role"></span>
              <span>{{ roleLabel }}</span>
            </div>
            <p class="profile-bio">{{ userInfo.deptName || '未分配部门' }}</p>
          </div>

          <div class="profile-stats">
            <div class="stat-block">
              <div class="stat-num">28</div>
              <div class="stat-label">打卡</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-block">
              <div class="stat-num">1.6K</div>
              <div class="stat-label">积分</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-block">
              <div class="stat-num">12</div>
              <div class="stat-label">勋章</div>
            </div>
          </div>

          <div class="info-list">
            <div class="info-row">
              <div class="info-icon">🆔</div>
              <div class="info-content">
                <div class="info-label">用户 ID</div>
                <div class="info-value">#{{ userInfo.id }}</div>
              </div>
            </div>
            <div class="info-row">
              <div class="info-icon">👤</div>
              <div class="info-content">
                <div class="info-label">用户名</div>
                <div class="info-value">{{ userInfo.username || '-' }}</div>
              </div>
            </div>
            <div class="info-row">
              <div class="info-icon">📛</div>
              <div class="info-content">
                <div class="info-label">真实姓名</div>
                <div class="info-value">{{ userInfo.realName || '-' }}</div>
              </div>
            </div>
            <div class="info-row">
              <div class="info-icon">🏢</div>
              <div class="info-content">
                <div class="info-label">所属部门</div>
                <div class="info-value">{{ userInfo.deptName || '未分配' }}</div>
              </div>
            </div>
            <div class="info-row">
              <div class="info-icon">🔑</div>
              <div class="info-content">
                <div class="info-label">身份标识</div>
                <div class="info-value">
                  <span :class="['role-pill', userInfo.role]">{{ userStore.roleType || '-' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <el-button class="footer-btn primary" @click="goSettings">
              <el-icon><Setting /></el-icon>
              <span>账户设置</span>
            </el-button>
            <el-button class="footer-btn" @click="profileVisible = false">
              关闭
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import {
  ArrowUp,
  ArrowRight,
  UserFilled,
  Setting,
  SwitchButton,
  Close
} from '@element-plus/icons-vue'
import { useUserStore } from '@/store/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const profileVisible = ref(false)
const userMenuOpen = ref(false)
const footerRef = ref(null)

const userInfo = computed(() => userStore.userInfo)

const roleMap = {
  admin: { label: '管理员', type: 'danger', emoji: '👑' },
  teacher: { label: '教师', type: 'warning', emoji: '👨‍🏫' },
  student: { label: '学生', type: 'success', emoji: '🌸' }
}

const roleLabel = computed(() => roleMap[userInfo.value.role]?.label || '用户')
const roleTagType = computed(() => roleMap[userInfo.value.role]?.type || 'info')
const avatarEmoji = computed(() => {
  return roleMap[userInfo.value.role]?.emoji
    || userStore.userInfo?.avatar
    || (userInfo.value.realName ? userInfo.value.realName[0] : '🌸')
})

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

const toggleUserMenu = () => {
  userMenuOpen.value = !userMenuOpen.value
}

const closeUserMenu = () => {
  userMenuOpen.value = false
}

const onMenuClick = async (command) => {
  userMenuOpen.value = false
  await nextTick()
  if (command === 'profile') {
    profileVisible.value = true
  } else if (command === 'settings') {
    router.push('/settings')
  } else if (command === 'logout') {
    try {
      await ElMessageBox.confirm('确定要退出登录吗?', '提示', {
        confirmButtonText: '退出',
        cancelButtonText: '取消',
        type: 'warning'
      })
      userStore.logout()
      ElMessage.success('已退出登录')
      router.push('/login')
    } catch {
      /* user cancelled */
    }
  }
}

const goSettings = () => {
  profileVisible.value = false
  router.push('/settings')
}

const onDocumentMouseDown = (e) => {
  if (!userMenuOpen.value) return
  const el = footerRef.value
  if (el && !el.contains(e.target)) {
    userMenuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', onDocumentMouseDown, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocumentMouseDown, true)
})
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
  position: relative;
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
  transition: all 0.2s;
  outline: none;
  user-select: none;

  &:hover,
  &.active {
    background: var(--pink-pale);
  }

  &.active {
    background: linear-gradient(135deg, var(--pink-pale), var(--lavender-light));
    box-shadow: 0 4px 12px rgba(255, 107, 157, 0.15);
  }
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

.user-info {
  flex: 1;
  min-width: 0;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--text-primary);
}

.user-dept {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-arrow {
  color: var(--text-muted);
  font-size: 14px;
  transition: transform 0.3s ease, color 0.2s;
  flex-shrink: 0;

  &.rotated {
    transform: rotate(180deg);
    color: var(--pink);
  }
}

.user-card:hover .user-arrow {
  color: var(--pink);
}

.user-menu-popover {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% + 10px);
  background: var(--surface);
  border-radius: 18px;
  padding: 8px;
  box-shadow: 0 16px 48px rgba(58, 45, 63, 0.2);
  border: 1px solid rgba(255, 107, 157, 0.1);
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transform-origin: bottom center;
  pointer-events: auto;

  &::after {
    content: '';
    position: absolute;
    bottom: -7px;
    left: 32px;
    transform: rotate(45deg);
    width: 12px;
    height: 12px;
    background: var(--surface);
    border-right: 1px solid rgba(255, 107, 157, 0.1);
    border-bottom: 1px solid rgba(255, 107, 157, 0.1);
  }
}

.user-menu-enter-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.user-menu-leave-active {
  transition: all 0.2s ease;
}
.user-menu-enter-from,
.user-menu-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.95);
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 11px 14px;
  border: none;
  background: transparent;
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  text-align: left;
  transition: all 0.2s ease;
  font-family: inherit;

  &:hover {
    background: var(--pink-pale);
    transform: translateX(2px);

    .menu-arrow {
      opacity: 1;
      transform: translateX(0);
      color: var(--pink);
    }
  }

  &.danger {
    color: #e74c3c;

    &:hover {
      background: linear-gradient(135deg, #ffe5e5, #fff0f5);
      color: #c0392b;
    }
  }
}

.menu-icon-wrap {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
  color: #fff;

  &.pink {
    background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  }
  &.purple {
    background: linear-gradient(135deg, #c084fc, #a855f7);
  }
  &.red {
    background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
  }
}

.menu-text {
  flex: 1;
}

.menu-arrow {
  font-size: 14px;
  color: var(--text-muted);
  opacity: 0;
  transform: translateX(-4px);
  transition: all 0.2s ease;
}

.menu-divider {
  height: 1px;
  background: var(--bg);
  margin: 4px 8px;
}

:global(.user-dropdown-menu) { display: none; }

.profile-mask {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(58, 45, 63, 0.45);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.profile-fade-enter-active,
.profile-fade-leave-active {
  transition: opacity 0.25s ease;

  .profile-modal {
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease;
  }
}

.profile-fade-enter-from,
.profile-fade-leave-to {
  opacity: 0;

  .profile-modal {
    transform: scale(0.85) translateY(20px);
    opacity: 0;
  }
}

.profile-modal {
  position: relative;
  width: 100%;
  max-width: 460px;
  background: var(--surface);
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(58, 45, 63, 0.25);
  max-height: 90vh;
  overflow-y: auto;
}

.modal-decoration {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;

  .deco-circle {
    position: absolute;
    border-radius: 50%;
    filter: blur(40px);
    opacity: 0.4;
  }

  .c1 {
    width: 180px; height: 180px;
    background: var(--pink);
    top: -60px; right: -40px;
    animation: decoFloat 8s ease-in-out infinite;
  }
  .c2 {
    width: 140px; height: 140px;
    background: var(--lavender);
    bottom: -40px; left: -30px;
    animation: decoFloat 10s ease-in-out infinite reverse;
  }
  .c3 {
    width: 100px; height: 100px;
    background: var(--mint);
    top: 40%; left: 60%;
    animation: decoFloat 12s ease-in-out infinite;
  }
}

@keyframes decoFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(20px, -15px) scale(1.1); }
  66% { transform: translate(-15px, 10px) scale(0.9); }
}

.modal-close {
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 10;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 0.2s ease;

  &:hover {
    background: #fff;
    color: var(--pink);
    transform: rotate(90deg);
  }
}

.profile-content {
  position: relative;
  z-index: 1;
  padding: 32px 28px 24px;
}

.profile-banner {
  text-align: center;
  margin-bottom: 24px;
}

.profile-avatar-ring {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto 16px;
}

.profile-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  box-shadow:
    0 0 0 5px #fff,
    0 0 0 7px var(--pink),
    0 12px 30px rgba(255, 107, 157, 0.4);
  position: relative;
  z-index: 2;
}

.avatar-sparkle {
  position: absolute;
  width: 10px;
  height: 10px;
  background: var(--yellow);
  border-radius: 50%;
  z-index: 3;
  box-shadow: 0 0 12px var(--yellow);

  &.s1 { top: 5px; left: 15px; animation: sparkle 2s ease-in-out infinite; }
  &.s2 { top: 50%; right: 0; animation: sparkle 2.5s ease-in-out infinite 0.5s; background: var(--sky); box-shadow: 0 0 12px var(--sky); }
  &.s3 { bottom: 8px; left: 5px; animation: sparkle 3s ease-in-out infinite 1s; background: var(--mint); box-shadow: 0 0 12px var(--mint); }
}

@keyframes sparkle {
  0%, 100% { transform: scale(0.6); opacity: 0.6; }
  50% { transform: scale(1.2); opacity: 1; }
}

.profile-name {
  font-size: 22px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 8px;
  background: linear-gradient(135deg, var(--text-primary), var(--rose-deep));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.profile-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: var(--pink-pale);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: var(--pink);
  margin-bottom: 6px;
}

.role-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--pink);
  box-shadow: 0 0 8px var(--pink);

  &.admin { background: #e74c3c; box-shadow: 0 0 8px #e74c3c; }
  &.teacher { background: var(--sky); box-shadow: 0 0 8px var(--sky); }
  &.student { background: var(--mint); box-shadow: 0 0 8px var(--mint); }
}

.profile-bio {
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
}

.profile-stats {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 18px 0;
  margin-bottom: 20px;
  background: linear-gradient(135deg, var(--pink-pale), var(--lavender-light));
  border-radius: 18px;
}

.stat-block {
  text-align: center;
  flex: 1;
}

.stat-num {
  font-family: 'Quicksand', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 2px;
}

.stat-divider {
  width: 1px;
  height: 30px;
  background: rgba(255, 107, 157, 0.2);
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 20px;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 14px;
  transition: background 0.2s;

  &:hover {
    background: var(--bg);
  }
}

.info-icon {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: var(--pink-pale);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.info-content {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-width: 0;
  gap: 12px;
}

.info-label {
  font-size: 13px;
  color: var(--text-muted);
}

.info-value {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  text-align: right;
}

.role-pill {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &.admin { background: #ffe5e5; color: #e74c3c; }
  &.teacher { background: var(--sky-light); color: #3498db; }
  &.student { background: var(--mint-pale); color: #2ecc71; }
}

.modal-footer {
  display: flex;
  gap: 10px;
  padding-top: 4px;
}

.footer-btn {
  flex: 1;
  height: 42px;
  border-radius: 14px;
  font-weight: 600;
  background: var(--bg);
  border: none;
  color: var(--text-secondary);

  &:hover {
    background: var(--pink-pale);
    color: var(--pink);
  }

  &.primary {
    background: linear-gradient(135deg, var(--pink), var(--rose-deep));
    color: #fff;

    &:hover {
      background: linear-gradient(135deg, var(--rose-deep), var(--pink));
      color: #fff;
      transform: translateY(-1px);
      box-shadow: 0 8px 20px rgba(255, 107, 157, 0.4);
    }
  }
}
</style>

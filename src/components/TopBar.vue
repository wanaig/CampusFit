<template>
  <div class="top-bar">
    <div class="top-greeting">
      <h1><span class="wave">👋</span> 嗨，{{ userName }}，今天也要加油鸭！</h1>
      <div class="date-text">{{ currentDate }}</div>
    </div>
    <div class="top-actions">
      <!-- 搜索框 -->
      <div class="search-wrap" ref="searchWrapRef">
        <el-input
          v-model="keyword"
          placeholder="搜索运动、课程、知识..."
          clearable
          class="search-input"
          @input="handleSearch"
          @focus="searchFocus = true"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
          <template #suffix>
            <el-button v-if="keyword" text class="search-go" @click="goSearch">
              搜索
            </el-button>
          </template>
        </el-input>
      </div>

      <!-- 通知按钮 -->
      <div class="notice-wrap" ref="noticeWrapRef">
        <button class="notice-btn" :class="{ active: noticeOpen }" @click="toggleNotice">
          <el-icon :size="20"><Bell /></el-icon>
          <span v-if="unreadCount > 0" class="notice-badge">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>
        </button>
      </div>
    </div>

    <!-- 搜索面板 - 通过 teleport 渲染到 body,确保不被任何父级覆盖 -->
    <Teleport to="body">
      <transition name="search-panel">
        <div
          v-show="searchFocus"
          class="search-panel"
          :style="searchPanelStyle"
          @click.stop
        >
          <div v-if="searchResults.length > 0" class="search-results">
            <div class="panel-title">
              <span>🔍 搜索结果</span>
              <span class="result-count">{{ searchResults.length }} 项</span>
            </div>
            <div
              v-for="item in searchResults.slice(0, 6)"
              :key="item.id + item.type"
              class="result-item"
              @click="handleResult(item)"
            >
              <div class="result-icon" :class="item.type">
                {{ item.icon }}
              </div>
              <div class="result-info">
                <div class="result-title" v-html="highlightKeyword(item.title)"></div>
                <div class="result-meta">
                  <el-tag size="small" :type="getTypeTag(item.type)" effect="plain">
                    {{ item.typeLabel }}
                  </el-tag>
                  <span v-if="item.author">{{ item.author }}</span>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="hot-search">
            <div class="panel-title">
              <span>🔥 热门搜索</span>
            </div>
            <div class="hot-tags">
              <span
                v-for="(tag, i) in hotTags"
                :key="tag"
                :class="['hot-tag', `rank-${i + 1}`]"
                @click="quickSearch(tag)"
              >
                <span v-if="i < 3" class="hot-rank">{{ i + 1 }}</span>
                {{ tag }}
              </span>
            </div>
          </div>

          <div class="search-history" v-if="searchHistory.length > 0">
            <div class="panel-title">
              <span>🕐 最近搜索</span>
              <el-button text size="small" @click.stop="clearHistory">清空</el-button>
            </div>
            <div class="history-tags">
              <span
                v-for="h in searchHistory"
                :key="h"
                class="history-tag"
                @click="quickSearch(h)"
              >
                {{ h }}
              </span>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>

    <!-- 通知面板 - 通过 teleport 渲染到 body -->
    <Teleport to="body">
      <transition name="notice-panel">
        <div
          v-show="noticeOpen"
          class="notice-panel"
          :style="noticePanelStyle"
          @click.stop
        >
          <div class="notice-header">
            <span class="notice-title">消息通知</span>
            <el-button v-if="unreadCount > 0" text size="small" @click="markAllRead">
              全部已读
            </el-button>
          </div>

          <div class="notice-tabs">
            <div
              v-for="tab in noticeTabs"
              :key="tab.key"
              :class="['notice-tab', { active: noticeTab === tab.key }]"
              @click="noticeTab = tab.key"
            >
              {{ tab.label }}
              <span v-if="tab.count > 0" class="tab-count">{{ tab.count }}</span>
            </div>
          </div>

          <div class="notice-list">
            <div
              v-for="n in filteredNotices"
              :key="n.id"
              :class="['notice-item', { unread: !n.read }]"
              @click="handleNotice(n)"
            >
              <div :class="['notice-icon', n.type]">{{ n.icon }}</div>
              <div class="notice-content">
                <div class="notice-item-title">
                  <span>{{ n.title }}</span>
                  <span v-if="!n.read" class="unread-dot"></span>
                </div>
                <div class="notice-desc">{{ n.desc }}</div>
                <div class="notice-time">{{ n.time }}</div>
              </div>
            </div>

            <div v-if="filteredNotices.length === 0" class="notice-empty">
              <span>📭</span>
              <p>暂无消息</p>
            </div>
          </div>

          <div class="notice-footer">
            <el-button text size="small" @click="viewAllNotices">查看全部</el-button>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Search, Bell } from '@element-plus/icons-vue'
import { useUserStore } from '@/store/user'
import { getKnowledgeList } from '@/api/knowledge'
import dayjs from 'dayjs'

const router = useRouter()
const userStore = useUserStore()

const searchFocus = ref(false)
const noticeOpen = ref(false)
const noticeTab = ref('all')
const keyword = ref('')
const searchWrapRef = ref(null)
const noticeWrapRef = ref(null)

const searchPanelStyle = ref({ top: '0px', left: '0px', width: '320px' })
const noticePanelStyle = ref({ top: '0px', right: '0px', width: '380px' })

const searchHistory = ref(['跑步', '减脂', '瑜伽入门'])
const STORAGE_KEY = 'global_search_history'

const allArticles = ref([])

const hotTags = ['跑步', '减脂', '瑜伽', 'HIIT', '深蹲', '膝盖保护', '蛋白质', '拉伸']

const searchResults = computed(() => {
  if (!keyword.value.trim()) return []
  const k = keyword.value.trim().toLowerCase()
  const results = []

  allArticles.value.forEach(a => {
    if (
      a.title.toLowerCase().includes(k) ||
      a.summary.toLowerCase().includes(k) ||
      (a.tags && a.tags.some(t => t.toLowerCase().includes(k)))
    ) {
      results.push({
        id: a.id,
        type: 'knowledge',
        typeLabel: '知识',
        icon: a.icon || '📚',
        title: a.title,
        author: a.author
      })
    }
  })

  if ('运动'.includes(k) || '健身'.includes(k)) {
    results.push({
      id: 1,
      type: 'checkin',
      typeLabel: '打卡',
      icon: '🏃',
      title: '今日运动打卡',
      author: '系统'
    })
  }
  if ('挑战'.includes(k)) {
    results.push({
      id: 1,
      type: 'challenge',
      typeLabel: '挑战',
      icon: '🏅',
      title: '21天跑步挑战',
      author: '体育部'
    })
  }

  return results
})

const notices = ref([
  {
    id: 1,
    type: 'new',
    icon: '🆕',
    title: '《HIIT 训练:燃脂效率最高的运动方式》已上架',
    desc: '本期推荐:20 分钟 HIIT,效果超过 1 小时慢跑',
    time: '10 分钟前',
    read: false,
    articleId: 7
  },
  {
    id: 2,
    type: 'hot',
    icon: '🔥',
    title: '本周热门:科学跑步指南',
    desc: '已有 1256 次阅读,89 人点赞,值得一读',
    time: '2 小时前',
    read: false,
    articleId: 1
  },
  {
    id: 3,
    type: 'author',
    icon: '👨‍🏫',
    title: '你关注的「李教练」发布了新文章',
    desc: '《深蹲标准动作:练就完美下肢力量》',
    time: '昨天',
    read: false,
    articleId: 8
  },
  {
    id: 4,
    type: 'system',
    icon: '📢',
    title: '系统通知',
    desc: '欢迎使用运动健康管理系统,新功能持续上线中',
    time: '3 天前',
    read: true
  }
])

const noticeTabs = computed(() => [
  { key: 'all', label: '全部', count: notices.value.length },
  { key: 'new', label: '知识', count: notices.value.filter(n => n.type === 'new').length },
  { key: 'hot', label: '热门', count: notices.value.filter(n => n.type === 'hot').length },
  { key: 'system', label: '系统', count: notices.value.filter(n => n.type === 'system').length }
])

const filteredNotices = computed(() => {
  if (noticeTab.value === 'all') return notices.value
  return notices.value.filter(n => n.type === noticeTab.value)
})

const unreadCount = computed(() => notices.value.filter(n => !n.read).length)

const userName = computed(() => userStore.userInfo.realName || '同学')

const currentDate = computed(() => {
  const now = dayjs()
  const weekNames = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return `${now.year()}年${now.month() + 1}月${now.date()}日 ${weekNames[now.day()]}`
})

const getTypeTag = (type) => {
  const types = { knowledge: 'primary', checkin: 'success', challenge: 'warning' }
  return types[type] || 'info'
}

const highlightKeyword = (text) => {
  if (!keyword.value.trim()) return text
  const k = keyword.value.trim()
  const re = new RegExp(`(${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  return text.replace(re, '<mark>$1</mark>')
}

const updatePanelPosition = () => {
  if (searchWrapRef.value) {
    const rect = searchWrapRef.value.getBoundingClientRect()
    searchPanelStyle.value = {
      top: `${rect.bottom + 8}px`,
      left: `${rect.left}px`,
      width: `${rect.width}px`
    }
  }
  if (noticeWrapRef.value) {
    const rect = noticeWrapRef.value.getBoundingClientRect()
    noticePanelStyle.value = {
      top: `${rect.bottom + 8}px`,
      right: `${window.innerWidth - rect.right}px`,
      width: '380px'
    }
  }
}

const handleResult = (item) => {
  searchFocus.value = false
  saveSearchHistory(keyword.value)
  if (item.type === 'knowledge') {
    router.push({ name: 'KnowledgeDetail', params: { id: item.id } })
  } else if (item.type === 'checkin') {
    router.push('/checkin')
  } else if (item.type === 'challenge') {
    router.push('/challenge')
  }
}

const goSearch = () => {
  searchFocus.value = false
  if (keyword.value.trim()) {
    saveSearchHistory(keyword.value)
    router.push({ name: 'HealthKnowledge', query: { q: keyword.value } })
  }
}

const quickSearch = (word) => {
  keyword.value = word
  searchFocus.value = true
  saveSearchHistory(word)
}

const saveSearchHistory = (word) => {
  const w = word.trim()
  if (!w) return
  searchHistory.value = [w, ...searchHistory.value.filter(h => h !== w)].slice(0, 8)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(searchHistory.value))
}

const clearHistory = () => {
  searchHistory.value = []
  localStorage.removeItem(STORAGE_KEY)
  ElMessage.success('搜索历史已清空')
}

const toggleNotice = async () => {
  noticeOpen.value = !noticeOpen.value
  if (noticeOpen.value) {
    searchFocus.value = false
    await nextTick()
    updatePanelPosition()
  }
}

const markAllRead = () => {
  notices.value.forEach(n => { n.read = true })
  ElMessage.success('已将全部消息标记为已读')
}

const handleNotice = (n) => {
  n.read = true
  noticeOpen.value = false
  if (n.articleId) {
    router.push({ name: 'KnowledgeDetail', params: { id: n.articleId } })
  } else {
    ElMessage.info(n.title)
  }
}

const viewAllNotices = () => {
  noticeOpen.value = false
  router.push('/health-knowledge/my-records')
}

let searchTimer = null
const handleSearch = () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {}, 300)
}

const onDocumentClick = (e) => {
  const target = e.target
  if (searchFocus.value) {
    const inSearchWrap = searchWrapRef.value && searchWrapRef.value.contains(target)
    const inSearchPanel = target.closest('.search-panel')
    if (!inSearchWrap && !inSearchPanel) {
      searchFocus.value = false
    }
  }
  if (noticeOpen.value) {
    const inNoticeWrap = noticeWrapRef.value && noticeWrapRef.value.contains(target)
    const inNoticePanel = target.closest('.notice-panel')
    if (!inNoticeWrap && !inNoticePanel) {
      noticeOpen.value = false
    }
  }
}

watch(keyword, (val) => {
  if (val.trim()) {
    searchFocus.value = true
    noticeOpen.value = false
    nextTick(() => updatePanelPosition())
  }
})

watch([searchFocus, noticeOpen], async ([sf, no]) => {
  if (sf || no) {
    await nextTick()
    updatePanelPosition()
  }
})

const onResize = () => {
  if (searchFocus.value || noticeOpen.value) {
    updatePanelPosition()
  }
}

const fetchArticles = async () => {
  try {
    const res = await getKnowledgeList({ page: 1, pageSize: 50 })
    allArticles.value = res.data?.list || []
  } catch (e) {
    allArticles.value = []
  }
}

onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      searchHistory.value = JSON.parse(saved)
    } catch (e) {
      /* ignore */
    }
  }
  fetchArticles()
  document.addEventListener('mousedown', onDocumentClick)
  window.addEventListener('resize', onResize)
  window.addEventListener('scroll', onResize, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocumentClick)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('scroll', onResize, true)
})
</script>

<style lang="scss" scoped>
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  animation: slideUp 0.6s ease both;
  gap: 16px;
  position: relative;
  z-index: 200;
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
  position: relative;
}

.search-wrap {
  position: relative;
  width: 320px;
}

.search-input {
  :deep(.el-input__wrapper) {
    border-radius: 14px;
    background: var(--surface);
    box-shadow: var(--shadow-soft);
    padding: 4px 12px;
    height: 42px;
  }
  :deep(.el-input__wrapper:hover),
  :deep(.el-input__wrapper.is-focus) {
    box-shadow: 0 0 0 1px var(--pink-light), var(--shadow-soft);
  }
}

.search-go {
  color: var(--pink);
  font-weight: 600;
  font-size: 13px;
}

.notice-wrap {
  position: relative;
}

.notice-btn {
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: var(--surface);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  cursor: pointer;
  box-shadow: var(--shadow-soft);
  transition: all 0.25s ease;

  &:hover,
  &.active {
    background: var(--pink-pale);
    color: var(--pink);
    transform: translateY(-2px);
    box-shadow: var(--shadow-float);
  }
}

.notice-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 10px;
  background: linear-gradient(135deg, #ff6b35, #ff4757);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--bg);
  box-shadow: 0 2px 6px rgba(255, 71, 87, 0.4);
  animation: badgePulse 2s ease-in-out infinite;
}

@keyframes badgePulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

@media (max-width: 768px) {
  .top-greeting h1 { font-size: 20px; }
  .search-wrap { width: 200px; }
}
</style>

<!-- 非 scoped 样式,因为 teleport 后的元素在 body 下 -->
<style>
.search-panel {
  position: fixed;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 16px 48px rgba(58, 45, 63, 0.2);
  border: 1px solid rgba(255, 107, 157, 0.1);
  padding: 16px;
  z-index: 9999;
  max-height: 480px;
  overflow-y: auto;
}

.search-panel-enter-active,
.search-panel-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.search-panel-enter-from,
.search-panel-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.search-panel .panel-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  color: #b8a9bf;
  margin-bottom: 10px;
}

.search-panel .result-count {
  color: #ff6b9d;
  font-size: 11px;
}

.search-panel .search-results {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.search-panel .result-item {
  display: flex;
  gap: 12px;
  padding: 10px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.search-panel .result-item:hover {
  background: #fff0f5;
}

.search-panel .result-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #fff;
  flex-shrink: 0;
  background: linear-gradient(135deg, #ff6b9d, #e84393);
}

.search-panel .result-icon.knowledge { background: linear-gradient(135deg, #ff6b9d, #e84393); }
.search-panel .result-icon.checkin { background: linear-gradient(135deg, #7edec1, #2ecc71); }
.search-panel .result-icon.challenge { background: linear-gradient(135deg, #ffd93d, #f39c12); }

.search-panel .result-info {
  flex: 1;
  min-width: 0;
}

.search-panel .result-title {
  font-size: 13px;
  font-weight: 600;
  color: #3a2d3f;
  margin-bottom: 4px;
  line-height: 1.4;
}

.search-panel .result-title mark {
  background: #fff9e6;
  color: #e84393;
  padding: 0 2px;
  border-radius: 3px;
}

.search-panel .result-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: #b8a9bf;
}

.search-panel .hot-search {
  margin-bottom: 16px;
}

.search-panel .hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.search-panel .hot-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: #fef5f8;
  border-radius: 12px;
  font-size: 12px;
  color: #7a6b82;
  cursor: pointer;
  transition: all 0.2s ease;
}

.search-panel .hot-tag:hover {
  background: #fff0f5;
  color: #ff6b9d;
  transform: translateY(-2px);
}

.search-panel .hot-rank {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #b8a9bf;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
}

.search-panel .rank-1 .hot-rank { background: #ff6b35; }
.search-panel .rank-2 .hot-rank { background: #ff9f43; }
.search-panel .rank-3 .hot-rank { background: #feca57; }

.search-panel .search-history {
  padding-top: 12px;
  border-top: 1px solid #fef5f8;
}

.search-panel .history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.search-panel .history-tag {
  padding: 5px 12px;
  background: #fef5f8;
  border-radius: 12px;
  font-size: 12px;
  color: #b8a9bf;
  cursor: pointer;
  transition: all 0.2s ease;
}

.search-panel .history-tag:hover {
  background: #fff0f5;
  color: #ff6b9d;
}

.notice-panel {
  position: fixed;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 16px 48px rgba(58, 45, 63, 0.2);
  border: 1px solid rgba(255, 107, 157, 0.1);
  z-index: 9999;
  overflow: hidden;
  max-height: 540px;
  display: flex;
  flex-direction: column;
}

.notice-panel-enter-active,
.notice-panel-leave-active {
  transition: opacity 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.notice-panel-enter-from,
.notice-panel-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.95);
}

.notice-panel .notice-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 18px;
  border-bottom: 1px solid #fef5f8;
  flex-shrink: 0;
}

.notice-panel .notice-title {
  font-size: 15px;
  font-weight: 700;
  color: #3a2d3f;
}

.notice-panel .notice-tabs {
  display: flex;
  padding: 0 18px;
  gap: 4px;
  border-bottom: 1px solid #fef5f8;
  flex-shrink: 0;
}

.notice-panel .notice-tab {
  position: relative;
  padding: 10px 12px;
  font-size: 13px;
  color: #7a6b82;
  cursor: pointer;
  transition: color 0.2s;
  font-weight: 500;
}

.notice-panel .notice-tab.active {
  color: #ff6b9d;
}

.notice-panel .notice-tab.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 12px;
  right: 12px;
  height: 2px;
  background: linear-gradient(90deg, #ff6b9d, #e84393);
  border-radius: 2px;
}

.notice-panel .tab-count {
  display: inline-block;
  margin-left: 4px;
  padding: 0 6px;
  background: #fff0f5;
  color: #ff6b9d;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 700;
}

.notice-panel .notice-tab.active .tab-count {
  background: linear-gradient(135deg, #ff6b9d, #e84393);
  color: #fff;
}

.notice-panel .notice-list {
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}

.notice-panel .notice-item {
  display: flex;
  gap: 12px;
  padding: 14px 18px;
  cursor: pointer;
  transition: background 0.2s;
  border-bottom: 1px solid #fef5f8;
}

.notice-panel .notice-item:hover {
  background: #fff0f5;
}

.notice-panel .notice-item.unread {
  background: linear-gradient(90deg, rgba(255, 107, 157, 0.05), transparent);
}

.notice-panel .notice-item:last-child {
  border-bottom: none;
}

.notice-panel .notice-icon {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
  background: #fff0f5;
}

.notice-panel .notice-icon.new { background: linear-gradient(135deg, #74b9ff, #0984e3); }
.notice-panel .notice-icon.hot { background: linear-gradient(135deg, #ff7675, #d63031); }
.notice-panel .notice-icon.author { background: linear-gradient(135deg, #a29bfe, #6c5ce7); }
.notice-panel .notice-icon.system { background: linear-gradient(135deg, #fdcb6e, #f39c12); }

.notice-panel .notice-content {
  flex: 1;
  min-width: 0;
}

.notice-panel .notice-item-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #3a2d3f;
  margin-bottom: 4px;
  line-height: 1.4;
}

.notice-panel .unread-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff6b9d;
  flex-shrink: 0;
  box-shadow: 0 0 6px #ff6b9d;
}

.notice-panel .notice-desc {
  font-size: 12px;
  color: #7a6b82;
  line-height: 1.5;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.notice-panel .notice-time {
  font-size: 11px;
  color: #b8a9bf;
}

.notice-panel .notice-empty {
  text-align: center;
  padding: 40px 20px;
  color: #b8a9bf;
}

.notice-panel .notice-empty span {
  font-size: 32px;
  display: block;
  margin-bottom: 6px;
}

.notice-panel .notice-empty p {
  font-size: 13px;
}

.notice-panel .notice-footer {
  padding: 10px 18px;
  border-top: 1px solid #fef5f8;
  text-align: center;
  flex-shrink: 0;
}
</style>

<template>
  <div class="my-records-page">
    <div class="back-bar">
      <el-button text @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
        <span>返回知识广场</span>
      </el-button>
      <div class="breadcrumb">
        <span @click="$router.push('/health-knowledge')">健康知识</span>
        <el-icon><ArrowRight /></el-icon>
        <span>我的记录</span>
      </div>
    </div>

    <div class="page-header">
      <h1>📚 我的知识记录</h1>
      <p>管理你点赞、收藏和浏览过的文章</p>
    </div>

    <!-- 概览卡片 -->
    <div class="overview-cards">
      <div
        v-for="(card, i) in overviewCards"
        :key="card.key"
        :class="['overview-card', { active: activeTab === card.key }]"
        :style="{ '--card-gradient': card.gradient }"
        @click="activeTab = card.key"
      >
        <div class="card-icon">{{ card.icon }}</div>
        <div class="card-info">
          <div class="card-num">{{ card.count }}</div>
          <div class="card-label">{{ card.label }}</div>
        </div>
        <div class="card-arrow">
          <el-icon><ArrowRight /></el-icon>
        </div>
      </div>
    </div>

    <!-- Tab 切换 -->
    <div class="records-card">
      <div class="tabs-bar">
        <div
          v-for="tab in tabs"
          :key="tab.key"
          :class="['tab-btn', { active: activeTab === tab.key }]"
          @click="activeTab = tab.key"
        >
          <span class="tab-icon">{{ tab.icon }}</span>
          <span class="tab-name">{{ tab.name }}</span>
          <span class="tab-count">{{ tab.count }}</span>
        </div>
      </div>

      <div v-loading="loading" class="tab-content">
        <div v-if="currentList.length === 0 && !loading" class="empty-state">
          <div class="empty-icon">{{ activeTabMeta.icon }}</div>
          <h3>{{ activeTabMeta.emptyTitle }}</h3>
          <p>{{ activeTabMeta.emptyDesc }}</p>
          <el-button class="empty-btn" type="primary" @click="goBrowse">
            {{ activeTabMeta.emptyBtn }}
          </el-button>
        </div>

        <div v-else class="records-list">
          <div
            v-for="(item, index) in currentList"
            :key="item.id"
            class="record-card"
            :style="{ animationDelay: index * 0.05 + 's' }"
            @click="goDetail(item.id)"
          >
            <div class="record-cover" :style="{ background: item.cover }">
              <span class="cover-icon">{{ item.icon }}</span>
            </div>
            <div class="record-body">
              <div class="record-top">
                <el-tag size="small" :type="getTagType(item.category)" effect="plain" round>
                  {{ item.categoryName }}
                </el-tag>
                <span class="record-time">
                  <el-icon><Clock /></el-icon>
                  {{ formatTime(item[activeTabMeta.timeKey]) }}
                </span>
              </div>
              <h3 class="record-title">{{ item.title }}</h3>
              <p class="record-summary">{{ item.summary }}</p>
              <div class="record-footer">
                <div class="footer-author">
                  <span class="author-avatar">{{ item.authorAvatar }}</span>
                  <span>{{ item.author }}</span>
                </div>
                <div class="footer-stats">
                  <span><el-icon><View /></el-icon> {{ item.views }}</span>
                  <span><el-icon><Pointer /></el-icon> {{ item.likes }}</span>
                </div>
              </div>
            </div>
            <div class="record-action" @click.stop>
              <el-button
                v-if="activeTab === 'likes'"
                size="small"
                type="danger"
                plain
                @click.stop="handleUnlike(item)"
              >
                取消点赞
              </el-button>
              <el-button
                v-else-if="activeTab === 'favorites'"
                size="small"
                type="warning"
                plain
                @click.stop="handleUnfavorite(item)"
              >
                取消收藏
              </el-button>
              <el-button v-else size="small" plain @click.stop="goDetail(item.id)">
                重新阅读
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  View,
  Pointer
} from '@element-plus/icons-vue'
import {
  getMyLikedArticles,
  getMyFavoritedArticles,
  getMyViewedArticles,
  likeKnowledge,
  favoriteKnowledge
} from '@/api/knowledge'

const router = useRouter()
const activeTab = ref('likes')
const loading = ref(false)

const likedList = ref([])
const favoritedList = ref([])
const viewedList = ref([])

const tabs = computed(() => [
  { key: 'likes', name: '我的点赞', icon: '❤️', count: likedList.value.length },
  { key: 'favorites', name: '我的收藏', icon: '⭐', count: favoritedList.value.length },
  { key: 'views', name: '浏览记录', icon: '👁️', count: viewedList.value.length }
])

const activeTabMeta = computed(() => {
  const map = {
    likes: {
      timeKey: 'likedAt',
      icon: '❤️',
      emptyTitle: '还没有点赞的文章',
      emptyDesc: '去发现喜欢的文章,点个赞支持一下',
      emptyBtn: '去发现文章'
    },
    favorites: {
      timeKey: 'favoritedAt',
      icon: '⭐',
      emptyTitle: '还没有收藏的文章',
      emptyDesc: '收藏精彩内容,方便随时回看',
      emptyBtn: '去浏览文章'
    },
    views: {
      timeKey: 'viewedAt',
      icon: '👁️',
      emptyTitle: '还没有浏览记录',
      emptyDesc: '开启你的健康知识探索之旅',
      emptyBtn: '开始阅读'
    }
  }
  return map[activeTab.value]
})

const overviewCards = computed(() => [
  {
    key: 'likes',
    icon: '❤️',
    label: '我的点赞',
    count: likedList.value.length,
    gradient: 'linear-gradient(135deg, #ff6b9d, #e84393)'
  },
  {
    key: 'favorites',
    icon: '⭐',
    label: '我的收藏',
    count: favoritedList.value.length,
    gradient: 'linear-gradient(135deg, #ffd93d, #f39c12)'
  },
  {
    key: 'views',
    icon: '👁️',
    label: '浏览记录',
    count: viewedList.value.length,
    gradient: 'linear-gradient(135deg, #89c4f4, #c9b1ff)'
  }
])

const currentList = computed(() => {
  return {
    likes: likedList.value,
    favorites: favoritedList.value,
    views: viewedList.value
  }[activeTab.value] || []
})

const getTagType = (category) => {
  const types = {
    exercise: 'primary',
    nutrition: 'success',
    recovery: 'warning',
    injury: 'info'
  }
  return types[category] || 'info'
}

const formatTime = (str) => {
  if (!str) return ''
  if (str.includes('刚刚') || str.includes('分钟')) return str
  return str.replace('T', ' ').slice(0, 16)
}

const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/health-knowledge')
  }
}

const goBrowse = () => {
  router.push('/health-knowledge')
}

const goDetail = (id) => {
  router.push({ name: 'KnowledgeDetail', params: { id } })
}

const handleUnlike = async (item) => {
  try {
    await ElMessageBox.confirm(`确定取消点赞「${item.title}」?`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await likeKnowledge(item.id)
    likedList.value = likedList.value.filter(a => a.id !== item.id)
    ElMessage.success('已取消点赞')
  } catch {
    /* cancelled */
  }
}

const handleUnfavorite = async (item) => {
  try {
    await ElMessageBox.confirm(`确定取消收藏「${item.title}」?`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await favoriteKnowledge(item.id)
    favoritedList.value = favoritedList.value.filter(a => a.id !== item.id)
    ElMessage.success('已取消收藏')
  } catch {
    /* cancelled */
  }
}

const fetchAll = async () => {
  loading.value = true
  try {
    const [likes, favs, views] = await Promise.all([
      getMyLikedArticles(),
      getMyFavoritedArticles(),
      getMyViewedArticles()
    ])
    likedList.value = likes.data || []
    favoritedList.value = favs.data || []
    viewedList.value = views.data || []
  } catch (e) {
    likedList.value = []
    favoritedList.value = []
    viewedList.value = []
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchAll()
})
</script>

<style lang="scss" scoped>
.my-records-page {
  animation: fadeIn 0.4s ease;
  max-width: 1100px;
  margin: 0 auto;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.back-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;

  .el-button {
    font-size: 14px;
    color: var(--text-secondary);
    &:hover { color: var(--pink); }
  }

  .breadcrumb {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--text-muted);

    span:first-child {
      cursor: pointer;
      &:hover { color: var(--pink); }
    }
  }
}

.page-header {
  margin-bottom: 28px;

  h1 {
    font-size: 28px;
    font-weight: 900;
    margin-bottom: 8px;
  }

  p {
    color: var(--text-muted);
    font-size: 14px;
  }
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 28px;
}

.overview-card {
  background: var(--card-gradient);
  border-radius: var(--radius-xl);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  color: #fff;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(58, 45, 63, 0.08);
  transition: all 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at top right, rgba(255, 255, 255, 0.25) 0%, transparent 60%);
  }

  &.active {
    transform: translateY(-4px);
    box-shadow: 0 16px 36px rgba(58, 45, 63, 0.18);

    .card-arrow {
      background: rgba(255, 255, 255, 0.35);
    }
  }

  &:not(.active):hover {
    transform: translateY(-2px);
  }
}

.card-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  flex-shrink: 0;
}

.card-info {
  flex: 1;
  min-width: 0;
  position: relative;
  z-index: 1;
}

.card-num {
  font-family: 'Quicksand', sans-serif;
  font-size: 30px;
  font-weight: 800;
  line-height: 1;
}

.card-label {
  font-size: 13px;
  opacity: 0.9;
  margin-top: 6px;
}

.card-arrow {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

.records-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 24px 28px;
  box-shadow: var(--shadow-card);
}

.tabs-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--bg);
  flex-wrap: wrap;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: var(--bg);
  border-radius: 14px;
  cursor: pointer;
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
  transition: all 0.25s ease;

  &:hover {
    background: var(--pink-pale);
    color: var(--pink);
  }

  &.active {
    background: linear-gradient(135deg, var(--pink), var(--rose-deep));
    color: #fff;
    box-shadow: 0 6px 16px rgba(255, 107, 157, 0.3);
  }
}

.tab-icon { font-size: 16px; }

.tab-count {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.25);
  font-weight: 600;

  .tab-btn:not(.active) & {
    background: var(--pink-pale);
    color: var(--pink);
  }
}

.tab-content {
  min-height: 300px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-muted);

  .empty-icon {
    font-size: 60px;
    margin-bottom: 16px;
    display: inline-block;
    animation: emptyFloat 3s ease-in-out infinite;
  }

  h3 {
    font-size: 18px;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    margin-bottom: 20px;
  }
}

@keyframes emptyFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.empty-btn {
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;
  padding: 0 28px;
  height: 40px;
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.record-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 16px;
  background: var(--bg);
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.3s ease;
  animation: recordIn 0.4s ease both;

  &:hover {
    background: var(--pink-pale);
    transform: translateX(6px);
    box-shadow: var(--shadow-soft);

    .record-cover {
      transform: scale(1.05) rotate(-2deg);
    }
  }
}

@keyframes recordIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.record-cover {
  width: 80px;
  height: 80px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  color: #fff;
  flex-shrink: 0;
  transition: transform 0.4s ease;
}

.record-body {
  flex: 1;
  min-width: 0;
}

.record-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
  gap: 8px;
}

.record-time {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-muted);

  .el-icon { font-size: 12px; }
}

.record-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.record-summary {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.record-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-muted);
}

.footer-author {
  display: flex;
  align-items: center;
  gap: 6px;
}

.author-avatar {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: var(--pink-pale);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
}

.footer-stats {
  display: flex;
  gap: 12px;

  span {
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }
}

.record-action {
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

@media (max-width: 768px) {
  .overview-cards { grid-template-columns: 1fr; }

  .record-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .record-cover {
    width: 100%;
    height: 100px;
  }

  .record-action { width: 100%; }
}
</style>

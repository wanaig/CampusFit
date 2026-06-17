<template>
  <div class="knowledge-page">
    <div class="page-header">
      <div class="header-text">
        <h1>💡 健康知识</h1>
        <p>学习科学运动知识，健康生活每一天</p>
      </div>
      <el-button class="my-records-btn" type="primary" round @click="goMyRecords">
        <el-icon><Collection /></el-icon>
        <span>我的记录</span>
      </el-button>
    </div>

    <!-- 分类标签 -->
    <div class="category-tabs">
      <div
        v-for="tab in categories"
        :key="tab.id"
        :class="['tab-item', { active: activeTab === tab.id }]"
        @click="switchCategory(tab.id)"
      >
        <span class="tab-icon">{{ tab.icon }}</span>
        <span class="tab-name">{{ tab.name }}</span>
      </div>
    </div>

    <!-- 知识卡片 -->
    <div v-loading="loading" class="knowledge-wrapper">
      <div v-if="filteredArticles.length === 0 && !loading" class="empty-state">
        <span>📭</span>
        <p>暂无相关文章，换个关键词试试吧</p>
      </div>
      <div v-else class="knowledge-grid">
        <div
          v-for="article in filteredArticles"
          :key="article.id"
          class="knowledge-card"
          @click="goDetail(article.id)"
        >
          <div class="card-image" :style="{ background: article.cover || article.gradient }">
            <span class="card-icon">{{ article.icon }}</span>
            <el-tag
              size="small"
              :type="getTagType(article.category)"
              effect="dark"
              round
              class="card-tag-float"
            >
              {{ article.categoryName }}
            </el-tag>
          </div>
          <div class="card-content">
            <h3>{{ article.title }}</h3>
            <p>{{ article.summary }}</p>
            <div class="card-author">
              <span class="author-avatar-mini">{{ article.authorAvatar }}</span>
              <span class="author-name">{{ article.author }}</span>
              <span class="dot">·</span>
              <span class="read-time">⏱ {{ article.readTime }}分钟</span>
            </div>
            <div class="card-meta">
              <span>👁️ {{ article.views }}次阅读</span>
              <span>❤️ {{ article.likes }}人点赞</span>
              <span class="read-more">阅读全文 →</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 每日贴士 -->
    <div class="daily-tip">
      <div class="tip-header">
        <h2>🌟 每日健康贴士</h2>
      </div>
      <div class="tip-content">
        <div class="tip-card" v-for="tip in dailyTips" :key="tip.id">
          <div class="tip-icon">{{ tip.icon }}</div>
          <div class="tip-info">
            <h4>{{ tip.title }}</h4>
            <p>{{ tip.content }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Collection } from '@element-plus/icons-vue'
import { getKnowledgeCategories, getKnowledgeList } from '@/api/knowledge'

const router = useRouter()
const route = useRoute()
const loading = ref(false)
const activeTab = ref('all')
const keyword = ref('')

const categories = ref([
  { id: 'all', icon: '📚', name: '全部' },
  { id: 'exercise', icon: '🏃', name: '运动健身' },
  { id: 'nutrition', icon: '🥗', name: '营养饮食' },
  { id: 'recovery', icon: '😴', name: '恢复休息' },
  { id: 'injury', icon: '🩹', name: '伤病预防' }
])
const articles = ref([])

const dailyTips = [
  { id: 1, icon: '💧', title: '多喝水', content: '每天至少喝8杯水，运动时更要及时补充水分。' },
  { id: 2, icon: '😴', title: '充足睡眠', content: '保证7-8小时的睡眠，让身体充分恢复。' },
  { id: 3, icon: '🧘', title: '运动前热身', content: '5-10分钟的热身可以有效预防运动损伤。' }
]

const filteredArticles = computed(() => {
  if (activeTab.value === 'all') return articles.value
  return articles.value.filter(a => a.category === activeTab.value)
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

const goDetail = (id) => {
  router.push({ name: 'KnowledgeDetail', params: { id } })
}

const goMyRecords = () => {
  router.push({ name: 'KnowledgeMyRecords' })
}

const switchCategory = (id) => {
  if (activeTab.value === id) return
  activeTab.value = id
}

const fetchCategories = async () => {
  try {
    const res = await getKnowledgeCategories()
    if (res.data && res.data.length) {
      categories.value = res.data
    }
  } catch (e) {
    /* use default */
  }
}

const fetchArticles = async () => {
  loading.value = true
  try {
    const res = await getKnowledgeList({
      page: 1,
      pageSize: 20,
      category: activeTab.value
    })
    articles.value = res.data?.list || []
  } catch (e) {
    articles.value = []
  } finally {
    loading.value = false
  }
}

watch(() => route.query.q, (val) => {
  if (val) {
    keyword.value = String(val)
  }
}, { immediate: true })

onMounted(() => {
  fetchCategories()
  fetchArticles()
})
</script>

<style lang="scss" scoped>
.knowledge-page {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
  gap: 16px;
  flex-wrap: wrap;
}

.header-text {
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

.my-records-btn {
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;
  height: 42px;
  padding: 0 20px;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(255, 107, 157, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(255, 107, 157, 0.4);
  }
}

.category-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: var(--surface);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-soft);

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-float);
  }

  &.active {
    background: linear-gradient(135deg, var(--pink), var(--rose-deep));
    color: #fff;
    box-shadow: 0 8px 24px rgba(255, 107, 157, 0.35);
  }

  .tab-icon { font-size: 18px; }
  .tab-name { font-size: 14px; font-weight: 500; }
}

.knowledge-wrapper {
  min-height: 240px;
  margin-bottom: 40px;
}

.empty-state {
  text-align: center;
  padding: 60px 0;
  color: var(--text-muted);

  span {
    font-size: 48px;
    display: block;
    margin-bottom: 12px;
  }

  p { font-size: 14px; }
}

.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.knowledge-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  transition: all 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-6px);
    box-shadow: var(--shadow-float);

    .card-image .card-icon {
      transform: scale(1.15) rotate(-6deg);
    }

    .read-more {
      color: var(--pink);
      transform: translateX(4px);
    }
  }
}

.card-image {
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at top right, rgba(255, 255, 255, 0.3) 0%, transparent 60%);
  }
}

.card-icon {
  font-size: 56px;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15));
  transition: transform 0.4s ease;
  position: relative;
  z-index: 1;
}

.card-tag-float {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  backdrop-filter: blur(8px);
}

.card-content {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;

  h3 {
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 8px;
    line-height: 1.4;
    color: var(--text-primary);
  }

  p {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.6;
    margin-bottom: 14px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    flex: 1;
  }
}

.card-author {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px dashed var(--pink-light);
}

.author-avatar-mini {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: var(--pink-pale);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.author-name {
  font-weight: 500;
  color: var(--text-secondary);
}

.dot { opacity: 0.5; }

.card-meta {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 12px;
  color: var(--text-muted);
}

.read-more {
  margin-left: auto;
  font-weight: 600;
  color: var(--text-secondary);
  transition: all 0.25s ease;
}

.daily-tip {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);
}

.tip-header {
  margin-bottom: 24px;

  h2 {
    font-size: 20px;
    font-weight: 700;
  }
}

.tip-content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.tip-card {
  display: flex;
  gap: 16px;
  padding: 20px;
  background: var(--bg);
  border-radius: var(--radius);
  transition: transform 0.3s ease;

  &:hover { transform: translateY(-4px); }
}

.tip-icon {
  font-size: 32px;
}

.tip-info h4 {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
}

.tip-info p {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
}

@media (max-width: 900px) {
  .my-records-btn span { display: none; }
}

@media (max-width: 768px) {
  .tip-content { grid-template-columns: 1fr; }
}
</style>

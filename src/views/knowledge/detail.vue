<template>
  <div class="knowledge-detail-page">
    <div v-if="loading" class="loading-state">
      <el-icon class="is-loading"><Loading /></el-icon>
      <span>加载中...</span>
    </div>

    <template v-else-if="article">
      <!-- 返回栏 -->
      <div class="back-bar">
        <el-button text @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
          <span>返回知识列表</span>
        </el-button>
        <div class="breadcrumb">
          <span @click="$router.push('/health-knowledge')">健康知识</span>
          <el-icon><ArrowRight /></el-icon>
          <span>{{ article.categoryName }}</span>
        </div>
      </div>

      <!-- 封面区 -->
      <div class="article-hero" :style="{ background: article.cover }">
        <div class="hero-overlay">
          <div class="hero-content">
            <el-tag size="large" :type="getTagType(article.category)" effect="dark" round>
              {{ article.categoryName }}
            </el-tag>
            <h1>{{ article.title }}</h1>
            <p class="hero-summary">{{ article.summary }}</p>
            <div class="hero-meta">
              <div class="meta-item">
                <div class="meta-avatar">{{ article.authorAvatar }}</div>
                <div>
                  <div class="meta-name">{{ article.author }}</div>
                  <div class="meta-bio">{{ article.authorBio }}</div>
                </div>
              </div>
              <div class="meta-divider"></div>
              <div class="meta-info">
                <div class="info-block">
                  <el-icon><Calendar /></el-icon>
                  <span>{{ formatDate(article.publishTime) }}</span>
                </div>
                <div class="info-block">
                  <el-icon><Clock /></el-icon>
                  <span>{{ article.readTime }} 分钟阅读</span>
                </div>
                <div class="info-block">
                  <el-icon><View /></el-icon>
                  <span>{{ article.views }} 次阅读</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="article-layout">
        <!-- 主体内容 -->
        <main class="article-main">
          <article class="article-body">
            <div class="article-content" v-html="article.content"></div>

            <div class="article-tags">
              <el-tag
                v-for="tag in article.tags"
                :key="tag"
                type="info"
                effect="plain"
                round
              >
                # {{ tag }}
              </el-tag>
            </div>

            <!-- 互动栏 -->
            <div class="action-bar">
              <div
                :class="['action-item', { active: article.isLiked }]"
                @click="handleLike"
              >
                <el-icon size="20">
                  <component :is="article.isLiked ? 'Pointer' : 'Pointer'" />
                </el-icon>
                <span>{{ article.isLiked ? '已点赞' : '点赞' }}</span>
                <span class="action-count">{{ article.likes }}</span>
              </div>
              <div
                :class="['action-item', { active: article.isFavorited }]"
                @click="handleFavorite"
              >
                <el-icon size="20">
                  <component :is="article.isFavorited ? 'StarFilled' : 'Star'" />
                </el-icon>
                <span>{{ article.isFavorited ? '已收藏' : '收藏' }}</span>
                <span class="action-count">{{ article.favorites }}</span>
              </div>
              <div class="action-item" @click="handleShare">
                <el-icon size="20"><Share /></el-icon>
                <span>分享</span>
              </div>
              <div class="action-item" @click="scrollToComment">
                <el-icon size="20"><ChatDotRound /></el-icon>
                <span>评论</span>
                <span class="action-count">{{ comments.length }}</span>
              </div>
            </div>

            <!-- 作者信息卡 -->
            <div class="author-card">
              <div class="author-avatar">{{ article.authorAvatar }}</div>
              <div class="author-info">
                <div class="author-name">{{ article.author }}</div>
                <div class="author-bio">{{ article.authorBio }}</div>
                <div class="author-stats">
                  <span>原创 {{ Math.floor(article.views / 100) }} 篇</span>
                  <span>· 粉丝 {{ Math.floor(article.likes * 12) }} 人</span>
                </div>
              </div>
              <el-button class="follow-btn" type="primary" round>
                <el-icon><Plus /></el-icon>
                关注
              </el-button>
            </div>

            <!-- 评论区 -->
            <div id="comment-section" class="comment-section">
              <div class="section-title">
                <h3>💬 评论区</h3>
                <span class="comment-count">{{ comments.length }} 条评论</span>
              </div>

              <div class="comment-form">
                <div class="form-avatar">🌸</div>
                <el-input
                  v-model="newComment"
                  type="textarea"
                  :rows="3"
                  placeholder="说点什么吧... 友善的评论会被优先展示"
                />
                <el-button
                  class="submit-btn"
                  type="primary"
                  :disabled="!newComment.trim()"
                  @click="submitComment"
                >
                  发布评论
                </el-button>
              </div>

              <div v-if="comments.length === 0" class="empty-comments">
                <span>🌱</span>
                <p>还没有评论,来抢沙发吧~</p>
              </div>

              <div v-else class="comment-list">
                <div v-for="c in comments" :key="c.id" class="comment-item">
                  <div class="comment-avatar" :style="{ background: c.avatarBg }">
                    {{ c.avatar }}
                  </div>
                  <div class="comment-body">
                    <div class="comment-user">{{ c.username }}</div>
                    <div class="comment-text">{{ c.content }}</div>
                    <div class="comment-footer">
                      <span class="comment-time">{{ c.time }}</span>
                      <span class="comment-action">
                        <el-icon><Pointer /></el-icon>
                        {{ c.likes }}
                      </span>
                      <span class="comment-action">回复</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </main>

        <!-- 侧边栏 -->
        <aside class="article-aside">
          <div class="aside-card toc-card">
            <div class="aside-title">📑 文章目录</div>
            <ul class="toc-list">
              <li
                v-for="s in article.sections"
                :key="s.id"
                @click="scrollToSection(s.id)"
              >
                {{ s.title }}
              </li>
            </ul>
          </div>

          <div class="aside-card">
            <div class="aside-title">🌟 相关推荐</div>
            <div class="related-list">
              <div
                v-for="r in relatedList"
                :key="r.id"
                class="related-item"
                @click="goDetail(r.id)"
              >
                <div class="related-cover" :style="{ background: r.cover }">
                  <span>{{ r.icon }}</span>
                </div>
                <div class="related-info">
                  <div class="related-title">{{ r.title }}</div>
                  <div class="related-meta">
                    <span>👁️ {{ r.views }}</span>
                    <span>❤️ {{ r.likes }}</span>
                  </div>
                </div>
              </div>
              <div v-if="relatedList.length === 0" class="related-empty">
                暂无相关推荐
              </div>
            </div>
          </div>

          <div class="aside-card share-card">
            <div class="aside-title">🔗 分享文章</div>
            <div class="share-row">
              <div class="share-btn" @click="copyLink">
                <el-icon size="22"><Link /></el-icon>
                <span>复制链接</span>
              </div>
              <div class="share-btn">
                <el-icon size="22"><ChatDotRound /></el-icon>
                <span>微信好友</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </template>

    <el-empty v-else description="文章不存在" />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  View,
  Pointer,
  Star,
  StarFilled,
  Share,
  ChatDotRound,
  Plus,
  Link,
  Loading
} from '@element-plus/icons-vue'
import {
  getKnowledgeDetail,
  likeKnowledge,
  favoriteKnowledge,
  viewKnowledge,
  getRelatedKnowledge,
  getKnowledgeComments,
  postKnowledgeComment
} from '@/api/knowledge'

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const article = ref(null)
const relatedList = ref([])
const comments = ref([])
const newComment = ref('')

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return dateStr.split(' ')[0]
}

const getTagType = (category) => {
  const types = {
    exercise: 'primary',
    nutrition: 'success',
    recovery: 'warning',
    injury: 'info'
  }
  return types[category] || 'info'
}

const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/health-knowledge')
  }
}

const goDetail = (id) => {
  router.push({ name: 'KnowledgeDetail', params: { id } })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 100
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

const scrollToComment = () => {
  const el = document.getElementById('comment-section')
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 100
    window.scrollTo({ top, behavior: 'smooth' })
    nextTick(() => {
      const input = document.querySelector('.comment-form .el-textarea__inner')
      if (input) input.focus()
    })
  }
}

const handleLike = async () => {
  try {
    const res = await likeKnowledge(article.value.id)
    article.value.isLiked = res.data.liked
    article.value.likes = res.data.likes
    ElMessage.success(res.data.liked ? '已点赞' : '已取消点赞')
  } catch (e) {
    /* handled by interceptor */
  }
}

const handleFavorite = async () => {
  try {
    const res = await favoriteKnowledge(article.value.id)
    article.value.isFavorited = res.data.favorited
    article.value.favorites = res.data.favorites
    ElMessage.success(res.data.favorited ? '已收藏' : '已取消收藏')
  } catch (e) {
    /* handled by interceptor */
  }
}

const handleShare = () => {
  copyLink()
}

const copyLink = () => {
  const url = window.location.href
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(
      () => ElMessage.success('链接已复制到剪贴板'),
      () => fallbackCopy(url)
    )
  } else {
    fallbackCopy(url)
  }
}

const fallbackCopy = (text) => {
  const textarea = document.createElement('textarea')
  textarea.value = text
  document.body.appendChild(textarea)
  textarea.select()
  try {
    document.execCommand('copy')
    ElMessage.success('链接已复制到剪贴板')
  } catch (e) {
    ElMessage.error('复制失败,请手动复制')
  }
  document.body.removeChild(textarea)
}

const submitComment = async () => {
  const content = newComment.value.trim()
  if (!content) return
  try {
    const res = await postKnowledgeComment(article.value.id, { content })
    comments.value.unshift(res.data)
    newComment.value = ''
    ElMessage.success('评论已发布')
  } catch (e) {
    /* handled by interceptor */
  }
}

const fetchAll = async () => {
  loading.value = true
  const id = route.params.id
  try {
    const [detail, related, list] = await Promise.all([
      getKnowledgeDetail(id),
      getRelatedKnowledge(id),
      getKnowledgeComments(id)
    ])
    article.value = detail.data
    relatedList.value = related.data || []
    comments.value = list.data?.list || []

    // 浏览 +1 (不阻塞渲染)
    viewKnowledge(id).then((res) => {
      if (article.value) article.value.views = res.data.views
    }).catch(() => {})
  } catch (e) {
    article.value = null
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchAll()
  window.scrollTo({ top: 0 })
})
</script>

<style lang="scss" scoped>
.knowledge-detail-page {
  animation: fadeIn 0.4s ease;
  max-width: 1200px;
  margin: 0 auto;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 120px 0;
  color: var(--text-muted);
  font-size: 14px;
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

.article-hero {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  margin-bottom: 32px;
  min-height: 320px;
  display: flex;
  align-items: flex-end;
}

.hero-overlay {
  position: relative;
  width: 100%;
  padding: 48px 40px;
  background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.4) 100%);
  color: #fff;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at top right, rgba(255, 255, 255, 0.2) 0%, transparent 60%);
    pointer-events: none;
  }
}

.hero-content {
  position: relative;
  max-width: 800px;

  .el-tag {
    margin-bottom: 16px;
    font-weight: 600;
  }

  h1 {
    font-size: 32px;
    font-weight: 900;
    line-height: 1.3;
    margin-bottom: 12px;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  }

  .hero-summary {
    font-size: 15px;
    line-height: 1.7;
    opacity: 0.95;
    margin-bottom: 24px;
  }
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.meta-avatar {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}

.meta-name {
  font-size: 14px;
  font-weight: 700;
}

.meta-bio {
  font-size: 12px;
  opacity: 0.85;
  margin-top: 2px;
}

.meta-divider {
  width: 1px;
  height: 36px;
  background: rgba(255, 255, 255, 0.3);
}

.meta-info {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.info-block {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  opacity: 0.9;
}

.article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 32px;
  align-items: start;
}

.article-main {
  min-width: 0;
}

.article-body {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 40px 48px;
  box-shadow: var(--shadow-card);
}

.article-content {
  font-size: 15px;
  line-height: 1.9;
  color: var(--text-primary);

  :deep(p) {
    margin-bottom: 16px;
  }

  :deep(h2),
  :deep(h3) {
    margin: 32px 0 16px;
    font-weight: 700;
    color: var(--text-primary);
    scroll-margin-top: 100px;
  }

  :deep(h3) {
    font-size: 19px;
    padding-left: 14px;
    border-left: 4px solid var(--pink);
  }

  :deep(blockquote) {
    margin: 24px 0;
    padding: 16px 20px;
    background: linear-gradient(135deg, var(--pink-pale), var(--lavender-light));
    border-left: 4px solid var(--pink);
    border-radius: 12px;
    color: var(--text-primary);
    font-size: 14px;
    font-style: normal;
  }

  :deep(ul),
  :deep(ol) {
    margin: 16px 0;
    padding-left: 24px;
  }

  :deep(li) {
    margin-bottom: 8px;
  }

  :deep(strong) {
    color: var(--rose-deep);
    font-weight: 700;
  }

  :deep(a) {
    color: var(--pink);
    text-decoration: none;
    border-bottom: 1px solid var(--pink-light);

    &:hover { color: var(--rose-deep); }
  }
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 32px 0 24px;
  padding-top: 24px;
  border-top: 1px dashed var(--pink-light);
}

.action-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  padding: 20px;
  background: var(--bg);
  border-radius: var(--radius);
  margin-bottom: 24px;
}

.action-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: var(--surface);
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 14px;
  color: var(--text-secondary);
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    color: var(--pink);
    box-shadow: var(--shadow-soft);
  }

  &.active {
    background: linear-gradient(135deg, var(--pink), var(--rose-deep));
    color: #fff;
    box-shadow: var(--shadow-soft);
  }

  .action-count {
    font-weight: 600;
  }
}

.author-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: linear-gradient(135deg, var(--pink-pale), var(--lavender-light));
  border-radius: var(--radius);
  margin-bottom: 32px;
}

.author-avatar {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
  box-shadow: var(--shadow-soft);
}

.author-info {
  flex: 1;
  min-width: 0;
}

.author-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.author-bio {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 4px 0 6px;
}

.author-stats {
  display: flex;
  gap: 4px;
  font-size: 12px;
  color: var(--text-muted);
}

.follow-btn {
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;
  flex-shrink: 0;
}

.comment-section {
  margin-top: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;

  h3 {
    font-size: 18px;
    font-weight: 700;
  }

  .comment-count {
    font-size: 13px;
    color: var(--text-muted);
  }
}

.comment-form {
  display: grid;
  grid-template-columns: 40px 1fr auto;
  gap: 12px;
  align-items: start;
  margin-bottom: 24px;
}

.form-avatar {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--pink-light), var(--lavender-light));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.submit-btn {
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;
  height: 40px;
  align-self: end;
}

.empty-comments {
  text-align: center;
  padding: 40px 0;
  color: var(--text-muted);

  span {
    font-size: 40px;
    display: block;
    margin-bottom: 8px;
  }

  p { font-size: 13px; }
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.comment-item {
  display: flex;
  gap: 12px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--bg);

  &:last-child { border-bottom: none; }
}

.comment-avatar {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.comment-body {
  flex: 1;
  min-width: 0;
}

.comment-user {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.comment-text {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-primary);
  margin: 6px 0 8px;
}

.comment-footer {
  display: flex;
  gap: 20px;
  font-size: 12px;
  color: var(--text-muted);
}

.comment-action {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: color 0.2s;

  &:hover { color: var(--pink); }
}

.article-aside {
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: sticky;
  top: 24px;
}

.aside-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 20px;
  box-shadow: var(--shadow-card);
}

.aside-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.toc-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 320px;
  overflow-y: auto;

  li {
    padding: 8px 12px;
    font-size: 13px;
    color: var(--text-secondary);
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s;
    line-height: 1.5;

    &:hover {
      background: var(--pink-pale);
      color: var(--pink);
      transform: translateX(4px);
    }
  }
}

.related-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.related-item {
  display: flex;
  gap: 12px;
  cursor: pointer;
  padding: 8px;
  border-radius: 12px;
  transition: background 0.2s;

  &:hover {
    background: var(--bg);

    .related-title { color: var(--pink); }
  }
}

.related-cover {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #fff;
  flex-shrink: 0;
}

.related-info {
  flex: 1;
  min-width: 0;
}

.related-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--text-primary);
  margin-bottom: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s;
}

.related-meta {
  display: flex;
  gap: 10px;
  font-size: 11px;
  color: var(--text-muted);
}

.related-empty {
  text-align: center;
  font-size: 12px;
  color: var(--text-muted);
  padding: 20px 0;
}

.share-card {
  .share-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
}

.share-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 14px 8px;
  background: var(--bg);
  border-radius: 12px;
  cursor: pointer;
  font-size: 12px;
  color: var(--text-secondary);
  transition: all 0.2s;

  &:hover {
    background: var(--pink-pale);
    color: var(--pink);
    transform: translateY(-2px);
  }
}

@media (max-width: 960px) {
  .article-layout {
    grid-template-columns: 1fr;
  }

  .article-aside {
    position: static;
  }

  .article-body {
    padding: 24px 20px;
  }

  .hero-content h1 {
    font-size: 24px;
  }

  .hero-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .meta-divider { display: none; }
}
</style>

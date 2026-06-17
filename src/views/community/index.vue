<template>
  <div class="community-page">
    <div class="page-header">
      <h1>👥 运动社区</h1>
      <p>与志同道合的运动爱好者交流分享</p>
    </div>

    <!-- 发帖区域 -->
    <div class="post-form">
      <div class="post-input">
        <div class="user-avatar">🌸</div>
        <el-input
          v-model="newPost"
          type="textarea"
          :rows="2"
          placeholder="分享你的运动心得..."
          maxlength="500"
          show-word-limit
        />
      </div>
      <div class="post-actions">
        <div class="post-tags">
          <el-tag
            v-for="tag in postTags"
            :key="tag"
            :type="tag === selectedTag ? 'primary' : 'info'"
            @click="selectedTag = tag"
          >
            {{ tag }}
          </el-tag>
        </div>
        <el-button
          type="primary"
          class="post-btn"
          :disabled="!newPost.trim()"
          @click="handlePost"
        >
          发布
        </el-button>
      </div>
    </div>

    <!-- 帖子列表 -->
    <div class="posts-list">
      <div v-for="post in posts" :key="post.id" class="post-card">
        <div class="post-header">
          <div class="post-avatar" :style="{ background: post.avatarBg }">{{ post.avatar }}</div>
          <div class="post-user-info">
            <div class="post-username">{{ post.username }}</div>
            <div class="post-time">{{ post.time }}</div>
          </div>
          <el-tag size="small" :type="getTagType(post.tag)">{{ post.tag }}</el-tag>
        </div>
        <div class="post-content">
          <p>{{ post.content }}</p>
          <div v-if="post.images" class="post-images">
            <div v-for="(img, index) in post.images" :key="index" class="post-image">
              <span class="image-placeholder">📷</span>
            </div>
          </div>
        </div>
        <div class="post-footer">
          <div :class="['post-action', { active: post.liked }]" @click="toggleLike(post)">
            <span>{{ post.liked ? '❤️' : '🤍' }}</span>
            <span>{{ post.likes }}</span>
          </div>
          <div
            :class="['post-action', { active: post.showComments }]"
            @click="toggleComments(post)"
          >
            <span>💬</span>
            <span>{{ post.comments }}</span>
          </div>
          <div class="post-action" @click="handleShare(post)">
            <span>🔗</span>
            <span>分享</span>
          </div>
        </div>

        <!-- 评论区 -->
        <transition name="comment-fade">
          <div v-if="post.showComments" class="comments-section">
            <div v-if="post.commentList.length === 0" class="empty-comment">
              <span>💭</span>
              <p>还没有人评论,做第一个吧~</p>
            </div>
            <div v-else class="comment-list">
              <div v-for="c in post.commentList" :key="c.id" class="comment-item">
                <div class="comment-avatar" :style="{ background: c.avatarBg }">{{ c.avatar }}</div>
                <div class="comment-content">
                  <div>
                    <span class="comment-user">{{ c.username }}</span>
                    <span class="comment-text">{{ c.content }}</span>
                  </div>
                  <div class="comment-meta">
                    <span>{{ c.time }}</span>
                    <span class="comment-link">👍 {{ c.likes || 0 }}</span>
                    <span class="comment-link">回复</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="comment-input">
              <el-input
                v-model="post.newComment"
                size="default"
                placeholder="写评论..."
                maxlength="200"
                @keyup.enter="addComment(post)"
              >
                <template #prefix>
                  <span style="font-size: 16px">💭</span>
                </template>
              </el-input>
              <el-button
                type="primary"
                size="default"
                class="comment-send"
                :disabled="!post.newComment.trim()"
                @click="addComment(post)"
              >
                发送
              </el-button>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const newPost = ref('')
const selectedTag = ref('运动分享')
const postTags = ['运动分享', '求助', '约运动', '打卡']

const posts = ref([
  {
    id: 1,
    username: '王小明',
    avatar: '🐻',
    avatarBg: 'var(--pink-pale)',
    time: '2小时前',
    tag: '运动分享',
    content: '今天晨跑了5公里!感觉状态越来越好了,配速提升到了5分30秒。坚持运动真的能改变一个人的精神状态,推荐大家都试试晨跑~',
    images: 3,
    likes: 24,
    comments: 2,
    liked: false,
    showComments: false,
    newComment: '',
    commentList: [
      { id: 1, username: '李小花', avatar: '🐱', avatarBg: 'var(--lavender-light)', content: '太厉害了!我也要开始晨跑', time: '1小时前', likes: 3 },
      { id: 2, username: '张大力', avatar: '🦊', avatarBg: 'var(--mint-pale)', content: '配速真快,向你学习!', time: '45分钟前', likes: 1 }
    ]
  },
  {
    id: 2,
    username: '李小花',
    avatar: '🐱',
    avatarBg: 'var(--lavender-light)',
    time: '5小时前',
    tag: '打卡',
    content: '第30天瑜伽打卡完成!柔韧性明显提升了,之前碰不到的脚尖现在轻松碰到。瑜伽真的很适合女生,既能塑形又能放松心情。',
    images: null,
    likes: 56,
    comments: 1,
    liked: true,
    showComments: false,
    newComment: '',
    commentList: [
      { id: 1, username: '陈小美', avatar: '🐰', avatarBg: 'var(--sky-light)', content: '坚持30天太棒了!求教程分享', time: '4小时前', likes: 2 }
    ]
  },
  {
    id: 3,
    username: '张大力',
    avatar: '🦊',
    avatarBg: 'var(--mint-pale)',
    time: '昨天',
    tag: '约运动',
    content: '周末有人一起去游泳吗?校游泳馆下午2点开放,想找个伴一起~ 我水平一般,主要为了锻炼身体,不追求速度。',
    images: null,
    likes: 18,
    comments: 0,
    liked: false,
    showComments: false,
    newComment: '',
    commentList: []
  }
])

const getTagType = (tag) => {
  const types = {
    '运动分享': 'primary',
    '求助': 'warning',
    '约运动': 'success',
    '打卡': 'info'
  }
  return types[tag] || 'info'
}

const toggleLike = (post) => {
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
}

const toggleComments = (post) => {
  post.showComments = !post.showComments
  if (post.showComments) {
    setTimeout(() => {
      const input = document.querySelector(`#post-${post.id} .comment-input .el-input__inner`)
      if (input) input.focus()
    }, 100)
  }
}

const addComment = (post) => {
  const content = post.newComment.trim()
  if (!content) return
  post.commentList.push({
    id: Date.now(),
    username: '林小萌',
    avatar: '🌸',
    avatarBg: 'var(--yellow-pale)',
    content,
    time: '刚刚',
    likes: 0
  })
  post.comments++
  post.newComment = ''
  ElMessage.success('评论已发布')
}

const handlePost = () => {
  if (!newPost.value.trim()) return
  posts.value.unshift({
    id: Date.now(),
    username: '林小萌',
    avatar: '🌸',
    avatarBg: 'var(--yellow-pale)',
    time: '刚刚',
    tag: selectedTag.value,
    content: newPost.value,
    images: null,
    likes: 0,
    comments: 0,
    liked: false,
    showComments: false,
    newComment: '',
    commentList: []
  })
  newPost.value = ''
  ElMessage.success('发布成功!')
}

const handleShare = (post) => {
  ElMessage.success('分享链接已复制到剪贴板')
}
</script>

<style lang="scss" scoped>
.community-page {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.page-header {
  margin-bottom: 32px;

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

.post-form {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 24px;
  box-shadow: var(--shadow-card);
  margin-bottom: 32px;
}

.post-input {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--pink-light), var(--lavender-light));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.post-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.post-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.post-btn {
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;
}

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.post-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 24px;
  box-shadow: var(--shadow-card);
  transition: box-shadow 0.3s ease;

  &:hover { box-shadow: var(--shadow-soft); }
}

.post-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.post-avatar {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}

.post-user-info {
  flex: 1;
  min-width: 0;
}

.post-username {
  font-size: 14px;
  font-weight: 600;
}

.post-time {
  font-size: 12px;
  color: var(--text-muted);
}

.post-content {
  margin-bottom: 16px;

  p {
    font-size: 14px;
    line-height: 1.8;
    color: var(--text-primary);
  }
}

.post-images {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.post-image {
  width: 100px;
  height: 100px;
  border-radius: 12px;
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-placeholder {
  font-size: 24px;
}

.post-footer {
  display: flex;
  gap: 32px;
  padding-top: 16px;
  border-top: 1px solid var(--bg);
}

.post-action {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font-size: 13px;
  color: var(--text-muted);
  transition: color 0.2s;

  &:hover, &.active {
    color: var(--pink);
  }
}

.comments-section {
  margin-top: 16px;
  padding: 16px;
  padding-top: 0;
}

.comment-fade-enter-active {
  transition: all 0.3s ease;
}
.comment-fade-leave-active {
  transition: all 0.2s ease;
}
.comment-fade-enter-from {
  opacity: 0;
  max-height: 0;
  transform: translateY(-8px);
}
.comment-fade-enter-to {
  opacity: 1;
  max-height: 600px;
}
.comment-fade-leave-to {
  opacity: 0;
  max-height: 0;
}

.empty-comment {
  text-align: center;
  padding: 20px 0;
  color: var(--text-muted);

  span { font-size: 28px; display: block; margin-bottom: 6px; }
  p { font-size: 12px; }
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px dashed var(--pink-light);
}

.comment-item {
  display: flex;
  gap: 10px;
  animation: commentIn 0.3s ease;
}

@keyframes commentIn {
  from { opacity: 0; transform: translateX(-8px); }
  to { opacity: 1; transform: translateX(0); }
}

.comment-avatar {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.comment-content {
  flex: 1;
  min-width: 0;

  > div:first-child {
    background: var(--bg);
    padding: 8px 12px;
    border-radius: 12px;
  }
}

.comment-user {
  font-size: 13px;
  font-weight: 600;
  color: var(--pink-bright);
  margin-right: 8px;
}

.comment-text {
  font-size: 13px;
  color: var(--text-primary);
  line-height: 1.5;
  word-break: break-word;
}

.comment-meta {
  display: flex;
  gap: 16px;
  margin-top: 4px;
  padding-left: 4px;
  font-size: 11px;
  color: var(--text-muted);
}

.comment-link {
  cursor: pointer;
  transition: color 0.2s;

  &:hover { color: var(--pink); }
}

.comment-input {
  display: flex;
  gap: 10px;
  margin-top: 14px;
  align-items: center;

  :deep(.el-input__wrapper) {
    border-radius: 12px;
    background: var(--bg);
    box-shadow: none;
    padding: 4px 12px;
  }

  :deep(.el-input__wrapper:hover),
  :deep(.el-input__wrapper.is-focus) {
    background: var(--surface);
    box-shadow: 0 0 0 1px var(--pink-light) inset;
  }
}

.comment-send {
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;
  height: 36px;
  padding: 0 18px;

  &:disabled {
    background: var(--bg);
    color: var(--text-muted);
  }
}
</style>

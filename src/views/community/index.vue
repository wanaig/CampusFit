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
        <el-input v-model="newPost" type="textarea" :rows="2" placeholder="分享你的运动心得..." />
      </div>
      <div class="post-actions">
        <div class="post-tags">
          <el-tag v-for="tag in postTags" :key="tag" :type="tag === selectedTag ? 'primary' : 'info'" @click="selectedTag = tag">
            {{ tag }}
          </el-tag>
        </div>
        <el-button type="primary" class="post-btn" @click="handlePost">发布</el-button>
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
          <div class="post-action" @click="toggleLike(post)">
            <span>{{ post.liked ? '❤️' : '🤍' }}</span>
            <span>{{ post.likes }}</span>
          </div>
          <div class="post-action">
            <span>💬</span>
            <span>{{ post.comments }}</span>
          </div>
          <div class="post-action">
            <span>🔗</span>
            <span>分享</span>
          </div>
        </div>

        <!-- 评论区 -->
        <div v-if="post.showComments" class="comments-section">
          <div v-for="comment in post.commentList" :key="comment.id" class="comment-item">
            <div class="comment-avatar" :style="{ background: comment.avatarBg }">{{ comment.avatar }}</div>
            <div class="comment-content">
              <span class="comment-user">{{ comment.username }}</span>
              <span class="comment-text">{{ comment.content }}</span>
              <div class="comment-time">{{ comment.time }}</div>
            </div>
          </div>
          <div class="comment-input">
            <el-input v-model="post.newComment" size="small" placeholder="写评论..." @keyup.enter="addComment(post)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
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
    content: '今天晨跑了5公里！感觉状态越来越好了，配速提升到了5分30秒。坚持运动真的能改变一个人的精神状态，推荐大家都试试晨跑～',
    images: 3,
    likes: 24,
    comments: 8,
    liked: false,
    showComments: false,
    newComment: '',
    commentList: [
      { id: 1, username: '李小花', avatar: '🐱', avatarBg: 'var(--lavender-light)', content: '太厉害了！我也要开始晨跑', time: '1小时前' },
      { id: 2, username: '张大力', avatar: '🦊', avatarBg: 'var(--mint-pale)', content: '配速真快，向你学习！', time: '45分钟前' }
    ]
  },
  {
    id: 2,
    username: '李小花',
    avatar: '🐱',
    avatarBg: 'var(--lavender-light)',
    time: '5小时前',
    tag: '打卡',
    content: '第30天瑜伽打卡完成！柔韧性明显提升了，之前碰不到的脚尖现在轻松碰到。瑜伽真的很适合女生，既能塑形又能放松心情。',
    images: null,
    likes: 56,
    comments: 12,
    liked: true,
    showComments: false,
    newComment: '',
    commentList: [
      { id: 1, username: '陈小美', avatar: '🐰', avatarBg: 'var(--sky-light)', content: '坚持30天太棒了！求教程分享', time: '4小时前' }
    ]
  },
  {
    id: 3,
    username: '张大力',
    avatar: '🦊',
    avatarBg: 'var(--mint-pale)',
    time: '昨天',
    tag: '约运动',
    content: '周末有人一起去游泳吗？校游泳馆下午2点开放，想找个伴一起～ 我水平一般，主要为了锻炼身体，不追求速度。',
    images: null,
    likes: 18,
    comments: 6,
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

const addComment = (post) => {
  if (!post.newComment.trim()) return
  post.commentList.push({
    id: Date.now(),
    username: '林小萌',
    avatar: '🌸',
    avatarBg: 'var(--yellow-pale)',
    content: post.newComment,
    time: '刚刚'
  })
  post.comments++
  post.newComment = ''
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
  ElMessage.success('发布成功！')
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
}

.post-tags {
  display: flex;
  gap: 8px;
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

  &:hover { color: var(--pink); }
}

.comments-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--bg);
}

.comment-item {
  display: flex;
  gap: 12px;
  padding: 12px 0;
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
}

.comment-user {
  font-size: 13px;
  font-weight: 600;
  margin-right: 8px;
}

.comment-text {
  font-size: 13px;
  color: var(--text-secondary);
}

.comment-time {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 4px;
}

.comment-input {
  margin-top: 12px;
}
</style>

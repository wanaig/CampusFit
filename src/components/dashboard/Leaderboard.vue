<template>
  <div class="leaderboard-panel">
    <div class="section-header" style="margin-bottom:12px">
      <h2>🏆 本周排行</h2>
      <a class="link" @click="$router.push('/challenge')">完整榜单</a>
    </div>
    <div v-for="(item, index) in leaderboard" :key="item.id" class="lb-item">
      <div :class="['lb-rank', 'r' + (index + 1)]">{{ index + 1 }}</div>
      <div class="lb-avatar" :style="{ background: item.avatarBg }">{{ item.avatar }}</div>
      <div class="lb-info">
        <div class="lb-name">{{ item.name }}</div>
        <div class="lb-dept">{{ item.dept }}</div>
      </div>
      <div class="lb-score">{{ item.score.toLocaleString() }} <span>kcal</span></div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const leaderboard = ref([
  { id: 1, name: '王小明', dept: '计算机学院', score: 1280, avatar: '🐻', avatarBg: 'var(--pink-pale)' },
  { id: 2, name: '李小花', dept: '经管学院', score: 1150, avatar: '🐱', avatarBg: 'var(--lavender-light)' },
  { id: 3, name: '张大力', dept: '体育学院', score: 1080, avatar: '🦊', avatarBg: 'var(--mint-pale)' },
  { id: 4, name: '陈小美', dept: '艺术学院', score: 980, avatar: '🐰', avatarBg: 'var(--sky-light)' }
])
</script>

<style lang="scss" scoped>
.leaderboard-panel {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 24px;
  box-shadow: var(--shadow-card);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  h2 {
    font-size: 18px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .link {
    font-size: 13px;
    color: var(--pink);
    text-decoration: none;
    font-weight: 500;
    cursor: pointer;
    transition: color 0.2s;

    &:hover { color: var(--pink-bright); }
  }
}

.lb-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f8f0f3;
  transition: background 0.2s;

  &:last-child { border-bottom: none; }
}

.lb-rank {
  width: 28px;
  height: 28px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  margin-right: 12px;
  flex-shrink: 0;

  &.r1 { background: linear-gradient(135deg, #ffd700, #ffed4e); color: #b8860b; }
  &.r2 { background: linear-gradient(135deg, #e8e8e8, #f5f5f5); color: #888; }
  &.r3 { background: linear-gradient(135deg, #f5c6aa, #fde0c8); color: #a0522d; }
  &.r4 { background: #f5f0f3; color: var(--text-muted); }
}

.lb-avatar {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  margin-right: 12px;
  flex-shrink: 0;
}

.lb-info { flex: 1; }

.lb-name { font-size: 13px; font-weight: 600; }
.lb-dept { font-size: 11px; color: var(--text-muted); }

.lb-score {
  font-family: 'Quicksand', sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: var(--pink);

  span { font-size: 11px; color: var(--text-muted); font-weight: 400; }
}
</style>

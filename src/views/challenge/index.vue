<template>
  <div class="challenge-page">
    <div class="page-header">
      <h1>🏅 运动挑战</h1>
      <p>参与挑战，突破自我，赢取荣誉</p>
    </div>

    <!-- 进行中的挑战 -->
    <div class="section">
      <h2 class="section-title">🔥 进行中的挑战</h2>
      <div class="challenge-grid">
        <div v-for="challenge in activeChallenges" :key="challenge.id" class="challenge-card active">
          <div class="challenge-banner" :style="{ background: challenge.gradient }">
            <span class="challenge-icon">{{ challenge.icon }}</span>
            <div class="challenge-badge">进行中</div>
          </div>
          <div class="challenge-content">
            <h3>{{ challenge.title }}</h3>
            <p>{{ challenge.description }}</p>
            <div class="challenge-progress">
              <div class="progress-info">
                <span>进度</span>
                <span>{{ challenge.current }}/{{ challenge.target }} {{ challenge.unit }}</span>
              </div>
              <el-progress :percentage="challenge.percent" :show-text="false" :stroke-width="6" :color="challenge.color" />
            </div>
            <div class="challenge-meta">
              <span>👥 {{ challenge.participants }}人参与</span>
              <span>⏰ 剩余{{ challenge.remainDays }}天</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 排行榜 -->
    <div class="section">
      <h2 class="section-title">🏆 挑战排行榜</h2>
      <div class="leaderboard-card">
        <div v-for="(user, index) in leaderboard" :key="user.id" class="leaderboard-item">
          <div :class="['rank', 'r' + (index + 1)]">{{ index + 1 }}</div>
          <div class="user-avatar" :style="{ background: user.bgColor }">{{ user.avatar }}</div>
          <div class="user-info">
            <div class="user-name">{{ user.name }}</div>
            <div class="user-dept">{{ user.dept }}</div>
          </div>
          <div class="user-score">
            <span class="score-value">{{ user.score }}</span>
            <span class="score-label">积分</span>
          </div>
          <div class="user-badges">
            <span v-for="badge in user.badges" :key="badge" class="badge">{{ badge }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 可参与的挑战 -->
    <div class="section">
      <h2 class="section-title">🎯 可参与的挑战</h2>
      <div class="challenge-grid">
        <div v-for="challenge in availableChallenges" :key="challenge.id" class="challenge-card">
          <div class="challenge-banner" :style="{ background: challenge.gradient }">
            <span class="challenge-icon">{{ challenge.icon }}</span>
          </div>
          <div class="challenge-content">
            <h3>{{ challenge.title }}</h3>
            <p>{{ challenge.description }}</p>
            <div class="challenge-rewards">
              <span>🎁 完成奖励: {{ challenge.reward }}积分</span>
            </div>
            <div class="challenge-meta">
              <span>👥 {{ challenge.participants }}人参与</span>
              <span>📅 {{ challenge.duration }}天</span>
            </div>
            <el-button type="primary" class="join-btn" @click="joinChallenge(challenge.id)">
              参与挑战
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const activeChallenges = ref([
  {
    id: 1,
    title: '21天跑步挑战',
    description: '连续21天完成3公里跑步，养成跑步习惯',
    icon: '🏃‍♀️',
    gradient: 'linear-gradient(135deg, var(--pink), var(--rose-deep))',
    current: 15,
    target: 21,
    unit: '天',
    percent: 71,
    participants: 156,
    remainDays: 6,
    color: 'var(--pink)'
  },
  {
    id: 2,
    title: '万步达人挑战',
    description: '每天步行10000步，坚持7天',
    icon: '👣',
    gradient: 'linear-gradient(135deg, var(--mint), #2ecc71)',
    current: 5,
    target: 7,
    unit: '天',
    percent: 71,
    participants: 243,
    remainDays: 2,
    color: 'var(--mint)'
  }
])

const leaderboard = ref([
  { id: 1, name: '王小明', dept: '计算机学院', score: 2850, avatar: '🐻', bgColor: 'var(--pink-pale)', badges: ['🏃', '🔥'] },
  { id: 2, name: '李小花', dept: '经管学院', score: 2680, avatar: '🐱', bgColor: 'var(--lavender-light)', badges: ['👣', '⭐'] },
  { id: 3, name: '张大力', dept: '体育学院', score: 2520, avatar: '🦊', bgColor: 'var(--mint-pale)', badges: ['🏊'] },
  { id: 4, name: '陈小美', dept: '艺术学院', score: 2380, avatar: '🐰', bgColor: 'var(--sky-light)', badges: ['🧘', '💪'] },
  { id: 5, name: '林小萌', dept: '文学院', score: 2150, avatar: '🌸', bgColor: 'var(--yellow-pale)', badges: ['🏃'] }
])

const availableChallenges = ref([
  {
    id: 3,
    title: '30天瑜伽挑战',
    description: '每天完成15分钟瑜伽练习，提升柔韧性',
    icon: '🧘‍♀️',
    gradient: 'linear-gradient(135deg, var(--lavender), #9b59b6)',
    reward: 300,
    participants: 89,
    duration: 30
  },
  {
    id: 4,
    title: '游泳健将挑战',
    description: '两周内完成10次游泳，每次500米以上',
    icon: '🏊‍♀️',
    gradient: 'linear-gradient(135deg, var(--sky), #3498db)',
    reward: 250,
    participants: 67,
    duration: 14
  },
  {
    id: 5,
    title: '骑行探索挑战',
    description: '一周内骑行总距离达到100公里',
    icon: '🚴‍♀️',
    gradient: 'linear-gradient(135deg, var(--peach), #e74c3c)',
    reward: 200,
    participants: 124,
    duration: 7
  }
])

const joinChallenge = (id) => {
  ElMessage.success('成功加入挑战！加油💪')
}
</script>

<style lang="scss" scoped>
.challenge-page {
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

.section {
  margin-bottom: 40px;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 20px;
}

.challenge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.challenge-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-float);
  }
}

.challenge-banner {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.challenge-icon {
  font-size: 48px;
}

.challenge-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.9);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: var(--pink);
}

.challenge-content {
  padding: 20px;

  h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  p {
    font-size: 13px;
    color: var(--text-secondary);
    margin-bottom: 16px;
    line-height: 1.5;
  }
}

.challenge-progress {
  margin-bottom: 16px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.challenge-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-muted);
}

.challenge-rewards {
  font-size: 13px;
  color: var(--pink);
  font-weight: 600;
  margin-bottom: 16px;
}

.join-btn {
  width: 100%;
  margin-top: 16px;
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 107, 157, 0.4);
  }
}

.leaderboard-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 24px;
  box-shadow: var(--shadow-card);
}

.leaderboard-item {
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid var(--bg);

  &:last-child { border-bottom: none; }
}

.rank {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  margin-right: 16px;

  &.r1 { background: linear-gradient(135deg, #ffd700, #ffed4e); color: #b8860b; }
  &.r2 { background: linear-gradient(135deg, #e8e8e8, #f5f5f5); color: #888; }
  &.r3 { background: linear-gradient(135deg, #f5c6aa, #fde0c8); color: #a0522d; }
  &.r4, &.r5 { background: var(--bg); color: var(--text-muted); }
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  margin-right: 12px;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
}

.user-dept {
  font-size: 12px;
  color: var(--text-muted);
}

.user-score {
  text-align: right;
  margin-right: 16px;
}

.score-value {
  font-family: 'Quicksand', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: var(--pink);
  display: block;
}

.score-label {
  font-size: 11px;
  color: var(--text-muted);
}

.user-badges {
  display: flex;
  gap: 4px;
}

.badge {
  font-size: 16px;
}
</style>

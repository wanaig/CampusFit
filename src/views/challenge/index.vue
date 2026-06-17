<template>
  <div class="challenge-page">
    <div class="page-header">
      <h1>🏅 运动挑战</h1>
      <p>参与挑战，突破自我，赢取荣誉</p>
    </div>

    <div v-loading="loading" class="page-body">
      <!-- 进行中的挑战 -->
      <div class="section">
        <div class="section-header">
          <h2 class="section-title">🔥 进行中的挑战</h2>
          <span class="section-count">{{ activeChallenges.length }} 个挑战中</span>
        </div>
        <div v-if="activeChallenges.length === 0" class="empty-state">
          <span>🎯</span>
          <p>暂无进行中的挑战,去下方参加一个吧</p>
        </div>
        <div v-else class="challenge-grid">
          <div
            v-for="challenge in activeChallenges"
            :key="challenge.id"
            class="challenge-card active"
          >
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
                <el-progress
                  :percentage="challenge.percent"
                  :show-text="false"
                  :stroke-width="6"
                  :color="challenge.color"
                />
              </div>
              <div class="challenge-meta">
                <span>👥 {{ challenge.participants }}人参与</span>
                <span>⏰ 剩余{{ challenge.remainDays || challenge.duration }}天</span>
              </div>
              <el-button
                class="action-btn leave-btn"
                plain
                @click="handleJoin(challenge)"
              >
                退出挑战
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- 排行榜 -->
      <div class="section">
        <h2 class="section-title">🏆 挑战排行榜</h2>
        <div class="leaderboard-card">
          <div
            v-for="(user, index) in leaderboard"
            :key="user.id"
            class="leaderboard-item"
          >
            <div :class="['rank', 'r' + (index + 1)]">
              <span v-if="index < 3">{{ ['🥇', '🥈', '🥉'][index] }}</span>
              <span v-else>{{ index + 1 }}</span>
            </div>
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
        <div class="section-header">
          <h2 class="section-title">🎯 可参与的挑战</h2>
          <span class="section-count">{{ availableChallenges.length }} 个挑战可选</span>
        </div>
        <div v-if="availableChallenges.length === 0" class="empty-state">
          <span>🏆</span>
          <p>太棒了!你已经参加所有挑战</p>
        </div>
        <div v-else class="challenge-grid">
          <div
            v-for="challenge in availableChallenges"
            :key="challenge.id"
            class="challenge-card"
          >
            <div class="challenge-banner" :style="{ background: challenge.gradient }">
              <span class="challenge-icon">{{ challenge.icon }}</span>
              <div class="challenge-badge new">可参与</div>
            </div>
            <div class="challenge-content">
              <h3>{{ challenge.title }}</h3>
              <p>{{ challenge.description }}</p>
              <div class="challenge-rewards">
                <span class="reward-tag">🎁 完成奖励 {{ challenge.reward }} 积分</span>
              </div>
              <div class="challenge-target">
                <span>🎯 目标: {{ challenge.target }} {{ challenge.unit }}</span>
              </div>
              <div class="challenge-meta">
                <span>👥 {{ challenge.participants }}人参与</span>
                <span>📅 {{ challenge.duration }}天</span>
              </div>
              <el-button
                class="action-btn join-btn"
                type="primary"
                :loading="joiningId === challenge.id"
                @click="handleJoin(challenge)"
              >
                {{ joiningId === challenge.id ? '加入中...' : '✨ 参与挑战' }}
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
import { ElMessage, ElMessageBox } from 'element-plus'
import { getChallengeList, joinChallenge } from '@/api/sportTask'

const loading = ref(false)
const joiningId = ref(null)
const challenges = ref([])

const activeChallenges = computed(() =>
  challenges.value.filter(c => c.joined)
)

const availableChallenges = computed(() =>
  challenges.value.filter(c => !c.joined)
)

const leaderboard = ref([
  { id: 1, name: '王小明', dept: '计算机学院', score: 2850, avatar: '🐻', bgColor: 'var(--pink-pale)', badges: ['🏃', '🔥'] },
  { id: 2, name: '李小花', dept: '经管学院', score: 2680, avatar: '🐱', bgColor: 'var(--lavender-light)', badges: ['👣', '⭐'] },
  { id: 3, name: '张大力', dept: '体育学院', score: 2520, avatar: '🦊', bgColor: 'var(--mint-pale)', badges: ['🏊'] },
  { id: 4, name: '陈小美', dept: '艺术学院', score: 2380, avatar: '🐰', bgColor: 'var(--sky-light)', badges: ['🧘', '💪'] },
  { id: 5, name: '林小萌', dept: '文学院', score: 2150, avatar: '🌸', bgColor: 'var(--yellow-pale)', badges: ['🏃'] }
])

const fetchChallenges = async () => {
  loading.value = true
  try {
    const res = await getChallengeList()
    challenges.value = res.data || []
  } catch (e) {
    challenges.value = []
  } finally {
    loading.value = false
  }
}

const handleJoin = async (challenge) => {
  const isJoined = challenge.joined
  try {
    if (isJoined) {
      await ElMessageBox.confirm(
        `确定要退出「${challenge.title}」吗?退出后进度将保留。`,
        '退出挑战',
        { confirmButtonText: '退出', cancelButtonText: '取消', type: 'warning' }
      )
    }
  } catch {
    return
  }

  joiningId.value = challenge.id
  try {
    const res = await joinChallenge(challenge.id)
    const updated = res.data
    const idx = challenges.value.findIndex(c => c.id === challenge.id)
    if (idx !== -1) {
      challenges.value[idx] = { ...challenges.value[idx], ...updated }
    }
    ElMessage.success(res.message || (isJoined ? '已退出' : '加入成功!加油💪'))
  } catch (e) {
    /* handled by interceptor */
  } finally {
    joiningId.value = null
  }
}

onMounted(() => {
  fetchChallenges()
})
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

.page-body { min-height: 400px; }

.section {
  margin-bottom: 40px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
}

.section-count {
  font-size: 13px;
  color: var(--text-muted);
  background: var(--pink-pale);
  padding: 4px 12px;
  border-radius: 12px;
}

.empty-state {
  text-align: center;
  padding: 40px 0;
  color: var(--text-muted);

  span {
    font-size: 48px;
    display: block;
    margin-bottom: 8px;
  }

  p { font-size: 14px; }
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

  &.active {
    border: 2px solid var(--pink-light);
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
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15));
}

.challenge-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.95);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: var(--pink);

  &.new {
    background: linear-gradient(135deg, var(--pink), var(--rose-deep));
    color: #fff;
  }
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

.challenge-rewards {
  margin-bottom: 12px;
}

.reward-tag {
  display: inline-block;
  background: linear-gradient(135deg, #fff5d6, #ffe9a8);
  color: #b8860b;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.challenge-target {
  font-size: 13px;
  color: var(--text-primary);
  margin-bottom: 12px;
  font-weight: 500;
}

.challenge-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.action-btn {
  width: 100%;
  margin-top: 16px;
  height: 42px;
  font-weight: 600;
}

.join-btn {
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 107, 157, 0.4);
  }
}

.leave-btn {
  color: var(--text-muted);
  border-color: var(--bg);

  &:hover {
    color: var(--pink);
    border-color: var(--pink);
    background: var(--pink-pale);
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
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  margin-right: 16px;
  flex-shrink: 0;

  &.r1 { background: linear-gradient(135deg, #ffd700, #ffed4e); color: #b8860b; }
  &.r2 { background: linear-gradient(135deg, #e8e8e8, #f5f5f5); color: #888; }
  &.r3 { background: linear-gradient(135deg, #f5c6aa, #fde0c8); color: #a0522d; }
  &.r4, &.r5 { background: var(--bg); color: var(--text-muted); font-size: 14px; }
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
  min-width: 0;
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

<template>
  <div class="checkin-page">
    <div class="page-header">
      <h1>✏️ 运动打卡</h1>
      <p>记录每一次运动，见证自己的成长</p>
    </div>

    <div class="checkin-grid">
      <!-- 打卡表单 -->
      <div class="checkin-form-card">
        <h3>📝 新建打卡</h3>
        <el-form :model="form" label-position="top">
          <el-form-item label="运动类型">
            <div class="exercise-select">
              <div
                v-for="ex in exerciseTypes"
                :key="ex.id"
                :class="['ex-option', { active: form.type === ex.id }]"
                @click="form.type = ex.id"
              >
                <span class="ex-icon">{{ ex.icon }}</span>
                <span class="ex-name">{{ ex.name }}</span>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="运动时长（分钟）">
            <el-input-number v-model="form.duration" :min="1" :max="300" />
          </el-form-item>
          <el-form-item label="运动距离（公里）">
            <el-input-number v-model="form.distance" :min="0" :max="100" :step="0.1" :precision="1" />
          </el-form-item>
          <el-form-item label="运动地点">
            <el-input v-model="form.location" placeholder="请输入运动地点" />
          </el-form-item>
          <el-form-item label="运动感受">
            <el-input v-model="form.feeling" type="textarea" :rows="3" placeholder="分享你的运动感受..." />
          </el-form-item>
          <el-button type="primary" class="submit-btn" @click="handleSubmit">
            ✨ 提交打卡
          </el-button>
        </el-form>
      </div>

      <!-- 打卡统计 -->
      <div class="checkin-stats-card">
        <h3>📊 本月统计</h3>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-icon" style="background: var(--pink-pale)">🔥</div>
            <div class="stat-info">
              <div class="stat-value">28</div>
              <div class="stat-label">打卡天数</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon" style="background: var(--lavender-light)">⏱️</div>
            <div class="stat-info">
              <div class="stat-value">1,680</div>
              <div class="stat-label">总时长(分钟)</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon" style="background: var(--mint-pale)">🏃</div>
            <div class="stat-info">
              <div class="stat-value">156.8</div>
              <div class="stat-label">总距离(km)</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon" style="background: var(--sky-light)">🔥</div>
            <div class="stat-info">
              <div class="stat-value">12,480</div>
              <div class="stat-label">消耗(kcal)</div>
            </div>
          </div>
        </div>

        <div class="streak-section">
          <h4>🔥 连续打卡</h4>
          <div class="streak-row">
            <div v-for="i in 7" :key="i" :class="['streak-day', { active: i <= 5 }]">
              {{ i <= 5 ? '✓' : '·' }}
            </div>
          </div>
          <div class="streak-text">已连续打卡 <strong>5</strong> 天</div>
        </div>
      </div>
    </div>

    <!-- 打卡记录 -->
    <div class="checkin-records">
      <h3>📋 打卡记录</h3>
      <div class="records-list">
        <div v-for="record in records" :key="record.id" class="record-item">
          <div :class="['record-icon', record.type]">{{ record.icon }}</div>
          <div class="record-info">
            <h4>{{ record.title }}</h4>
            <div class="record-meta">
              <span>{{ record.time }}</span>
              <span>{{ record.duration }}</span>
              <span v-if="record.distance">{{ record.distance }}</span>
              <span>{{ record.location }}</span>
            </div>
          </div>
          <div class="record-cal">{{ record.calories }} <span>kcal</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  type: 'run',
  duration: 30,
  distance: 3,
  location: '',
  feeling: ''
})

const exerciseTypes = [
  { id: 'run', icon: '🏃‍♀️', name: '跑步' },
  { id: 'ride', icon: '🚴‍♀️', name: '骑行' },
  { id: 'yoga', icon: '🧘‍♀️', name: '瑜伽' },
  { id: 'swim', icon: '🏊‍♀️', name: '游泳' },
  { id: 'dance', icon: '💃', name: '舞蹈' },
  { id: 'jump', icon: '🤸‍♀️', name: '跳绳' },
  { id: 'ball', icon: '⚽', name: '球类' },
  { id: 'gym', icon: '🏋️', name: '健身' }
]

const records = ref([
  { id: 1, title: '晨跑 · 校园绿道', time: '今天 07:30', duration: '35 min', distance: '4.2 km', location: '校园绿道', calories: 320, icon: '🏃‍♀️', type: 'run' },
  { id: 2, title: '篮球 · 体育馆A', time: '昨天 16:00', duration: '60 min', distance: null, location: '体育馆A', calories: 480, icon: '⚽', type: 'ball' },
  { id: 3, title: '瑜伽拉伸 · 宿舍', time: '昨天 21:00', duration: '20 min', distance: null, location: '宿舍', calories: 85, icon: '🧘‍♀️', type: 'yoga' },
  { id: 4, title: '游泳 · 校游泳馆', time: '前天 15:30', duration: '45 min', distance: '1.5 km', location: '校游泳馆', calories: 390, icon: '🏊‍♀️', type: 'swim' }
])

const handleSubmit = () => {
  ElMessage.success('打卡成功！继续保持💪')
}
</script>

<style lang="scss" scoped>
.checkin-page {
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

.checkin-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 32px;
}

.checkin-form-card, .checkin-stats-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);

  h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 24px;
  }
}

.exercise-select {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.ex-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  border: 2px solid var(--bg);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: var(--pink-light);
    background: var(--pink-pale);
  }

  &.active {
    border-color: var(--pink);
    background: var(--pink-pale);

    .ex-icon { transform: scale(1.2); }
  }

  .ex-icon {
    font-size: 24px;
    transition: transform 0.3s ease;
  }

  .ex-name {
    font-size: 12px;
    color: var(--text-secondary);
  }
}

.submit-btn {
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: var(--radius-sm);
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 107, 157, 0.4);
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--bg);
  border-radius: var(--radius);
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.stat-value {
  font-family: 'Quicksand', sans-serif;
  font-size: 20px;
  font-weight: 700;
}

.stat-label {
  font-size: 12px;
  color: var(--text-muted);
}

.streak-section {
  padding-top: 24px;
  border-top: 1px solid var(--bg);

  h4 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
  }
}

.streak-row {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.streak-day {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--text-muted);

  &.active {
    background: linear-gradient(135deg, var(--pink), var(--rose-deep));
    color: #fff;
  }
}

.streak-text {
  font-size: 14px;
  color: var(--text-secondary);

  strong {
    color: var(--pink);
    font-size: 18px;
  }
}

.checkin-records {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);

  h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 24px;
  }
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.record-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: var(--bg);
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(8px);
    box-shadow: var(--shadow-soft);
  }
}

.record-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;

  &.run { background: var(--pink-pale); }
  &.ball { background: var(--yellow-pale); }
  &.yoga { background: var(--lavender-light); }
  &.swim { background: var(--sky-light); }
}

.record-info {
  flex: 1;

  h4 {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 4px;
  }
}

.record-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-muted);
}

.record-cal {
  font-family: 'Quicksand', sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: var(--pink);

  span {
    font-size: 12px;
    color: var(--text-muted);
    font-weight: 400;
  }
}
</style>

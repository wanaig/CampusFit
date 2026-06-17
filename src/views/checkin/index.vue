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
          <el-form-item label="运动距离（公里，可选）">
            <el-input-number v-model="form.distance" :min="0" :max="100" :step="0.1" :precision="1" />
          </el-form-item>
          <el-form-item label="运动地点">
            <el-input v-model="form.location" placeholder="请输入运动地点" />
          </el-form-item>
          <el-form-item label="运动感受">
            <el-input v-model="form.feeling" type="textarea" :rows="3" placeholder="分享你的运动感受..." />
          </el-form-item>
          <el-button type="primary" class="submit-btn" :loading="submitting" @click="handleSubmit">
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
              <div class="stat-value">{{ stats.days }}</div>
              <div class="stat-label">打卡天数</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon" style="background: var(--lavender-light)">⏱️</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.duration.toLocaleString() }}</div>
              <div class="stat-label">总时长(分钟)</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon" style="background: var(--mint-pale)">🏃</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.distance.toFixed(1) }}</div>
              <div class="stat-label">总距离(km)</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon" style="background: var(--sky-light)">🔥</div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.calories.toLocaleString() }}</div>
              <div class="stat-label">消耗(kcal)</div>
            </div>
          </div>
        </div>

        <div class="streak-section">
          <h4>🔥 连续打卡</h4>
          <div class="streak-row">
            <div
              v-for="(day, i) in streakDays"
              :key="i"
              :class="['streak-day', { active: day.active }]"
            >
              {{ day.active ? '✓' : '·' }}
            </div>
          </div>
          <div class="streak-text">已连续打卡 <strong>{{ streak }}</strong> 天</div>
        </div>
      </div>
    </div>

    <!-- 打卡记录 -->
    <div class="checkin-records">
      <div class="records-header">
        <h3>📋 打卡记录</h3>
        <span class="records-count">共 {{ records.length }} 条</span>
      </div>
      <div v-if="records.length === 0" class="empty-state">
        <span>🏃</span>
        <p>还没有打卡记录,开始你的第一次打卡吧</p>
      </div>
      <div v-else class="records-list">
        <transition-group name="record">
          <div v-for="record in records" :key="record.id" class="record-item">
            <div :class="['record-icon', record.type]">{{ record.icon }}</div>
            <div class="record-info">
              <h4>{{ record.title }}</h4>
              <div class="record-meta">
                <span>⏰ {{ record.time }}</span>
                <span>⏱️ {{ record.duration }}</span>
                <span v-if="record.distance">📏 {{ record.distance }}</span>
                <span>📍 {{ record.location || '未填写' }}</span>
              </div>
              <div v-if="record.feeling" class="record-feeling">"{{ record.feeling }}"</div>
            </div>
            <div class="record-cal">{{ record.calories }} <span>kcal</span></div>
          </div>
        </transition-group>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getMyCheckins, submitCheckin } from '@/api/sportClock'

const form = reactive({
  type: 'run',
  duration: 30,
  distance: 3,
  location: '',
  feeling: ''
})

const submitting = ref(false)
const records = ref([])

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

const stats = computed(() => {
  const data = records.value
  let duration = 0
  let distance = 0
  let calories = 0
  const days = new Set()
  data.forEach(r => {
    duration += parseInt(r.duration) || 0
    distance += parseFloat(r.distance) || 0
    calories += r.calories || 0
    if (r.time) days.add(r.time.split(' ')[0])
  })
  return {
    days: days.size || data.length,
    duration,
    distance,
    calories
  }
})

const streak = computed(() => {
  const data = records.value
  if (data.length === 0) return 0
  let count = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  for (let i = 0; i < 30; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const has = data.some(r => r.time && r.time.startsWith(key))
    if (has) count++
    else if (i > 0) break
  }
  return Math.min(count, 7)
})

const streakDays = computed(() => {
  return Array.from({ length: 7 }, (_, i) => ({ active: i < streak.value }))
})

const handleSubmit = async () => {
  if (!form.duration || form.duration < 1) {
    ElMessage.warning('请填写运动时长')
    return
  }
  try {
    await ElMessageBox.confirm(
      `确认提交本次打卡?\n类型:${getTypeName(form.type)} | 时长:${form.duration}分钟`,
      '打卡确认',
      {
        confirmButtonText: '确认提交',
        cancelButtonText: '再看看',
        type: 'info'
      }
    )
  } catch {
    return
  }

  submitting.value = true
  try {
    const res = await submitCheckin({ ...form })
    const newRecord = res.data
    records.value.unshift(newRecord)
    ElMessage.success('🎉 打卡成功!继续保持,棒棒哒!')
    Object.assign(form, {
      type: 'run',
      duration: 30,
      distance: 3,
      location: '',
      feeling: ''
    })
  } catch (e) {
    /* handled by interceptor */
  } finally {
    submitting.value = false
  }
}

const getTypeName = (type) => {
  const map = { run: '跑步', ride: '骑行', yoga: '瑜伽', swim: '游泳', dance: '舞蹈', jump: '跳绳', ball: '球类', gym: '健身' }
  return map[type] || '运动'
}

const fetchRecords = async () => {
  try {
    const res = await getMyCheckins()
    records.value = res.data || []
  } catch (e) {
    records.value = []
  }
}

onMounted(() => {
  fetchRecords()
})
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
}

.records-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  h3 {
    font-size: 18px;
    font-weight: 700;
  }
}

.records-count {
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

.record-enter-active {
  transition: all 0.4s ease;
}
.record-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}
.record-enter-to {
  opacity: 1;
  transform: translateX(0);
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
  flex-wrap: wrap;
}

.record-feeling {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-secondary);
  font-style: italic;
  padding: 6px 12px;
  background: var(--pink-pale);
  border-radius: 10px;
  border-left: 3px solid var(--pink);
  line-height: 1.5;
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

<template>
  <div class="analysis-page">
    <div class="page-header">
      <h1>📊 数据分析</h1>
      <p>全面了解你的运动数据，科学制定运动计划</p>
    </div>

    <div class="period-bar">
      <el-radio-group v-model="trendPeriod" size="default">
        <el-radio-button label="week">本周</el-radio-button>
        <el-radio-button label="month">本月</el-radio-button>
        <el-radio-button label="year">本年</el-radio-button>
      </el-radio-group>
      <span class="period-tip">当前显示: {{ periodLabel }}</span>
    </div>

    <div class="overview-cards">
      <div v-for="card in overviewCards" :key="card.id" class="overview-card">
        <div class="card-icon" :style="{ background: card.bgColor }">{{ card.icon }}</div>
        <div class="card-info">
          <div class="card-value">{{ card.value }}</div>
          <div class="card-label">{{ card.label }}</div>
        </div>
        <div :class="['card-trend', card.trend > 0 ? 'up' : 'down']">
          {{ card.trend > 0 ? '↑' : '↓' }} {{ Math.abs(card.trend) }}%
        </div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="chart-card">
        <div class="chart-header">
          <h3>📈 运动趋势</h3>
          <span class="chart-sub">数据已根据 {{ periodLabel }} 动态更新</span>
        </div>
        <div class="chart-area">
          <div class="trend-chart" :key="trendPeriod">
            <div
              v-for="(item, index) in trendData"
              :key="`${trendPeriod}-${index}`"
              class="trend-bar-group"
            >
              <div class="trend-bar-wrap">
                <div class="trend-bar" :style="{ height: item.value + '%' }">
                  <span class="trend-value">{{ item.value }}</span>
                </div>
              </div>
              <span class="trend-label">{{ item.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="chart-card">
        <div class="chart-header">
          <h3>🎯 运动类型分布</h3>
          <span class="chart-sub">{{ periodLabel }} 数据</span>
        </div>
        <div class="type-distribution">
          <div
            v-for="type in typeDistribution"
            :key="type.name"
            class="type-item"
          >
            <div class="type-info">
              <span class="type-icon">{{ type.icon }}</span>
              <span class="type-name">{{ type.name }}</span>
            </div>
            <div class="type-bar-wrap">
              <div
                class="type-bar"
                :style="{ width: type.percent + '%', background: type.color }"
              ></div>
            </div>
            <span class="type-percent">{{ type.percent }}%</span>
          </div>
        </div>
      </div>

      <div class="chart-card">
        <div class="chart-header">
          <h3>⏱️ 每周运动时间</h3>
          <span class="chart-sub">最近 7 天</span>
        </div>
        <div class="weekly-time">
          <div v-for="day in weeklyTime" :key="day.name" class="weekly-item">
            <div class="weekly-bar-wrap">
              <div class="weekly-bar" :style="{ height: day.percent + '%' }"></div>
            </div>
            <span class="weekly-label">{{ day.name }}</span>
            <span class="weekly-value">{{ day.value }}min</span>
          </div>
        </div>
      </div>

      <div class="chart-card">
        <div class="chart-header">
          <h3>🎯 目标完成率</h3>
        </div>
        <div class="goals-list">
          <div v-for="goal in goals" :key="goal.name" class="goal-item">
            <div class="goal-info">
              <span class="goal-icon">{{ goal.icon }}</span>
              <div>
                <div class="goal-name">{{ goal.name }}</div>
                <div class="goal-target">目标: {{ goal.target }}</div>
              </div>
            </div>
            <el-progress
              :percentage="goal.percent"
              :color="goal.color"
              :stroke-width="8"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const trendPeriod = ref('week')

const periodLabel = computed(() => {
  return { week: '本周', month: '本月', year: '本年' }[trendPeriod.value] || '本周'
})

const datasetMap = {
  week: {
    overview: [
      { id: 1, icon: '🏃', label: '运动次数', value: '5次', trend: 8, bgColor: 'var(--pink-pale)' },
      { id: 2, icon: '⏱️', label: '运动时长', value: '4.5小时', trend: 12, bgColor: 'var(--lavender-light)' },
      { id: 3, icon: '🔥', label: '消耗热量', value: '2,180kcal', trend: 5, bgColor: 'var(--mint-pale)' },
      { id: 4, icon: '📏', label: '运动距离', value: '22.3km', trend: -2, bgColor: 'var(--sky-light)' }
    ],
    trend: [
      { label: '周一', value: 65 },
      { label: '周二', value: 45 },
      { label: '周三', value: 85 },
      { label: '周四', value: 35 },
      { label: '周五', value: 70 },
      { label: '周六', value: 55 },
      { label: '周日', value: 40 }
    ],
    types: [
      { name: '跑步', icon: '🏃‍♀️', percent: 40, color: 'var(--pink)' },
      { name: '骑行', icon: '🚴‍♀️', percent: 25, color: 'var(--lavender)' },
      { name: '游泳', icon: '🏊‍♀️', percent: 15, color: 'var(--sky)' },
      { name: '瑜伽', icon: '🧘‍♀️', percent: 12, color: 'var(--mint)' },
      { name: '其他', icon: '⚡', percent: 8, color: 'var(--peach)' }
    ]
  },
  month: {
    overview: [
      { id: 1, icon: '🏃', label: '运动次数', value: '28次', trend: 12, bgColor: 'var(--pink-pale)' },
      { id: 2, icon: '⏱️', label: '运动时长', value: '28小时', trend: 8, bgColor: 'var(--lavender-light)' },
      { id: 3, icon: '🔥', label: '消耗热量', value: '12,480kcal', trend: 15, bgColor: 'var(--mint-pale)' },
      { id: 4, icon: '📏', label: '运动距离', value: '156.8km', trend: -3, bgColor: 'var(--sky-light)' }
    ],
    trend: [
      { label: '第1周', value: 70 },
      { label: '第2周', value: 85 },
      { label: '第3周', value: 60 },
      { label: '第4周', value: 90 }
    ],
    types: [
      { name: '跑步', icon: '🏃‍♀️', percent: 35, color: 'var(--pink)' },
      { name: '骑行', icon: '🚴‍♀️', percent: 25, color: 'var(--lavender)' },
      { name: '游泳', icon: '🏊‍♀️', percent: 20, color: 'var(--sky)' },
      { name: '瑜伽', icon: '🧘‍♀️', percent: 15, color: 'var(--mint)' },
      { name: '其他', icon: '⚡', percent: 5, color: 'var(--peach)' }
    ]
  },
  year: {
    overview: [
      { id: 1, icon: '🏃', label: '运动次数', value: '286次', trend: 22, bgColor: 'var(--pink-pale)' },
      { id: 2, icon: '⏱️', label: '运动时长', value: '320小时', trend: 18, bgColor: 'var(--lavender-light)' },
      { id: 3, icon: '🔥', label: '消耗热量', value: '142,800kcal', trend: 25, bgColor: 'var(--mint-pale)' },
      { id: 4, icon: '📏', label: '运动距离', value: '1,860km', trend: 9, bgColor: 'var(--sky-light)' }
    ],
    trend: [
      { label: '1月', value: 45 },
      { label: '2月', value: 38 },
      { label: '3月', value: 60 },
      { label: '4月', value: 72 },
      { label: '5月', value: 80 },
      { label: '6月', value: 88 },
      { label: '7月', value: 95 },
      { label: '8月', value: 70 },
      { label: '9月', value: 82 },
      { label: '10月', value: 76 },
      { label: '11月', value: 65 },
      { label: '12月', value: 58 }
    ],
    types: [
      { name: '跑步', icon: '🏃‍♀️', percent: 32, color: 'var(--pink)' },
      { name: '骑行', icon: '🚴‍♀️', percent: 22, color: 'var(--lavender)' },
      { name: '游泳', icon: '🏊‍♀️', percent: 18, color: 'var(--sky)' },
      { name: '瑜伽', icon: '🧘‍♀️', percent: 16, color: 'var(--mint)' },
      { name: '健身', icon: '🏋️', percent: 8, color: 'var(--peach)' },
      { name: '其他', icon: '⚡', percent: 4, color: 'var(--yellow)' }
    ]
  }
}

const overviewCards = computed(() => datasetMap[trendPeriod.value].overview)
const trendData = computed(() => datasetMap[trendPeriod.value].trend)
const typeDistribution = computed(() => datasetMap[trendPeriod.value].types)

const weeklyTime = [
  { name: '周一', value: 45, percent: 75 },
  { name: '周二', value: 30, percent: 50 },
  { name: '周三', value: 60, percent: 100 },
  { name: '周四', value: 20, percent: 33 },
  { name: '周五', value: 50, percent: 83 },
  { name: '周六', value: 0, percent: 0 },
  { name: '周日', value: 0, percent: 0 }
]

const goals = [
  { name: '每周运动次数', target: '5次', percent: 80, icon: '🎯', color: 'var(--pink)' },
  { name: '每周运动时长', target: '300分钟', percent: 65, icon: '⏱️', color: 'var(--lavender)' },
  { name: '每日步数', target: '10000步', percent: 90, icon: '👣', color: 'var(--mint)' },
  { name: '每日饮水', target: '2000ml', percent: 75, icon: '💧', color: 'var(--sky)' }
]
</script>

<style lang="scss" scoped>
.analysis-page {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.page-header {
  margin-bottom: 24px;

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

.period-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding: 14px 20px;
  background: var(--surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);

  :deep(.el-radio-button__inner) {
    border: none !important;
    box-shadow: none !important;
    padding: 8px 18px;
    font-weight: 500;
  }

  :deep(.el-radio-button.is-active .el-radio-button__inner) {
    background: linear-gradient(135deg, var(--pink), var(--rose-deep)) !important;
    color: #fff !important;
    box-shadow: 0 4px 12px rgba(255, 107, 157, 0.35) !important;
    border-radius: 10px !important;
  }
}

.period-tip {
  font-size: 13px;
  color: var(--text-muted);
  margin-left: 8px;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.overview-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 24px;
  box-shadow: var(--shadow-card);
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-float);
  }
}

.card-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.card-info {
  flex: 1;
  min-width: 0;
}

.card-value {
  font-family: 'Quicksand', sans-serif;
  font-size: 22px;
  font-weight: 700;
}

.card-label {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 4px;
}

.card-trend {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 8px;

  &.up { background: var(--mint-pale); color: #2ecc71; }
  &.down { background: var(--pink-pale); color: var(--pink); }
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.chart-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 8px;

  h3 {
    font-size: 18px;
    font-weight: 700;
  }
}

.chart-sub {
  font-size: 12px;
  color: var(--text-muted);
  background: var(--pink-pale);
  padding: 4px 10px;
  border-radius: 10px;
}

.trend-chart {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 200px;
  padding: 0 20px;
  animation: chartFade 0.5s ease;
}

@keyframes chartFade {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.trend-bar-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.trend-bar-wrap {
  height: 160px;
  width: 40px;
  display: flex;
  align-items: flex-end;
}

.trend-bar {
  width: 100%;
  background: linear-gradient(to top, var(--pink), #ff9ec0);
  border-radius: 12px 12px 6px 6px;
  transition: height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  min-height: 10px;
}

.trend-value {
  position: absolute;
  top: -28px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  font-weight: 700;
  color: var(--text-secondary);
}

.trend-label {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
}

.type-distribution {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.type-item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.type-info {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 80px;
  flex-shrink: 0;
}

.type-icon {
  font-size: 20px;
}

.type-name {
  font-size: 14px;
  font-weight: 500;
}

.type-bar-wrap {
  flex: 1;
  height: 8px;
  background: var(--bg);
  border-radius: 4px;
  overflow: hidden;
}

.type-bar {
  height: 100%;
  border-radius: 4px;
  transition: width 0.8s ease;
}

.type-percent {
  font-size: 14px;
  font-weight: 600;
  width: 40px;
  text-align: right;
  flex-shrink: 0;
}

.weekly-time {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 200px;
  padding: 0 20px;
}

.weekly-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.weekly-bar-wrap {
  height: 150px;
  width: 32px;
  display: flex;
  align-items: flex-end;
}

.weekly-bar {
  width: 100%;
  background: linear-gradient(to top, var(--lavender), #9b59b6);
  border-radius: 10px 10px 4px 4px;
  transition: height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
  min-height: 4px;
}

.weekly-label {
  font-size: 12px;
  color: var(--text-muted);
}

.weekly-value {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}

.goals-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.goal-item {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.goal-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.goal-icon {
  font-size: 24px;
}

.goal-name {
  font-size: 14px;
  font-weight: 600;
}

.goal-target {
  font-size: 12px;
  color: var(--text-muted);
}
</style>

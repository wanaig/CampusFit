<template>
  <div class="stats-panel">
    <div class="stats-panel-title">📈 今日数据</div>

    <div v-for="stat in stats" :key="stat.id" class="stat-block">
      <div class="stat-block-header">
        <div :class="['stat-block-icon', stat.iconClass]">{{ stat.icon }}</div>
        <span :class="['stat-block-trend', stat.trend > 0 ? 'trend-up' : 'trend-down']">
          {{ stat.trend > 0 ? '↑' : '↓' }} {{ Math.abs(stat.trend) }}%
        </span>
      </div>
      <div class="stat-block-value" :style="{ color: stat.color }">
        {{ stat.current.toLocaleString() }}
      </div>
      <div class="stat-block-label">{{ stat.label }} / 目标 {{ stat.target.toLocaleString() }} {{ stat.unit }}</div>
      <div class="stat-progress">
        <div
          :class="['stat-progress-fill', stat.fillClass]"
          :style="{ width: stat.percent + '%' }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const statsData = ref([
  { id: 'cal', icon: '🔥', iconClass: 'cal', color: 'var(--pink)', current: 0, target: 500, unit: 'kcal', label: '卡路里消耗', trend: 12, fillClass: 'fill-pink' },
  { id: 'time', icon: '⏱️', iconClass: 'time', color: 'var(--lavender)', current: 0, target: 60, unit: '分钟', label: '运动时长', trend: 8, fillClass: 'fill-lavender' },
  { id: 'steps', icon: '👣', iconClass: 'steps', color: 'var(--mint)', current: 0, target: 10000, unit: '步', label: '今日步数', trend: 5, fillClass: 'fill-mint' },
  { id: 'water', icon: '💧', iconClass: 'water', color: 'var(--sky)', current: 0, target: 2000, unit: 'ml', label: '饮水量', trend: -3, fillClass: 'fill-sky' }
])

const targetValues = {
  cal: 320,
  time: 35,
  steps: 6820,
  water: 1500
}

const stats = computed(() => {
  return statsData.value.map(item => ({
    ...item,
    percent: Math.round((item.current / item.target) * 100)
  }))
})

onMounted(() => {
  // Animate numbers
  setTimeout(() => {
    statsData.value.forEach(stat => {
      const target = targetValues[stat.id]
      animateNumber(stat, target)
    })
  }, 500)
})

function animateNumber(stat, target) {
  const duration = 1400
  const startTime = performance.now()

  function tick(currentTime) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const ease = 1 - Math.pow(1 - progress, 3)

    stat.current = Math.round(target * ease)

    if (progress < 1) {
      requestAnimationFrame(tick)
    }
  }

  requestAnimationFrame(tick)
}
</script>

<style lang="scss" scoped>
.stats-panel {
  grid-column: 3 / 4;
  grid-row: 1 / 3;
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);
  animation: slideUp 0.6s ease both 0.25s;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.stats-panel-title {
  font-size: 16px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-block {
  background: var(--bg);
  border-radius: var(--radius);
  padding: 20px;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-soft);
  }
}

.stat-block-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.stat-block-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;

  &.cal { background: var(--pink-pale); }
  &.time { background: var(--lavender-light); }
  &.steps { background: var(--mint-pale); }
  &.water { background: var(--sky-light); }
}

.stat-block-trend {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 8px;

  &.trend-up { background: var(--mint-pale); color: #2ecc71; }
  &.trend-down { background: var(--pink-pale); color: var(--pink); }
}

.stat-block-value {
  font-family: 'Quicksand', sans-serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
}

.stat-block-label {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 4px;
}

.stat-progress {
  margin-top: 12px;
  height: 6px;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 3px;
  overflow: hidden;
}

.stat-progress-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  width: 0;

  &.fill-pink { background: linear-gradient(90deg, var(--pink), var(--rose-deep)); }
  &.fill-lavender { background: linear-gradient(90deg, var(--lavender), #9b59b6); }
  &.fill-mint { background: linear-gradient(90deg, var(--mint), #2ecc71); }
  &.fill-sky { background: linear-gradient(90deg, var(--sky), #3498db); }
}
</style>

<template>
  <div class="weekly-section">
    <div class="section-header">
      <h2>📊 本周运动概览</h2>
      <a class="link" @click="$router.push('/analysis')">查看详情 →</a>
    </div>
    <div class="chart-card">
      <div class="chart-area">
        <div v-for="(item, index) in weekData" :key="index" class="chart-col">
          <div class="chart-bar-wrap">
            <div
              :class="['chart-bar', item.colorClass]"
              :style="{ height: item.height + 'px' }"
            >
              <div v-if="item.value > 0" class="chart-bar-val">{{ item.value }} min</div>
            </div>
          </div>
          <div :class="['chart-col-label', { today: item.isToday }]">{{ item.label }}</div>
        </div>
      </div>
      <div class="chart-footer">
        <div class="chart-footer-item">
          <div class="chart-footer-val" style="color:var(--pink);">{{ totalTime }}h</div>
          <div class="chart-footer-label">总时长</div>
        </div>
        <div class="chart-footer-item">
          <div class="chart-footer-val" style="color:var(--rose-deep);">{{ totalCalories.toLocaleString() }}</div>
          <div class="chart-footer-label">总消耗 kcal</div>
        </div>
        <div class="chart-footer-item">
          <div class="chart-footer-val" style="color:var(--lavender);">{{ completedDays }}/7</div>
          <div class="chart-footer-label">完成天数</div>
        </div>
        <div class="chart-footer-item">
          <div class="chart-footer-val" style="color:var(--mint);">{{ completionRate }}%</div>
          <div class="chart-footer-label">达标率</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const weekData = ref([
  { label: '周一', value: 45, colorClass: 'bar-pink', isToday: false, height: 0 },
  { label: '周二', value: 30, colorClass: 'bar-peach', isToday: false, height: 0 },
  { label: '周三', value: 60, colorClass: 'bar-rose', isToday: false, height: 0 },
  { label: '周四', value: 20, colorClass: 'bar-lavender', isToday: false, height: 0 },
  { label: '周五', value: 50, colorClass: 'bar-pink', isToday: true, height: 0 },
  { label: '周六', value: 0, colorClass: 'bar-sky', isToday: false, height: 0 },
  { label: '周日', value: 0, colorClass: 'bar-mint', isToday: false, height: 0 }
])

const totalTime = computed(() => {
  const total = weekData.value.reduce((sum, item) => sum + item.value, 0)
  return (total / 60).toFixed(1)
})

const totalCalories = computed(() => {
  return weekData.value.reduce((sum, item) => sum + item.value * 8, 0)
})

const completedDays = computed(() => {
  return weekData.value.filter(item => item.value > 0).length
})

const completionRate = computed(() => {
  return Math.round((completedDays.value / 7) * 100)
})

onMounted(() => {
  // Animate bars
  setTimeout(() => {
    weekData.value.forEach((item, index) => {
      setTimeout(() => {
        item.height = item.value > 0 ? Math.max(item.value / 80 * 130, 12) : 10
      }, index * 120)
    })
  }, 800)
})
</script>

<style lang="scss" scoped>
.weekly-section {
  grid-column: 1 / 3;
  animation: slideUp 0.6s ease both 0.35s;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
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

.chart-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);
}

.chart-area {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 160px;
  padding: 0 12px;
  gap: 16px;
}

.chart-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.chart-bar-wrap {
  height: 130px;
  width: 40px;
  display: flex;
  align-items: flex-end;
}

.chart-bar {
  width: 100%;
  border-radius: 12px 12px 6px 6px;
  min-height: 10px;
  cursor: pointer;
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;

  &:hover {
    filter: brightness(1.1);
    transform: scaleY(1.04);
    transform-origin: bottom;
  }

  &.bar-pink { background: linear-gradient(to top, var(--pink), #ff9ec0); }
  &.bar-rose { background: linear-gradient(to top, var(--rose), #f9b0cc); }
  &.bar-peach { background: linear-gradient(to top, var(--peach), #ffd4d4); }
  &.bar-lavender { background: linear-gradient(to top, var(--lavender), #ddd0ff); }
  &.bar-mint { background: linear-gradient(to top, var(--mint), #a8edd9); }
  &.bar-sky { background: linear-gradient(to top, var(--sky), #b5d9f7); }
}

.chart-bar-val {
  position: absolute;
  top: -22px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  white-space: nowrap;
}

.chart-col-label {
  font-size: 13px;
  color: var(--text-muted);
  font-weight: 500;

  &.today { color: var(--pink); font-weight: 700; }
}

.chart-footer {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #f5f0f2;
}

.chart-footer-item {
  text-align: center;
}

.chart-footer-val {
  font-family: 'Quicksand', sans-serif;
  font-size: 22px;
  font-weight: 700;
}

.chart-footer-label {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 2px;
}
</style>

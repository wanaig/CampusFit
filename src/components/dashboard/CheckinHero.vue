<template>
  <div class="checkin-hero">
    <div class="hero-content">
      <div class="hero-left">
        <h2>今日运动打卡 🌟</h2>
        <p>
          坚持运动第 <strong style="color:#fff;font-size:20px;">{{ streakDays }}</strong> 天，距离目标还差 {{ remainDays }} 天<br />
          你已经超过了 <strong style="color:#fff;">{{ exceedPercent }}%</strong> 的同学！
        </p>
        <div class="streak-row">
          <div
            v-for="(day, index) in weekDays"
            :key="index"
            :class="['streak-day', { active: day.checked, today: day.isToday }]"
            :style="{ animationDelay: `${index * 0.05 + 0.05}s` }"
          >
            <span class="day-label">{{ day.label }}</span>
            {{ day.checked ? '✓' : '·' }}
          </div>
        </div>
      </div>
      <div class="hero-right">
        <div style="position:relative">
          <div class="btn-ring"></div>
          <button
            :class="['checkin-circle-btn', { checked: isChecked }]"
            @click="handleCheckin"
          >
            {{ isChecked ? '✅' : '✨' }}
            <span>{{ isChecked ? '已打卡' : '打卡' }}</span>
          </button>
        </div>
        <div class="hero-streak-text">已连续打卡 <strong>{{ streakDays }}</strong> 天</div>
      </div>
    </div>
    <div class="confetti-box" v-if="showConfetti"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const isChecked = ref(false)
const showConfetti = ref(false)
const streakDays = ref(18)
const remainDays = ref(2)
const exceedPercent = ref(82)

const weekDays = computed(() => {
  const labels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  const today = new Date().getDay()
  const todayIndex = today === 0 ? 6 : today - 1

  return labels.map((label, index) => ({
    label,
    checked: index <= todayIndex && isChecked.value,
    isToday: index === todayIndex
  }))
})

const handleCheckin = () => {
  if (isChecked.value) return
  isChecked.value = true
  showConfetti.value = true
  streakDays.value++
  ElMessage.success('打卡成功！')

  setTimeout(() => {
    showConfetti.value = false
  }, 2500)
}
</script>

<style lang="scss" scoped>
.checkin-hero {
  grid-column: 1 / 3;
  background: linear-gradient(135deg, var(--pink) 0%, var(--rose-deep) 50%, #d63384 100%);
  border-radius: var(--radius-xl);
  padding: 36px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 16px 48px rgba(255, 107, 157, 0.3);
  animation: slideUp 0.6s ease both 0.15s;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 24px 60px rgba(255, 107, 157, 0.4);
  }

  &::before {
    content: '';
    position: absolute;
    top: -60px;
    right: -40px;
    width: 220px;
    height: 220px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 50%;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -50px;
    left: 30%;
    width: 160px;
    height: 160px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 50%;
  }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero-content {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hero-left {
  h2 {
    color: #fff;
    font-size: 26px;
    font-weight: 800;
    margin-bottom: 8px;
  }

  p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 14px;
    margin-bottom: 24px;
    line-height: 1.6;
  }
}

.streak-row {
  display: flex;
  gap: 8px;
}

.streak-day {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
  transition: all 0.3s ease;

  .day-label { font-size: 9px; opacity: 0.7; }

  &.active {
    background: rgba(255, 255, 255, 0.95);
    color: var(--pink);
    font-weight: 700;
    animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;

    .day-label { color: var(--text-muted); opacity: 1; }
  }

  &.today {
    box-shadow: 0 0 0 2.5px rgba(255, 255, 255, 0.8), 0 4px 16px rgba(0, 0, 0, 0.15);
  }
}

@keyframes popIn {
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.hero-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 2;
}

.checkin-circle-btn {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: #fff;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 36px;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.15);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  z-index: 2;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
  }

  &:active { transform: scale(0.95); }

  span {
    font-size: 13px;
    font-weight: 700;
    color: var(--pink);
    margin-top: 2px;
  }

  &.checked {
    background: linear-gradient(135deg, #fff5f8, #fff);

    span { color: var(--mint); }
  }
}

.btn-ring {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 2.5px dashed rgba(255, 255, 255, 0.4);
  animation: spinRing 20s linear infinite;
}

@keyframes spinRing {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.hero-streak-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);

  strong {
    color: #fff;
    font-size: 16px;
  }
}

.confetti-box {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1000;
}
</style>

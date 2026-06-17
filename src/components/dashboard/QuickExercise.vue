<template>
  <div class="quick-exercise">
    <div class="section-header">
      <h2>🎯 快速运动</h2>
    </div>
    <div class="exercise-cards">
      <div
        v-for="exercise in exercises"
        :key="exercise.id"
        :class="['ex-card', { active: selected === exercise.id }]"
        @click="selectExercise(exercise.id)"
      >
        <span class="ex-emoji">{{ exercise.icon }}</span>
        <span class="ex-name">{{ exercise.name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const selected = ref(null)

const exercises = [
  { id: 'run', icon: '🏃‍♀️', name: '跑步' },
  { id: 'ride', icon: '🚴‍♀️', name: '骑行' },
  { id: 'yoga', icon: '🧘‍♀️', name: '瑜伽' },
  { id: 'swim', icon: '🏊‍♀️', name: '游泳' },
  { id: 'dance', icon: '💃', name: '舞蹈' },
  { id: 'jump', icon: '🤸‍♀️', name: '跳绳' }
]

const selectExercise = (id) => {
  selected.value = id
  // Could navigate to checkin page with exercise type
  // router.push({ path: '/checkin', query: { type: id } })
}
</script>

<style lang="scss" scoped>
.quick-exercise {
  grid-column: 3 / 4;
  animation: slideUp 0.6s ease both 0.4s;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.section-header {
  margin-bottom: 16px;

  h2 {
    font-size: 18px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

.exercise-cards {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 24px;
  box-shadow: var(--shadow-card);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.ex-card {
  background: var(--bg);
  border-radius: var(--radius);
  padding: 16px 10px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    border-color: var(--pink-light);
    background: var(--pink-pale);
    transform: translateY(-2px);

    .ex-emoji {
      transform: scale(1.2) rotate(-8deg);
    }
  }

  &:active { transform: scale(0.96); }

  &.active {
    border-color: var(--pink-light);
    background: var(--pink-pale);
  }

  .ex-emoji {
    font-size: 28px;
    display: block;
    margin-bottom: 6px;
    transition: transform 0.3s ease;
  }

  .ex-name {
    font-size: 12px;
    font-weight: 500;
    color: var(--text-secondary);
  }
}
</style>

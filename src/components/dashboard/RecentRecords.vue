<template>
  <div class="records-panel">
    <div class="section-header">
      <h2>📋 近期记录</h2>
      <a class="link" @click="$router.push('/checkin')">全部</a>
    </div>
    <div v-for="record in records" :key="record.id" class="rec-card">
      <div :class="['rec-icon', record.typeClass]">{{ record.icon }}</div>
      <div class="rec-info">
        <h4>{{ record.title }}</h4>
        <div class="rec-meta">
          <span>{{ record.time }}</span>
          <span>{{ record.duration }}</span>
          <span v-if="record.distance">{{ record.distance }}</span>
        </div>
      </div>
      <div class="rec-kcal">{{ record.calories }} <span>kcal</span></div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const records = ref([
  {
    id: 1,
    title: '晨跑 · 校园绿道',
    time: '今天 07:30',
    duration: '35 min',
    distance: '4.2 km',
    calories: 320,
    icon: '🏃‍♀️',
    typeClass: 'run'
  },
  {
    id: 2,
    title: '篮球 · 体育馆A',
    time: '昨天 16:00',
    duration: '60 min',
    distance: null,
    calories: 480,
    icon: '⚽',
    typeClass: 'ball'
  },
  {
    id: 3,
    title: '瑜伽拉伸 · 宿舍',
    time: '昨天 21:00',
    duration: '20 min',
    distance: null,
    calories: 85,
    icon: '🧘‍♀️',
    typeClass: 'yoga'
  },
  {
    id: 4,
    title: '游泳 · 校游泳馆',
    time: '前天 15:30',
    duration: '45 min',
    distance: null,
    calories: 390,
    icon: '🏊‍♀️',
    typeClass: 'swim'
  }
])
</script>

<style lang="scss" scoped>
.records-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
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

.rec-card {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: var(--shadow-card);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(6px);
    box-shadow: var(--shadow-float);
  }
}

.rec-icon {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;

  &.run { background: var(--pink-pale); }
  &.swim { background: var(--sky-light); }
  &.ball { background: var(--yellow-pale); }
  &.yoga { background: var(--lavender-light); }
}

.rec-info {
  flex: 1;

  h4 { font-size: 13px; font-weight: 600; margin-bottom: 3px; }
}

.rec-meta {
  font-size: 11px;
  color: var(--text-muted);
  display: flex;
  gap: 10px;
}

.rec-kcal {
  font-family: 'Quicksand', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: var(--pink);
  white-space: nowrap;

  span { font-size: 11px; color: var(--text-muted); font-weight: 400; }
}
</style>

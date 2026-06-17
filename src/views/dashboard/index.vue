<template>
  <div class="dashboard-grid">
    <CheckinHero />
    <StatsPanel />
    <WeeklyChart />
    <QuickExercise />
    <div class="bottom-row">
      <HealthTips />
      <Leaderboard />
      <RecentRecords />
    </div>
  </div>
</template>

<script setup>
import CheckinHero from '@/components/dashboard/CheckinHero.vue'
import StatsPanel from '@/components/dashboard/StatsPanel.vue'
import WeeklyChart from '@/components/dashboard/WeeklyChart.vue'
import QuickExercise from '@/components/dashboard/QuickExercise.vue'
import HealthTips from '@/components/dashboard/HealthTips.vue'
import Leaderboard from '@/components/dashboard/Leaderboard.vue'
import RecentRecords from '@/components/dashboard/RecentRecords.vue'
</script>

<style lang="scss" scoped>
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: auto auto auto auto;
  gap: 24px;
}

.bottom-row {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 24px;
  animation: slideUp 0.6s ease both 0.5s;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

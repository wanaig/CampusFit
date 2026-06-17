<template>
  <div class="layout">
    <Sidebar />
    <main class="main">
      <TopBar />
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Sidebar from '@/components/Sidebar.vue'
import TopBar from '@/components/TopBar.vue'
</script>

<style lang="scss" scoped>
.layout {
  display: flex;
  align-items: flex-start;
  min-height: 100vh;
  position: relative;
  z-index: 1;
}

.main {
  flex: 1;
  min-width: 0;
  padding: 32px 40px;
  animation: fadeIn 0.5s ease both 0.1s;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>

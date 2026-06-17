<template>
  <div class="tip-panel">
    <span class="tip-panel-tag">💡 今日贴士</span>
    <h3>{{ tip.title }}</h3>
    <p>{{ tip.content }}</p>
    <div class="tip-emoji">{{ tip.icon }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const tips = [
  { title: '运动后不要立即坐下', content: '运动结束后建议进行 5-10 分钟的缓和运动，如慢走或拉伸，帮助心率逐渐恢复正常，减少乳酸堆积哦～', icon: '🧘‍♀️' },
  { title: '保持充足的水分摄入', content: '运动前、中、后都要适量饮水。建议每15-20分钟补充150-200ml水分，避免脱水影响运动表现。', icon: '💧' },
  { title: '热身很重要', content: '运动前进行5-10分钟的热身活动，可以有效预防运动损伤，提高运动效果。', icon: '🔥' },
  { title: '合理安排运动时间', content: '建议每次运动30-60分钟，每周3-5次。过度运动反而会对身体造成负担。', icon: '⏰' },
  { title: '注意运动后的营养补充', content: '运动后30分钟内补充蛋白质和碳水化合物，有助于肌肉恢复和能量补充。', icon: '🥗' }
]

const tip = ref(tips[0])

onMounted(() => {
  const randomIndex = Math.floor(Math.random() * tips.length)
  tip.value = tips[randomIndex]
})
</script>

<style lang="scss" scoped>
.tip-panel {
  background: linear-gradient(135deg, var(--lavender-light), #f8f0ff);
  border-radius: var(--radius-xl);
  padding: 28px;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: -30px;
    right: -20px;
    width: 100px;
    height: 100px;
    background: rgba(201, 177, 255, 0.2);
    border-radius: 50%;
  }
}

.tip-panel-tag {
  display: inline-block;
  background: var(--lavender);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 14px;
}

.tip-panel {
  h3 {
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 10px;
    position: relative;
    z-index: 1;
  }

  p {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.7;
    position: relative;
    z-index: 1;
  }

  .tip-emoji {
    position: absolute;
    bottom: 16px;
    right: 20px;
    font-size: 48px;
    opacity: 0.15;
  }
}
</style>

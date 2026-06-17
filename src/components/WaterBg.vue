<template>
  <div class="water-bg">
    <img :src="bgImage" alt="background" class="bg-image" />
    <div class="bg-overlay"></div>

    <!-- SVG 水波纹滤镜 -->
    <svg class="ripple-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="water-distort" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.018"
            numOctaves="2"
            seed="3"
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              dur="14s"
              values="0.012 0.018; 0.018 0.012; 0.012 0.022; 0.012 0.018"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="38"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>

    <!-- 水波扭曲层 -->
    <div class="ripple-layer" :style="{ filter: 'url(#water-distort)' }"></div>

    <!-- 漂浮水滴 -->
    <div class="droplet-layer">
      <span
        v-for="(d, i) in droplets"
        :key="i"
        class="droplet"
        :style="{
          left: d.left + '%',
          width: d.size + 'px',
          height: d.size + 'px',
          animationDelay: d.delay + 's',
          animationDuration: d.duration + 's',
          opacity: d.opacity
        }"
      ></span>
    </div>

    <!-- 底部波纹 -->
    <svg
      class="wave-bottom"
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        :d="wavePath1"
        fill="rgba(255,255,255,0.18)"
      >
        <animate
          attributeName="d"
          dur="9s"
          repeatCount="indefinite"
          :values="`${wavePath1};${wavePath1Alt};${wavePath1}`"
        />
      </path>
      <path
        :d="wavePath2"
        fill="rgba(255,255,255,0.28)"
      >
        <animate
          attributeName="d"
          dur="11s"
          repeatCount="indefinite"
          :values="`${wavePath2};${wavePath2Alt};${wavePath2}`"
        />
      </path>
    </svg>

    <!-- 高光颗粒 -->
    <div class="sparkles">
      <span
        v-for="(s, i) in sparkles"
        :key="`s${i}`"
        class="sparkle"
        :style="{
          left: s.left + '%',
          top: s.top + '%',
          animationDelay: s.delay + 's',
          animationDuration: s.duration + 's'
        }"
      ></span>
    </div>
  </div>
</template>

<script setup>
import bgImage from '@/assets/login-bg.jpg'

const droplets = Array.from({ length: 18 }, (_, i) => ({
  left: Math.random() * 100,
  size: 6 + Math.random() * 22,
  delay: -Math.random() * 12,
  duration: 10 + Math.random() * 10,
  opacity: 0.18 + Math.random() * 0.35
}))

const sparkles = Array.from({ length: 14 }, () => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  delay: -Math.random() * 6,
  duration: 2.5 + Math.random() * 3
}))

const wavePath1 =
  'M0,100 C240,160 480,40 720,90 C960,140 1200,60 1440,110 L1440,200 L0,200 Z'
const wavePath1Alt =
  'M0,120 C240,60 480,150 720,80 C960,30 1200,150 1440,90 L1440,200 L0,200 Z'
const wavePath2 =
  'M0,140 C240,90 480,180 720,130 C960,90 1200,170 1440,120 L1440,200 L0,200 Z'
const wavePath2Alt =
  'M0,100 C240,160 480,80 720,140 C960,180 1200,90 1440,150 L1440,200 L0,200 Z'
</script>

<style lang="scss" scoped>
.water-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.bg-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(10px) brightness(0.5) saturate(1.2);
  transform: scale(1.1);
}

.bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(244, 114, 182, 0.45) 0%,
    rgba(125, 222, 193, 0.35) 50%,
    rgba(201, 177, 255, 0.45) 100%
  );
}

.ripple-svg {
  position: absolute;
  width: 0;
  height: 0;
  pointer-events: none;
}

.ripple-layer {
  position: absolute;
  inset: -8%;
  background:
    radial-gradient(ellipse at 20% 30%, rgba(255, 255, 255, 0.18) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 60%, rgba(255, 255, 255, 0.14) 0%, transparent 55%),
    radial-gradient(ellipse at 50% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 60%);
  mix-blend-mode: screen;
  animation: rippleShift 18s ease-in-out infinite;
  pointer-events: none;
}

@keyframes rippleShift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(20px, -16px) scale(1.04); }
  66% { transform: translate(-16px, 12px) scale(0.97); }
}

.droplet-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.droplet {
  position: absolute;
  bottom: -40px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 30% 30%,
    rgba(255, 255, 255, 0.85) 0%,
    rgba(255, 255, 255, 0.4) 35%,
    rgba(255, 255, 255, 0.15) 70%,
    rgba(255, 255, 255, 0) 100%
  );
  box-shadow:
    inset -2px -3px 6px rgba(255, 255, 255, 0.4),
    inset 2px 3px 6px rgba(174, 199, 240, 0.25);
  animation-name: floatUp;
  animation-iteration-count: infinite;
  animation-timing-function: ease-in-out;
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}

.droplet::after {
  content: '';
  position: absolute;
  top: 18%;
  left: 22%;
  width: 26%;
  height: 26%;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 50%;
  filter: blur(1px);
}

@keyframes floatUp {
  0% {
    transform: translateY(0) translateX(0) scale(0.6);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  50% {
    transform: translateY(-50vh) translateX(30px) scale(1);
  }
  90% {
    opacity: 0.9;
  }
  100% {
    transform: translateY(-110vh) translateX(-20px) scale(0.4);
    opacity: 0;
  }
}

.wave-bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 180px;
  pointer-events: none;
}

.sparkles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.sparkle {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 0 8px rgba(255, 255, 255, 0.8);
  animation: sparkleAnim 3s ease-in-out infinite;
}

@keyframes sparkleAnim {
  0%, 100% { opacity: 0; transform: scale(0.5); }
  50% { opacity: 1; transform: scale(1.4); }
}
</style>

<template>
  <div class="settings-page">
    <div class="page-header">
      <h1>⚙️ 系统设置</h1>
      <p>个性化你的运动健康管理系统</p>
    </div>

    <div class="settings-grid">
      <!-- 个人信息 -->
      <div class="settings-card">
        <h3>👤 个人信息</h3>
        <div class="profile-section">
          <div class="avatar-upload">
            <div class="avatar">🌸</div>
            <el-button size="small">更换头像</el-button>
          </div>
          <el-form :model="profileForm" label-width="80px">
            <el-form-item label="昵称">
              <el-input v-model="profileForm.nickname" />
            </el-form-item>
            <el-form-item label="性别">
              <el-radio-group v-model="profileForm.gender">
                <el-radio label="male">男</el-radio>
                <el-radio label="female">女</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="生日">
              <el-date-picker v-model="profileForm.birthday" type="date" placeholder="选择日期" />
            </el-form-item>
            <el-form-item label="院系">
              <el-input v-model="profileForm.department" />
            </el-form-item>
            <el-form-item label="签名">
              <el-input v-model="profileForm.bio" type="textarea" :rows="2" />
            </el-form-item>
            <el-button type="primary" class="save-btn">保存修改</el-button>
          </el-form>
        </div>
      </div>

      <!-- 运动目标 -->
      <div class="settings-card">
        <h3>🎯 运动目标</h3>
        <div class="goals-section">
          <div class="goal-item">
            <div class="goal-info">
              <span class="goal-icon">🏃</span>
              <div>
                <div class="goal-name">每日步数目标</div>
                <div class="goal-desc">建议8000-12000步</div>
              </div>
            </div>
            <el-input-number v-model="goals.steps" :min="1000" :max="30000" :step="1000" />
          </div>
          <div class="goal-item">
            <div class="goal-info">
              <span class="goal-icon">⏱️</span>
              <div>
                <div class="goal-name">每日运动时长</div>
                <div class="goal-desc">建议30-60分钟</div>
              </div>
            </div>
            <el-input-number v-model="goals.duration" :min="10" :max="180" :step="10" />
          </div>
          <div class="goal-item">
            <div class="goal-info">
              <span class="goal-icon">🔥</span>
              <div>
                <div class="goal-name">每日消耗热量</div>
                <div class="goal-desc">建议300-500kcal</div>
              </div>
            </div>
            <el-input-number v-model="goals.calories" :min="100" :max="1000" :step="50" />
          </div>
          <div class="goal-item">
            <div class="goal-info">
              <span class="goal-icon">💧</span>
              <div>
                <div class="goal-name">每日饮水量</div>
                <div class="goal-desc">建议1500-2500ml</div>
              </div>
            </div>
            <el-input-number v-model="goals.water" :min="500" :max="4000" :step="250" />
          </div>
        </div>
      </div>

      <!-- 通知设置 -->
      <div class="settings-card">
        <h3>🔔 通知设置</h3>
        <div class="notification-section">
          <div class="notification-item">
            <div class="notification-info">
              <div class="notification-name">运动提醒</div>
              <div class="notification-desc">每日定时提醒你运动</div>
            </div>
            <el-switch v-model="notifications.exercise" />
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <div class="notification-name">饮水提醒</div>
              <div class="notification-desc">每2小时提醒你喝水</div>
            </div>
            <el-switch v-model="notifications.water" />
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <div class="notification-name">社区消息</div>
              <div class="notification-desc">有人评论或点赞时通知</div>
            </div>
            <el-switch v-model="notifications.social" />
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <div class="notification-name">挑战通知</div>
              <div class="notification-desc">挑战进度和结果通知</div>
            </div>
            <el-switch v-model="notifications.challenge" />
          </div>
        </div>
      </div>

      <!-- 隐私设置 -->
      <div class="settings-card">
        <h3>🔒 隐私设置</h3>
        <div class="privacy-section">
          <div class="privacy-item">
            <div class="privacy-info">
              <div class="privacy-name">公开运动记录</div>
              <div class="privacy-desc">其他用户可以看到你的运动记录</div>
            </div>
            <el-switch v-model="privacy.publicRecords" />
          </div>
          <div class="privacy-item">
            <div class="privacy-info">
              <div class="privacy-name">显示在排行榜</div>
              <div class="privacy-desc">你的成绩会出现在排行榜中</div>
            </div>
            <el-switch v-model="privacy.showInRanking" />
          </div>
          <div class="privacy-item">
            <div class="privacy-info">
              <div class="privacy-name">允许社区互动</div>
              <div class="privacy-desc">其他用户可以评论你的动态</div>
            </div>
            <el-switch v-model="privacy.allowInteraction" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const profileForm = reactive({
  nickname: '林小萌',
  gender: 'female',
  birthday: '2003-06-15',
  department: '文学院',
  bio: '热爱运动，享受生活～'
})

const goals = reactive({
  steps: 10000,
  duration: 60,
  calories: 400,
  water: 2000
})

const notifications = reactive({
  exercise: true,
  water: true,
  social: true,
  challenge: false
})

const privacy = reactive({
  publicRecords: true,
  showInRanking: true,
  allowInteraction: true
})
</script>

<style lang="scss" scoped>
.settings-page {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.page-header {
  margin-bottom: 32px;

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

.settings-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.settings-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);

  h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 24px;
  }
}

.profile-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.avatar-upload {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--pink-light), var(--lavender-light));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
}

.save-btn {
  width: 100%;
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;
}

.goals-section, .notification-section, .privacy-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.goal-item, .notification-item, .privacy-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: var(--bg);
  border-radius: var(--radius);
}

.goal-info, .notification-info, .privacy-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.goal-icon {
  font-size: 24px;
}

.goal-name, .notification-name, .privacy-name {
  font-size: 14px;
  font-weight: 600;
}

.goal-desc, .notification-desc, .privacy-desc {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 2px;
}
</style>

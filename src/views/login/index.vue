<template>
  <div class="login-container">
    <div class="login-bg">
      <img src="@/assets/login-bg.jpg" alt="background" class="bg-image" />
      <div class="bg-overlay"></div>
    </div>

    <div class="login-wrapper">
      <div class="login-left">
        <div class="left-content">
          <div class="brand-icon">
            <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="55" stroke="rgba(255,255,255,0.3)" stroke-width="2" fill="rgba(255,255,255,0.1)"/>
              <path d="M35 70 L50 45 L62 62 L85 35" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="35" cy="70" r="5" fill="#fda4af"/>
              <circle cx="85" cy="35" r="5" fill="#fff"/>
              <path d="M30 85 L90 85" stroke="rgba(255,255,255,0.6)" stroke-width="2" stroke-linecap="round"/>
              <path d="M42 80 L42 90" stroke="#fda4af" stroke-width="2" stroke-linecap="round"/>
              <path d="M60 80 L60 90" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
              <path d="M78 80 L78 90" stroke="#fda4af" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h1 class="brand-title">运动健康管理系统</h1>
          <p class="brand-desc">Sports Health Management System</p>
          <div class="feature-list">
            <div class="feature-item">
              <div class="feature-icon">🏃</div>
              <div class="feature-text">
                <h4>运动打卡</h4>
                <p>智能定位打卡，运动数据实时追踪</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">📊</div>
              <div class="feature-text">
                <h4>数据分析</h4>
                <p>可视化图表，全面掌握运动情况</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">🏆</div>
              <div class="feature-text">
                <h4>积分排行</h4>
                <p>激励机制，培养运动习惯</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="login-right">
        <div class="login-card">
          <div class="card-header">
            <h2>欢迎登录</h2>
            <p>请选择您的身份登录系统</p>
          </div>

          <div class="role-tabs">
            <div
              v-for="role in roles"
              :key="role.value"
              :class="['role-tab', { active: loginForm.role === role.value }]"
              @click="loginForm.role = role.value"
            >
              <div class="role-icon" :style="{ background: role.color }">
                <el-icon :size="20"><component :is="role.icon" /></el-icon>
              </div>
              <div class="role-info">
                <span class="role-name">{{ role.label }}</span>
                <span class="role-desc">{{ role.desc }}</span>
              </div>
            </div>
          </div>

          <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" class="login-form">
            <el-form-item prop="username">
              <el-input
                v-model="loginForm.username"
                placeholder="请输入用户名/学号/工号"
                size="large"
                :prefix-icon="User"
              />
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                v-model="loginForm.password"
                type="password"
                placeholder="请输入密码"
                size="large"
                :prefix-icon="Lock"
                show-password
                @keyup.enter="handleLogin"
              />
            </el-form-item>
            <div class="form-options">
              <el-checkbox v-model="loginForm.remember">记住密码</el-checkbox>
              <a href="javascript:;" class="forgot-link">忘记密码?</a>
            </div>
            <el-form-item>
              <el-button
                class="login-btn"
                size="large"
                :loading="loading"
                @click="handleLogin"
              >
                <span v-if="!loading">登 录</span>
              </el-button>
            </el-form-item>
          </el-form>

          <div class="card-footer">
            <span>© {{ new Date().getFullYear() }} 运动健康管理系统</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/store/user'
import { User, Lock } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const loginFormRef = ref(null)
const loading = ref(false)

const roles = [
  { value: 'student', label: '学生', desc: 'Student', icon: 'Avatar', color: 'linear-gradient(135deg, #fda4af, #fb7185)' },
  { value: 'teacher', label: '教师', desc: 'Teacher', icon: 'UserFilled', color: 'linear-gradient(135deg, #f9a8d4, #f472b6)' },
  { value: 'admin', label: '管理员', desc: 'Admin', icon: 'Setting', color: 'linear-gradient(135deg, #c084fc, #a855f7)' }
]

const loginForm = reactive({
  username: '',
  password: '',
  role: 'student',
  remember: false
})

const loginRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不少于6位', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  try {
    await loginFormRef.value.validate()
  } catch {
    return
  }
  loading.value = true
  try {
    await userStore.login(loginForm)
    ElMessage.success('登录成功')
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (err) {
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-container {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;

  .bg-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: blur(10px) brightness(0.5) saturate(1.2);
    transform: scale(1.1);
  }

  .bg-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      135deg,
      rgba(244, 114, 182, 0.4) 0%,
      rgba(251, 113, 133, 0.3) 50%,
      rgba(253, 164, 175, 0.4) 100%
    );
  }
}

.login-wrapper {
  display: flex;
  width: 900px;
  min-height: 520px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 80px rgba(244, 114, 182, 0.3);
  backdrop-filter: blur(20px);
  position: relative;
  z-index: 1;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #f472b6 0%, #fb7185 50%, #fda4af 100%);
  padding: 50px 40px;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }

  .left-content {
    position: relative;
    z-index: 1;
    color: #fff;
  }

  .brand-icon {
    width: 80px;
    height: 80px;
    margin-bottom: 24px;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  .brand-title {
    font-size: 28px;
    font-weight: 700;
    margin: 0 0 8px;
    letter-spacing: 1px;
  }

  .brand-desc {
    font-size: 13px;
    opacity: 0.85;
    margin: 0 0 40px;
    letter-spacing: 0.5px;
  }

  .feature-list {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .feature-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;

    .feature-icon {
      width: 48px;
      height: 48px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      flex-shrink: 0;
      backdrop-filter: blur(4px);
    }

    .feature-text {
      h4 {
        font-size: 16px;
        font-weight: 600;
        margin: 0 0 4px;
      }

      p {
        font-size: 13px;
        opacity: 0.85;
        margin: 0;
        line-height: 1.5;
      }
    }
  }
}

.login-right {
  width: 420px;
  padding: 50px 40px;
  display: flex;
  align-items: center;
  background: #fff;
}

.login-card {
  width: 100%;

  .card-header {
    text-align: center;
    margin-bottom: 28px;

    h2 {
      font-size: 24px;
      font-weight: 700;
      color: #be185d;
      margin: 0 0 8px;
    }

    p {
      font-size: 14px;
      color: #f9a8d4;
      margin: 0;
    }
  }
}

.role-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
}

.role-tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  border: 2px solid #fce7f3;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #fbcfe8;
    transform: translateY(-2px);
    background: #fff5f7;
  }

  &.active {
    border-color: #f472b6;
    background: linear-gradient(135deg, #fdf2f8, #fce7f3);

    .role-icon {
      transform: scale(1.1);
      box-shadow: 0 4px 15px rgba(244, 114, 182, 0.4);
    }

    .role-name {
      color: #be185d;
    }
  }

  .role-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    transition: all 0.3s ease;
  }

  .role-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;

    .role-name {
      font-size: 14px;
      font-weight: 600;
      color: #4a5568;
      transition: color 0.3s;
    }

    .role-desc {
      font-size: 11px;
      color: #cbd5e1;
    }
  }
}

.login-form {
  .el-input {
    :deep(.el-input__wrapper) {
      border-radius: 10px;
      padding: 4px 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

      &:hover {
        box-shadow: 0 2px 12px rgba(244, 114, 182, 0.2);
      }

      &.is-focus {
        box-shadow: 0 2px 12px rgba(244, 114, 182, 0.35);
      }
    }
  }

  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .forgot-link {
      font-size: 13px;
      color: #f472b6;
      text-decoration: none;

      &:hover {
        color: #ec4899;
        text-decoration: underline;
      }
    }
  }

  .login-btn {
    width: 100%;
    height: 48px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 10px;
    background: linear-gradient(135deg, #f472b6, #ec4899);
    color: #fff;
    border: none;
    letter-spacing: 4px;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(244, 114, 182, 0.45);
      background: linear-gradient(135deg, #ec4899, #db2777);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

.card-footer {
  text-align: center;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #fce7f3;

  span {
    font-size: 12px;
    color: #cbd5e1;
  }
}

@media (max-width: 900px) {
  .login-wrapper {
    flex-direction: column;
    width: 90%;
    max-width: 420px;
    min-height: auto;
  }

  .login-left {
    display: none;
  }

  .login-right {
    width: 100%;
    padding: 40px 30px;
  }
}
</style>

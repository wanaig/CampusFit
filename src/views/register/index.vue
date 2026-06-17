<template>
  <div class="register-container">
    <WaterBg />

    <div class="register-wrapper">
      <div class="register-left">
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
          <h1 class="brand-title">加入运动健康</h1>
          <p class="brand-desc">Join the Sports Health Community</p>
          <div class="feature-list">
            <div class="feature-item">
              <div class="feature-icon">🌊</div>
              <div class="feature-text">
                <h4>立即注册</h4>
                <p>30 秒完成账号创建,开启健康之旅</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">🏅</div>
              <div class="feature-text">
                <h4>运动激励</h4>
                <p>积分体系、排行榜,让运动更有动力</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">🤝</div>
              <div class="feature-text">
                <h4>社区互动</h4>
                <p>结识志同道合的伙伴,一起坚持</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="register-right">
        <div class="register-card">
          <div class="card-header">
            <h2>创建账号</h2>
            <p>填写以下信息,加入我们</p>
          </div>

          <div class="role-tabs">
            <div
              v-for="role in roles"
              :key="role.value"
              :class="['role-tab', { active: registerForm.role === role.value }]"
              @click="registerForm.role = role.value"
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

          <el-form
            ref="registerFormRef"
            :model="registerForm"
            :rules="registerRules"
            class="register-form"
            label-position="top"
          >
            <el-form-item prop="username" label="用户名">
              <el-input
                v-model="registerForm.username"
                placeholder="请输入用户名 (3-20 字符)"
                size="large"
                :prefix-icon="User"
                maxlength="20"
                show-word-limit
              />
            </el-form-item>

            <el-form-item prop="realName" label="真实姓名">
              <el-input
                v-model="registerForm.realName"
                placeholder="请输入真实姓名"
                size="large"
                :prefix-icon="Avatar"
                maxlength="20"
              />
            </el-form-item>

            <div class="form-row">
              <el-form-item prop="password" label="密码" class="form-col">
                <el-input
                  v-model="registerForm.password"
                  type="password"
                  placeholder="至少 6 位"
                  size="large"
                  :prefix-icon="Lock"
                  show-password
                />
              </el-form-item>
              <el-form-item prop="confirmPassword" label="确认密码" class="form-col">
                <el-input
                  v-model="registerForm.confirmPassword"
                  type="password"
                  placeholder="再次输入密码"
                  size="large"
                  :prefix-icon="Lock"
                  show-password
                />
              </el-form-item>
            </div>

            <el-form-item prop="phone" label="手机号">
              <el-input
                v-model="registerForm.phone"
                placeholder="请输入手机号"
                size="large"
                :prefix-icon="Phone"
                maxlength="11"
              />
            </el-form-item>

            <el-form-item prop="email" label="邮箱 (选填)">
              <el-input
                v-model="registerForm.email"
                placeholder="请输入邮箱地址"
                size="large"
                :prefix-icon="Message"
              />
            </el-form-item>

            <el-form-item prop="agreement">
              <el-checkbox v-model="registerForm.agreement">
                我已阅读并同意
                <a href="javascript:;" @click.stop>《用户协议》</a>
                和
                <a href="javascript:;" @click.stop>《隐私政策》</a>
              </el-checkbox>
            </el-form-item>

            <el-form-item>
              <el-button
                class="register-btn"
                size="large"
                :loading="loading"
                @click="handleRegister"
              >
                <span v-if="!loading">注 册</span>
              </el-button>
            </el-form-item>
          </el-form>

          <div class="card-footer">
            <span>已有账号?</span>
            <router-link to="/login" class="login-link">立即登录</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'
import {
  User,
  Lock,
  Avatar,
  Phone,
  Message
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { register } from '@/api/user'
import WaterBg from '@/components/WaterBg.vue'

const router = useRouter()
const userStore = useUserStore()

const registerFormRef = ref(null)
const loading = ref(false)

const roles = [
  { value: 'student', label: '学生', desc: 'Student', icon: 'Avatar', color: 'linear-gradient(135deg, #fda4af, #fb7185)' },
  { value: 'teacher', label: '教师', desc: 'Teacher', icon: 'UserFilled', color: 'linear-gradient(135deg, #f9a8d4, #f472b6)' }
]

const registerForm = reactive({
  username: '',
  realName: '',
  password: '',
  confirmPassword: '',
  phone: '',
  email: '',
  role: 'student',
  agreement: false
})

const validateConfirmPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请再次输入密码'))
  } else if (value !== registerForm.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const validateAgreement = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请勾选用户协议'))
  } else {
    callback()
  }
}

const registerRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度为 3-20 字符', trigger: 'blur' }
  ],
  realName: [
    { required: true, message: '请输入真实姓名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不少于 6 位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, validator: validateConfirmPassword, trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  email: [
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  agreement: [
    { validator: validateAgreement, trigger: 'change' }
  ]
}

const handleRegister = async () => {
  try {
    await registerFormRef.value.validate()
  } catch {
    return
  }
  loading.value = true
  try {
    const res = await register({
      username: registerForm.username,
      password: registerForm.password,
      realName: registerForm.realName,
      phone: registerForm.phone,
      email: registerForm.email,
      role: registerForm.role
    })
    const data = res.data || res
    userStore.token = data.token
    userStore.userInfo = data.user
    userStore.roleType = data.user?.role || registerForm.role
    localStorage.setItem('roleType', userStore.roleType)
    ElMessage.success('注册成功,正在为您登录...')
    setTimeout(() => {
      router.push('/')
    }, 600)
  } catch (err) {
    /* handled by interceptor */
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.register-container {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.register-wrapper {
  display: flex;
  width: 960px;
  max-height: 92vh;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 80px rgba(244, 114, 182, 0.3);
  backdrop-filter: blur(20px);
  position: relative;
  z-index: 1;
}

.register-left {
  flex: 1;
  background: linear-gradient(135deg, #c084fc 0%, #f472b6 50%, #fda4af 100%);
  padding: 50px 40px;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }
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

  svg { width: 100%; height: 100%; }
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
}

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

.register-right {
  width: 520px;
  padding: 32px 40px;
  display: flex;
  align-items: flex-start;
  background: #fff;
  overflow-y: auto;
}

.register-card {
  width: 100%;
}

.card-header {
  text-align: center;
  margin-bottom: 20px;

  h2 {
    font-size: 24px;
    font-weight: 700;
    color: #be185d;
    margin: 0 0 6px;
  }
  p {
    font-size: 13px;
    color: #f9a8d4;
    margin: 0;
  }
}

.role-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 18px;
}

.role-tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 8px;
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
    .role-name { color: #be185d; }
  }
}

.role-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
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
    font-size: 13px;
    font-weight: 600;
    color: #4a5568;
    transition: color 0.3s;
  }
  .role-desc {
    font-size: 10px;
    color: #cbd5e1;
  }
}

.register-form {
  :deep(.el-form-item__label) {
    font-weight: 500;
    color: var(--text-secondary);
    padding-bottom: 4px;
  }

  :deep(.el-input) {
    .el-input__wrapper {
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

  :deep(.el-form-item) {
    margin-bottom: 14px;
  }
}

.form-row {
  display: flex;
  gap: 12px;

  .form-col {
    flex: 1;
  }
}

.register-btn {
  width: 100%;
  height: 46px;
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
  &:active { transform: translateY(0); }
}

.card-footer {
  text-align: center;
  margin-top: 12px;
  padding-top: 14px;
  border-top: 1px solid #fce7f3;
  font-size: 13px;
  color: #94a3b8;

  .login-link {
    color: #f472b6;
    font-weight: 600;
    text-decoration: none;
    margin-left: 4px;
    transition: color 0.2s;

    &:hover { color: #ec4899; text-decoration: underline; }
  }
}

@media (max-width: 960px) {
  .register-wrapper {
    flex-direction: column;
    width: 92%;
    max-height: 96vh;
  }
  .register-left { display: none; }
  .register-right {
    width: 100%;
    padding: 28px 24px;
  }
}
</style>

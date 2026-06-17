<template>
  <div class="help-page">
    <div class="page-header">
      <h1>❓ 帮助反馈</h1>
      <p>有问题？我们随时为你解答</p>
    </div>

    <!-- 常见问题 -->
    <div class="section">
      <h2 class="section-title">📋 常见问题</h2>
      <div class="faq-list">
        <div v-for="faq in faqs" :key="faq.id" class="faq-item" @click="toggleFaq(faq)">
          <div class="faq-question">
            <span>{{ faq.question }}</span>
            <span :class="['faq-arrow', { expanded: faq.expanded }]">▼</span>
          </div>
          <div v-if="faq.expanded" class="faq-answer">
            <p>{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 联系我们 -->
    <div class="section">
      <h2 class="section-title">📞 联系我们</h2>
      <div class="contact-grid">
        <div class="contact-card">
          <div class="contact-icon" style="background: var(--pink-pale)">💬</div>
          <h4>在线客服</h4>
          <p>工作日 9:00-18:00</p>
          <el-button type="primary" plain>立即咨询</el-button>
        </div>
        <div class="contact-card">
          <div class="contact-icon" style="background: var(--lavender-light)">📧</div>
          <h4>邮箱反馈</h4>
          <p>support@campusfit.com</p>
          <el-button type="primary" plain>发送邮件</el-button>
        </div>
        <div class="contact-card">
          <div class="contact-icon" style="background: var(--mint-pale)">📱</div>
          <h4>微信公众号</h4>
          <p>CampusFit运动健康</p>
          <el-button type="primary" plain>关注公众号</el-button>
        </div>
      </div>
    </div>

    <!-- 提交反馈 -->
    <div class="section">
      <h2 class="section-title">✍️ 提交反馈</h2>
      <div class="feedback-card">
        <el-form :model="feedbackForm" label-position="top">
          <el-form-item label="反馈类型">
            <el-select v-model="feedbackForm.type" placeholder="请选择反馈类型">
              <el-option label="功能建议" value="feature" />
              <el-option label="Bug报告" value="bug" />
              <el-option label="体验优化" value="ux" />
              <el-option label="其他" value="other" />
            </el-select>
          </el-form-item>
          <el-form-item label="反馈内容">
            <el-input v-model="feedbackForm.content" type="textarea" :rows="5" placeholder="请详细描述你的问题或建议..." />
          </el-form-item>
          <el-form-item label="联系方式（选填）">
            <el-input v-model="feedbackForm.contact" placeholder="邮箱或手机号，方便我们联系你" />
          </el-form-item>
          <el-button type="primary" class="submit-btn" @click="submitFeedback">提交反馈</el-button>
        </el-form>
      </div>
    </div>

    <!-- 版本信息 -->
    <div class="section">
      <h2 class="section-title">ℹ️ 关于</h2>
      <div class="about-card">
        <div class="about-logo">
          <span class="logo-icon">🏃‍♀️</span>
          <span class="logo-text">Campus<span>Fit</span></span>
        </div>
        <div class="about-info">
          <p>版本：v1.0.0</p>
          <p>校园运动健康打卡系统</p>
          <p>© 2024 CampusFit Team</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const faqs = ref([
  {
    id: 1,
    question: '如何进行运动打卡？',
    answer: '点击侧边栏的"运动打卡"，选择运动类型，填写运动时长、距离等信息，点击提交即可完成打卡。打卡记录会自动保存并计入你的运动统计。',
    expanded: false
  },
  {
    id: 2,
    question: '打卡数据不准确怎么办？',
    answer: '如果发现打卡数据不准确，可以在打卡记录中找到对应的记录进行编辑。如果问题持续存在，请联系我们的客服团队。',
    expanded: false
  },
  {
    id: 3,
    question: '如何参与运动挑战？',
    answer: '进入"运动挑战"页面，浏览可参与的挑战，点击"参与挑战"按钮即可加入。完成挑战目标后系统会自动记录并发放奖励积分。',
    expanded: false
  },
  {
    id: 4,
    question: '积分有什么用？',
    answer: '积分可以用来兑换运动装备、课程优惠券等福利。同时，积分也是排行榜的重要指标，积分越高排名越靠前。',
    expanded: false
  },
  {
    id: 5,
    question: '如何修改运动目标？',
    answer: '进入"系统设置"页面，在"运动目标"部分可以修改每日步数、运动时长、消耗热量和饮水量的目标值。',
    expanded: false
  }
])

const feedbackForm = reactive({
  type: '',
  content: '',
  contact: ''
})

const toggleFaq = (faq) => {
  faq.expanded = !faq.expanded
}

const submitFeedback = () => {
  if (!feedbackForm.type || !feedbackForm.content) {
    ElMessage.warning('请填写反馈类型和内容')
    return
  }
  ElMessage.success('反馈提交成功，感谢你的建议！')
  feedbackForm.type = ''
  feedbackForm.content = ''
  feedbackForm.contact = ''
}
</script>

<style lang="scss" scoped>
.help-page {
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

.section {
  margin-bottom: 40px;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 20px;
}

.faq-list {
  background: var(--surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.faq-item {
  border-bottom: 1px solid var(--bg);
  cursor: pointer;
  transition: background 0.2s;

  &:last-child { border-bottom: none; }
  &:hover { background: var(--pink-pale); }
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  font-size: 15px;
  font-weight: 600;
}

.faq-arrow {
  font-size: 12px;
  color: var(--text-muted);
  transition: transform 0.3s;

  &.expanded { transform: rotate(180deg); }
}

.faq-answer {
  padding: 0 24px 20px;

  p {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.8;
  }
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.contact-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-float);
  }
}

.contact-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  margin: 0 auto 16px;
}

.contact-card h4 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 8px;
}

.contact-card p {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.feedback-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);
}

.submit-btn {
  width: 100%;
  background: linear-gradient(135deg, var(--pink), var(--rose-deep));
  border: none;
}

.about-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-card);
  display: flex;
  align-items: center;
  gap: 24px;
}

.about-logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 48px;
}

.logo-text {
  font-family: 'Quicksand', sans-serif;
  font-size: 28px;
  font-weight: 700;

  span { color: var(--pink); }
}

.about-info {
  p {
    font-size: 14px;
    color: var(--text-secondary);
    margin-bottom: 4px;
  }
}
</style>

<template>
  <el-upload
    :action="action"
    :headers="headers"
    :show-file-list="false"
    :accept="accept"
    :before-upload="beforeUpload"
    :on-success="handleSuccess"
    :on-error="handleError"
    :data="data"
  >
    <template v-if="imageUrl">
      <el-image
        :src="imageUrl"
        :preview-src-list="[imageUrl]"
        fit="cover"
        class="upload-preview"
        v-if="showPreview"
      />
      <div v-else class="upload-trigger">
        <img :src="imageUrl" class="uploaded-img" />
        <div class="upload-mask">
          <el-icon><ZoomIn /></el-icon>
        </div>
      </div>
    </template>
    <div v-else class="upload-trigger">
      <el-icon class="upload-icon"><Plus /></el-icon>
      <div class="upload-text">{{ tip || '点击上传' }}</div>
    </div>
  </el-upload>
</template>

<script setup>
import { getToken } from '@/utils/auth'
import { ElMessage } from 'element-plus'

const props = defineProps({
  modelValue: { type: String, default: '' },
  action: { type: String, default: '/api/upload' },
  accept: { type: String, default: 'image/*' },
  maxSize: { type: Number, default: 5 },
  tip: { type: String, default: '' },
  showPreview: { type: Boolean, default: false },
  data: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['update:modelValue', 'success'])

const imageUrl = computed(() => props.modelValue)
const headers = computed(() => ({
  Authorization: 'Bearer ' + getToken()
}))

const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  if (!isImage) {
    ElMessage.error('只能上传图片文件')
    return false
  }
  const isLtSize = file.size / 1024 / 1024 < props.maxSize
  if (!isLtSize) {
    ElMessage.error(`图片大小不能超过${props.maxSize}MB`)
    return false
  }
  return true
}

const handleSuccess = (response) => {
  const url = response.data?.url || response.url || response.data
  emit('update:modelValue', url)
  emit('success', response)
  ElMessage.success('上传成功')
}

const handleError = () => {
  ElMessage.error('上传失败')
}
</script>

<style lang="scss" scoped>
.upload-trigger {
  width: 120px;
  height: 120px;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: border-color 0.3s;

  &:hover {
    border-color: #409eff;
  }

  .upload-icon {
    font-size: 28px;
    color: #8c939d;
  }

  .upload-text {
    font-size: 12px;
    color: #8c939d;
    margin-top: 4px;
  }
}

.upload-preview {
  width: 120px;
  height: 120px;
}

.uploaded-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
}

.upload-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;

  .upload-trigger:hover & {
    opacity: 1;
  }

  .el-icon {
    color: #fff;
    font-size: 20px;
  }
}
</style>

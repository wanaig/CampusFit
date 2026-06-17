<template>
  <div class="app-container">
    <div class="search-bar" v-if="showSearch">
      <slot name="search" />
    </div>
    <div class="table-wrapper">
      <div class="table-header">
        <div class="left">
          <slot name="toolbar" />
        </div>
        <div class="right">
          <el-button circle @click="refresh" :icon="Refresh">刷新</el-button>
          <el-button circle @click="$emit('export')" :icon="Download" v-if="showExport">导出</el-button>
        </div>
      </div>
      <el-table
        v-loading="loading"
        :data="data"
        border
        stripe
        @selection-change="handleSelectionChange"
        style="width: 100%"
      >
        <el-table-column type="selection" width="55" v-if="showSelection" />
        <el-table-column type="index" label="序号" width="60" v-if="showIndex" />
        <slot />
        <el-table-column label="操作" :width="actionWidth" fixed="right" v-if="showAction">
          <template #default="scope">
            <slot name="action" :row="scope.row" />
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-wrapper" v-if="showPagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { Refresh, Download } from '@element-plus/icons-vue'

const props = defineProps({
  data: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  total: { type: Number, default: 0 },
  showSearch: { type: Boolean, default: true },
  showSelection: { type: Boolean, default: false },
  showIndex: { type: Boolean, default: true },
  showAction: { type: Boolean, default: true },
  showPagination: { type: Boolean, default: true },
  showExport: { type: Boolean, default: false },
  actionWidth: { type: String, default: '200' },
  page: { type: Number, default: 1 },
  limit: { type: Number, default: 10 }
})

const emit = defineEmits(['update:page', 'update:limit', 'selection-change', 'refresh', 'export', 'size-change', 'current-change'])

const currentPage = computed({
  get: () => props.page,
  set: (val) => emit('update:page', val)
})

const pageSize = computed({
  get: () => props.limit,
  set: (val) => emit('update:limit', val)
})

const handleSelectionChange = (selection) => {
  emit('selection-change', selection)
}

const handleSizeChange = (val) => {
  emit('size-change', val)
}

const handleCurrentChange = (val) => {
  emit('current-change', val)
}

const refresh = () => {
  emit('refresh')
}
</script>

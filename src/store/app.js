import { defineStore } from 'pinia'
import { getDictList } from '@/api/dict'

export const useAppStore = defineStore('app', {
  state: () => ({
    sidebar: { opened: true },
    dictCache: {}
  }),
  actions: {
    toggleSidebar() {
      this.sidebar.opened = !this.sidebar.opened
    },
    async loadDict(type) {
      if (this.dictCache[type]) return this.dictCache[type]
      const res = await getDictList({ type })
      const data = res.data || res
      this.dictCache[type] = data.list || data || []
      return this.dictCache[type]
    }
  }
})

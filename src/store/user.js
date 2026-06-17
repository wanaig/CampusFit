import { defineStore } from 'pinia'
import { login, logout, getUserInfo } from '@/api/user'
import { getToken, setToken, removeToken } from '@/utils/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getToken() || '',
    userInfo: {},
    roles: [],
    roleType: localStorage.getItem('roleType') || 'student'
  }),
  actions: {
    async login(loginForm) {
      const res = await login({
        username: loginForm.username,
        password: loginForm.password
      })
      const data = res.data || res
      this.token = data.token || data.access_token
      this.userInfo = data.user || {}
      this.roleType = loginForm.role || 'student'
      setToken(this.token)
      localStorage.setItem('roleType', this.roleType)
      return data
    },
    async getUserInfo() {
      const res = await getUserInfo()
      const data = res.data || res
      this.userInfo = data.user || data
      this.roles = data.roles || [this.userInfo.role] || []
      return data
    },
    logout() {
      this.token = ''
      this.userInfo = {}
      this.roles = []
      this.roleType = 'student'
      removeToken()
      localStorage.removeItem('roleType')
    }
  }
})

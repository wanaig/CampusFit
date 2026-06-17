import { get } from '@/utils/request'

export function getOperationLogList(params) {
  return get('/system/log/list', params)
}

export function exportOperationLog(params) {
  return get('/system/log/export', params)
}

export function getDashboardStats() {
  return get('/dashboard/stats')
}

export function getMonthlyClockTrend() {
  return get('/dashboard/monthlyClockTrend')
}

export function getClassComparison() {
  return get('/dashboard/classComparison')
}

export function getUnfinishedTaskStats() {
  return get('/dashboard/unfinishedTask')
}

export function getPhysicalFailStats() {
  return get('/dashboard/physicalFail')
}

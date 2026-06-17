import { get, post, put, del } from '@/utils/request'

export function getClockRecordList(params) {
  return get('/sport/clock/list', params)
}

export function getMyCheckins() {
  return get('/sport/clock/my')
}

export function submitCheckin(data) {
  return post('/sport/clock', data)
}

export function getClockRecordDetail(id) {
  return get('/sport/clock/' + id)
}

export function auditClock(id, data) {
  return put('/sport/clock/audit/' + id, data)
}

export function batchAuditClock(ids, status) {
  return put('/sport/clock/batchAudit', { ids: ids.join(','), status })
}

export function exportClockRecord(params) {
  return get('/sport/clock/export', params)
}

export function getViolationList(params) {
  return get('/sport/violation/list', params)
}

export function handleViolation(id, data) {
  return put('/sport/violation/handle/' + id, data)
}

export function getClockRanking(params) {
  return get('/sport/clock/ranking', params)
}

export function getClockStats() {
  return get('/sport/clock/stats')
}

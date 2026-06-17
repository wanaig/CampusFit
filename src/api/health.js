import { get, post, put } from '@/utils/request'

export function getHealthArchiveList(params) {
  return get('/health/archive/list', params)
}

export function getHealthArchiveDetail(id) {
  return get('/health/archive/' + id)
}

export function addHealthArchive(data) {
  return post('/health/archive', data)
}

export function updateHealthArchive(data) {
  return put('/health/archive', data)
}

export function getPhysicalTestList(params) {
  return get('/health/physical/list', params)
}

export function addPhysicalTest(data) {
  return post('/health/physical', data)
}

export function updatePhysicalTest(data) {
  return put('/health/physical', data)
}

export function exportPhysicalTest(params) {
  return get('/health/physical/export', params)
}

export function getHealthWarningList(params) {
  return get('/health/warning/list', params)
}

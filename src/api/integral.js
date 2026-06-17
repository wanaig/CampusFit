import { get, post, put } from '@/utils/request'

export function getIntegralList(params) {
  return get('/integral/list', params)
}

export function getIntegralDetail(id) {
  return get('/integral/detail/' + id)
}

export function addIntegral(data) {
  return post('/integral', data)
}

export function deductIntegral(data) {
  return put('/integral/deduct', data)
}

export function getIntegralStats() {
  return get('/integral/stats')
}

export function getIntegralRanking(params) {
  return get('/integral/ranking', params)
}

import { get, post, put, del } from '@/utils/request'

export function getDictList(params) {
  return get('/system/dict/list', params)
}

export function addDict(data) {
  return post('/system/dict', data)
}

export function updateDict(data) {
  return put('/system/dict', data)
}

export function deleteDict(id) {
  return del('/system/dict/' + id)
}

export function getDictTypeList() {
  return get('/system/dict/typeList')
}

export function getDictByType(type) {
  return get('/system/dict/type/' + type)
}

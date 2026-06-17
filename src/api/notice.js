import { get, post, del } from '@/utils/request'

export function getNoticeList(params) {
  return get('/notice/list', params)
}

export function addNotice(data) {
  return post('/notice', data)
}

export function deleteNotice(id) {
  return del('/notice/' + id)
}

export function getNoticeDetail(id) {
  return get('/notice/' + id)
}

export function readNotice(id) {
  return put('/notice/read/' + id)
}

import { get, post, put, del } from '@/utils/request'

export function login(data) {
  return post('/auth/login', data)
}

export function register(data) {
  return post('/auth/register', data)
}

export function logout() {
  return post('/auth/logout')
}

export function getUserInfo() {
  return get('/auth/info')
}

export function changePassword(data) {
  return put('/auth/changePassword', data)
}

export function getUserList(params) {
  return get('/system/user/list', params)
}

export function addUser(data) {
  return post('/system/user', data)
}

export function updateUser(data) {
  return put('/system/user', data)
}

export function deleteUser(id) {
  return del('/system/user/' + id)
}

export function batchDeleteUser(ids) {
  return del('/system/user/batch', { ids: ids.join(',') })
}

export function resetPassword(id) {
  return put('/system/user/resetPassword/' + id)
}

export function updateUserStatus(id, status) {
  return put('/system/user/status', { id, status })
}

export function exportUserList(params) {
  return get('/system/user/export', params)
}

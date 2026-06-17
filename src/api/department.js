import { get, post, put, del } from '@/utils/request'

export function getDepartmentTree() {
  return get('/system/department/tree')
}

export function addDepartment(data) {
  return post('/system/department', data)
}

export function updateDepartment(data) {
  return put('/system/department', data)
}

export function deleteDepartment(id) {
  return del('/system/department/' + id)
}

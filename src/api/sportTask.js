import { get, post, put, del } from '@/utils/request'

export function getTaskList(params) {
  return get('/sport/task/list', params)
}

export function addTask(data) {
  return post('/sport/task', data)
}

export function updateTask(data) {
  return put('/sport/task', data)
}

export function deleteTask(id) {
  return del('/sport/task/' + id)
}

export function disableTask(id) {
  return put('/sport/task/disable/' + id)
}

export function getTaskCompleteList(params) {
  return get('/sport/task/complete/list', params)
}

export function getTaskStats() {
  return get('/sport/task/stats')
}

export function getChallengeList() {
  return get('/sport/challenge/list')
}

export function joinChallenge(id) {
  return post('/sport/challenge/join/' + id)
}

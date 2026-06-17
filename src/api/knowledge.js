import { get, post } from '@/utils/request'

export function getKnowledgeCategories() {
  return get('/knowledge/categories')
}

export function getKnowledgeList(params) {
  return get('/knowledge/list', params)
}

export function getKnowledgeDetail(id) {
  return get('/knowledge/detail/' + id)
}

export function likeKnowledge(id) {
  return post('/knowledge/like/' + id)
}

export function favoriteKnowledge(id) {
  return post('/knowledge/favorite/' + id)
}

export function viewKnowledge(id) {
  return post('/knowledge/view/' + id)
}

export function getRelatedKnowledge(id) {
  return get('/knowledge/related/' + id)
}

export function getKnowledgeComments(id, params) {
  return get('/knowledge/comments/' + id, params)
}

export function postKnowledgeComment(id, data) {
  return post('/knowledge/comment/' + id, data)
}

export function getMyLikedArticles() {
  return get('/knowledge/my/likes')
}

export function getMyFavoritedArticles() {
  return get('/knowledge/my/favorites')
}

export function getMyViewedArticles() {
  return get('/knowledge/my/views')
}

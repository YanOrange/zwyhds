import request from '@/utils/request.js'

export function findEssayList(data) {
	return request.post(
		'/api/essay/essayList',
		data
	)
}

export function getEssayInfo(data) {
	return request.post(
		'/api/essay/essayInfo',
		data
	)
}
export function checkFav(data) {
	return request.post(
		'/api/essay/checkFav',
		data
	)
}

export function essayReadAdd(data) {
	return request.post(
		'/api/essay/essayReadAdd',
		data
	)
}
export function getFavList(data) {
	return request.post(
		'/api/essay/getFavList',
		data
	)
}
export function getFavCount(data) {
	return request.post(
		'/api/essay/getFavCount',
		data
	)
}
export function toggleFav(data) {
	return request.post(
		'/api/essay/toggleFav',
		data
	)
}
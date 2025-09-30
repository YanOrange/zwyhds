import request from '@/utils/request.js'

export function findLawyerList(data) {
	return request.post(
		'/api/lawyer/lawyerList',
		data
	)
}
export function checkFollow(data) {
	return request.post(
		'/api/lawyer/checkFollow',
		data
	)
}
export function toggleFollow(data) {
	return request.post(
		'/api/lawyer/toggleFollow',
		data
	)
}
export function getLawyerInfo(data) {
	return request.post(
		'/api/lawyer/getLawyerInfo',
		data
	)
}
export function findEvalByLawyerId(data) {
	return request.post(
		'/api/lawyer/findEvalByLawyerId',
		data
	)
}
export function findTopEval(data) {
	return request.post(
		'/api/lawyer/findTopEval',
		data
	)
}
export function evalByLawyerId(data) {
	return request.post(
		'/api/lawyer/evalByLawyerId',
		data
	)
}
export function getFollowList(data) {
	return request.post(
		'/api/lawyer/getFollowList',
		data
	)
}

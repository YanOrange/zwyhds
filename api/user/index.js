import request from '@/utils/request.js'

export function getUserInfo() {
	return request.get(
		'/api/user/info'
	)
}

export function report() {
	return request.get(
		'/api/user/report'
	)
}

export function setTag(data) {
	return request.post(
		'/api/user/setTag',
		data
	)
}
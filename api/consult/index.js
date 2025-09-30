import request from '@/utils/request.js'

export function getConsultList(data) {
	return request.post(
		'/api/consult/consultList',
		data
	)
}
export function getConsultCategoryList(data) {
	return request.post(
		'/api/consult/getConsultCategoryList',
		data
	)
}

export function consultSubmit(data) {
	return request.post(
		'/api/consult/consultSubmit',
		data
	)
}
export function getConsultInfo(data) {
	return request.post(
		'/api/consult/getConsultInfo',
		data
	)
}
export function findConsultListByUserId(data) {
	return request.post(
		'/api/consult/findConsultListByUserId',
		data
	)
}
export function countConsultListByUserId(data) {
	return request.post(
		'/api/consult/countConsultListByUserId',
		data
	)
}


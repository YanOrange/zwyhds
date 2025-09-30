import request from '@/utils/request.js'

export function record(data) {
	return request.post(
		'/api/clickRecord/record',
		data
	)
}

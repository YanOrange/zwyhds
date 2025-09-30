import request from '@/utils/request.js'

export function feedback(data) {
	return request.post(
		'/api/feedback/feedback',
		data
	)
}

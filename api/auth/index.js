import request from '@/utils/request.js'

export function loginByCode(data) {
	return request.post(
		'/api/auth/loginByCode',
		data
	)
}

// 发送验证码
export function sendCode(data) {
	return request.post(
		'/api/auth/sendCode',
		data
	)
}
// 注销
export function cancel(data) {
	return request.post(
		'/api/auth/cancel'
	)
}
// 登出
export function logout(data) {
	return request.post(
		'/api/auth/logout'
	)
}
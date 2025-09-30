import request from '@/utils/request.js'

export function appointment(data) {
	return request.post(
		'/api/appointment/appointment',
		data
	)
}
export function debtAppointment(data) {
	return request.post(
		'/api/appointment/debtAppointment',
		data
	)
}
export function otherAppointment(data) {
	return request.post(
		'/api/appointment/otherAppointment',
		data
	)
}
export function getAppointmentList(data) {
	return request.post(
		'/api/appointment/getAppointmentList',
		data
	)
}
export function getAppointmentCount(data) {
	return request.post(
		'/api/appointment/getAppointmentCount',
		data
	)
}

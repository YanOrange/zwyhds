import Vue from 'vue'
import Vuex from 'vuex'
import request from '../utils/request'
import {
	loginByCode,
	logout
} from '@/api/auth/index.js'

import {
	getUserInfo
} from '@/api/user/index.js'

Vue.use(Vuex)

const store = new Vuex.Store({
	state: {
		token: '',
		refreshToken: '',
		userInfo: null
	},
	mutations: {
		setToken(state, token) {
			state.token = token
		},
		setRefreshToken(state, refreshToken) {
			state.refreshToken = refreshToken
		},
		setUserInfo(state, userInfo) {
			state.userInfo = userInfo
		},
		clearAuth(state) {
			state.token = ''
			state.refreshToken = ''
			state.userInfo = null
			uni.removeStorageSync('token')
			uni.removeStorageSync('refreshToken')
		}
	},
	actions: {
		// 登录
		login({
			commit
		}, {
			username,
			password
		}) {
			return new Promise((resolve, reject) => {
				request.post('/api/auth/login', {
						username,
						password
					})
					.then(res => {
						if (res.code === 200) {
							const {
								token,
								refreshToken,
								user
							} = res.data
							// 保存令牌
							commit('setToken', token)
							commit('setRefreshToken', refreshToken)
							commit('setUserInfo', user)

							// 持久化存储
							uni.setStorageSync('token', token)
							uni.setStorageSync('refreshToken', refreshToken)

							resolve(user)
						} else {
							reject(res.message)
						}
					})
					.catch(err => {
						reject(err)
					})
			})
		},

		// 通过验证码登录
		loginByCode({
			commit
		}, {
			phone,
			code
		}) {
			return new Promise((resolve, reject) => {
				loginByCode({
						phone,
						code
					}).then(res => {
						if (res.code === 200) {
							const {
								token,
								refreshToken,
								user,
								isNew
							} = res.data
							// 保存令牌
							commit('setToken', token)
							commit('setRefreshToken', refreshToken)
							commit('setUserInfo', user)

							// 持久化存储
							uni.setStorageSync('token', token)
							uni.setStorageSync('refreshToken', refreshToken)
							
							resolve(res.data)
						} else {
							reject(res.message)
						}
					})
					.catch(err => {
						reject(err)
					})

			})
		},

		// 登出
		logout({
			commit
		}) {
			return new Promise((resolve, reject) => {
				logout().finally(() => {
					// 清除登录状态
					commit('clearAuth')
					resolve()
				})
			})
		},

		// 获取用户信息
		getUserInfo({
			commit
		}) {
			return new Promise((resolve, reject) => {
				getUserInfo().then(res => {
						if (res.code === 200) {
							commit('setUserInfo', res.data)
							resolve(res.data)
						} else {
							reject(res.message)
						}
					})
					.catch(err => {
						reject(err)
					})
			})
		}
	},
	getters: {
		isLogin(state) {
			return !!state.token
		},
		username(state) {
			return state.userInfo ? state.userInfo.username : ''
		}
	}
})

export default store
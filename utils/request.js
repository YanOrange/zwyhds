import store from '../store'

// 基础URL
// const baseUrl = 'http://localhost:8080';
const baseUrl = 'https://yqjyds.fjcmlaw.cn';

// 创建请求实例
const request = {
	// GET请求
	get(url, data = {}) {
		return this.request(url, data, 'GET');
	},

	// POST请求
	post(url, data = {}) {
		return this.request(url, data, 'POST');
	},

	// 统一请求方法
	request(url, data = {}, method = 'GET') {
		const token = store.state.token;
		let info = uni.getStorageSync('baseInfo');
		const header = {
			'Content-Type': 'application/json',
			'ua':info.ua,
			'Conv-Time':info.conv_time
		};
		// 添加令牌
		if (token) {
			header['Authorization'] = `Bearer ${token}`;
		}

		return new Promise((resolve, reject) => {
			uni.request({
				url: baseUrl + url,
				method,
				data,
				header,
				success: (res) => {
					// 处理响应
					if (res.statusCode === 200) {
						// 业务逻辑错误
						if (res.data.code === 401) {
							// 令牌过期，尝试刷新令牌
							this.refreshToken().then(newToken => {
								// 刷新令牌成功，重新请求
								this.request(url, data, method).then(retryRes => {
									resolve(retryRes);
								}).catch(err => {
									reject(err);
								});
							}).catch(() => {
								// 关键修复：1. 判断当前是否已在登录页；2. 用redirectTo关闭当前页
								const currentPage = this.getCurrentPagePath();
								// 如果当前不在登录页，才执行跳转
								if (currentPage !== 'pages/login/login') {
									store.commit('clearAuth');
									// 用redirectTo关闭当前页，避免页面栈堆积
									uni.redirectTo({
										url: `/pages/login/login?redirect=${encodeURIComponent(currentPage)}`
									});
								}
								reject('登录已过期，请重新登录');
							});
						} else if (res.data.code === 500) {
							uni.showToast({
								title:res.data.msg,
								icon:'none'
							})
							reject(res.data.msg);
						} else {
							resolve(res.data);
						}
					} else {
						reject(`请求失败: ${res.statusCode}`);
					}
				},
				fail: (err) => {
					
					reject(err);
				}
			});
		});
	},

	// 刷新令牌
	refreshToken() {
		return new Promise((resolve, reject) => {
			const refreshToken = store.state.refreshToken;

			if (!refreshToken) {
				reject('没有刷新令牌');
				return;
			}

			uni.request({
				url: baseUrl + '/api/auth/refresh',
				method: 'POST',
				data: {
					refreshToken
				},
				success: (res) => {
					if (res.statusCode === 200 && res.data.code === 200) {
						const newToken = res.data.data.token;
						// 更新令牌
						store.commit('setToken', newToken);
						uni.setStorageSync('token', newToken);
						resolve(newToken);
					} else {
						reject('刷新令牌失败');
					}
				},
				fail: (err) => {
					reject(err);
				}
			});
		});
	},

	//获取当前页面路径，用于判断是否在登录页
	getCurrentPagePath() {
		const pages = getCurrentPages();
		if (pages.length === 0) return '';
		return '/'+pages[pages.length - 1].route; // 返回当前页面路径（如 pages/login/login）
	}
};

// 挂载到Vue原型
import Vue from 'vue';
Vue.prototype.$request = request;

export default request;
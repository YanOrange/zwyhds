<template>
	<view class="login-container">
		<!-- 顶部空白占位 -->
		<view class="top-placeholder">
			<image src="/static/icons/login-logo.png" mode="widthFix"></image>
		</view>
		<view class="login-box">
			<view class="login-box-content">
				<text class="title">律途相伴~</text>
				<text class="sub-title">从这里开始守护你的权益</text>

				<!-- 手机号输入框 -->
				<view class="input-item">
					<image class="icon phone-icon" src="/static/icons/phone-icon.png" mode="widthFix"></image>
					<input type="number" v-model="phone" placeholder="请输入手机号码" placeholder-class="placeholder-style"
						@input="handlePhoneInput" maxlength="11" />
				</view>
				<!-- 手机号错误提示 -->
				<text class="error-text" v-if="showPhoneError">{{ phoneErrorMsg }}</text>

				<!-- 验证码输入框 -->
				<view class="input-item">
					<image class="icon code-icon" src="/static/icons/code-icon.png" mode="widthFix" s></image>
					<input type="number" v-model="code" placeholder="请输入验证码" placeholder-class="placeholder-style"
						maxlength="6" />
					<button class="get-verify-btn" type="primary" size="mini"
						:disabled="!isPhoneValid || isCountingDown" @click="getVerificationCode">
						{{ isCountingDown? `${countDown}s后重新获取` : '获取验证码' }}
					</button>
				</view>
				<!-- 验证码错误提示 -->
				<text class="error-text" v-if="showCodeError">{{ codeErrorMsg }}</text>

				<!-- 登录按钮 -->
				<button class="login-btn" type="primary" @click="handleLogin">
					立即登录
				</button>
			</view>

			<!-- 协议勾选 - 优化后的checkbox -->
			<view class="agreement">
				<!-- 使用view包裹checkbox，增强点击区域 -->
				<view class="checkbox-wrapper" @click="toggleAgreement">
					<checkbox-group @change="handleCheckboxChange">
						<label>
							<checkbox :checked="agreeProtocol" color="#4c6ef5" @click.stop></checkbox>
						</label>
					</checkbox-group>
				</view>
				<text>我已阅读并同意</text>
				<text class="protocol" @click="openProtocol('service')">《服务协议》</text>
				<text>和</text>
				<text class="protocol" @click="openProtocol('privacy')">《隐私政策》</text>
			</view>
			<view style="padding:0 48rpx;">
				<view class="error-text" v-if="showAgreementError">请阅读并同意服务协议和隐私政策</view>
			</view>

		</view>
	</view>
</template>

<script>
	import {
		mapActions
	} from 'vuex';
	import request from '@/utils/request';
	import {
		sendCode
	} from '@/api/auth/index.js'

	let tabbarPages = [
		'/pages/home/home',
		'/pages/mine/mine',
		'/pages/lawyer/lawyer',
		'/pages/consult/consult'
	];

	export default {
		data() {
			return {
				username: '', // 用户名（密码登录用）
				password: '', // 密码（密码登录用）
				phone: '', // 手机号
				code: '', // 验证码
				agreeProtocol: false, // 是否同意协议

				// 错误提示相关
				showPhoneError: false,
				phoneErrorMsg: '',
				showCodeError: false,
				codeErrorMsg: '',
				showAgreementError: false,

				// 验证码倒计时相关
				isCountingDown: false,
				countDown: 60,
				countDownTimer: null,

				redirect: '' // 登录后跳转的页面
			};
		},
		onLoad(options) {
			// 获取跳转参数
			if (options.redirect) {
				this.redirect = options.redirect
			}
		},
		computed: {
			// 判断手机号是否有效
			isPhoneValid() {
				return /^1[3-9]\d{9}$/.test(this.phone);
			}
		},
		onUnload() {
			// 页面卸载时清除定时器
			if (this.countDownTimer) {
				clearInterval(this.countDownTimer);
			}
		},
		methods: {
			...mapActions(['login', 'loginByCode']),
			// 处理手机号输入
			handlePhoneInput() {
				// 输入时隐藏错误提示
				this.showPhoneError = false;
			},

			// 切换协议勾选状态 - 新增方法
			toggleAgreement() {
				this.agreeProtocol = !this.agreeProtocol;
				// 勾选后隐藏错误提示
				if (this.agreeProtocol) {
					this.showAgreementError = false;
				}
			},
			// 当checkbox的选中状态变化时触发
			handleCheckboxChange(e) {
				this.agreeProtocol = e.target.checked;
			},
			// 获取验证码
			async getVerificationCode() {
				// 验证手机号格式
				if (!this.phone) {
					this.showPhoneError = true;
					this.phoneErrorMsg = '请输入手机号';
					return;
				}

				if (!this.isPhoneValid) {
					this.showPhoneError = true;
					this.phoneErrorMsg = '请输入正确的手机号格式';
					return;
				}

				console.log(`向手机号 ${this.phone} 发送验证码`);
				await sendCode({
					phone: this.phone
				}).then(res => {
					uni.showToast({
						title: '下发验证码成功',
						icon: 'none'
					})
					// 开始倒计时
					this.isCountingDown = true;
					this.countDownTimer = setInterval(() => {
						this.countDown--;
						if (this.countDown <= 0) {
							clearInterval(this.countDownTimer);
							this.isCountingDown = false;
							this.countDown = 60;
						}
					}, 1000);
				});
			},

			// // 处理登录
			// handleLogin() {
			// 	// 重置所有错误提示
			// 	this.showPhoneError = false;
			// 	this.showCodeError = false;
			// 	this.showAgreementError = false;

			// 	// 验证手机号
			// 	if (!this.phone) {
			// 		this.showPhoneError = true;
			// 		this.phoneErrorMsg = '请输入手机号';
			// 		return;
			// 	}

			// 	if (!this.isPhoneValid) {
			// 		this.showPhoneError = true;
			// 		this.phoneErrorMsg = '请输入正确的手机号格式';
			// 		return;
			// 	}

			// 	// 验证验证码
			// 	if (!this.code) {
			// 		this.showCodeError = true;
			// 		this.codeErrorMsg = '请输入验证码';
			// 		return;
			// 	}

			// 	if (this.code.length !== 6) {
			// 		this.showCodeError = true;
			// 		this.codeErrorMsg = '验证码长度为6位';
			// 		return;
			// 	}

			// 	// 验证是否同意协议
			// 	if (!this.agreeProtocol) {
			// 		this.showAgreementError = true;
			// 		return;
			// 	}

			// 	// 所有验证通过，执行登录逻辑
			// 	this.doLogin();
			// },

			// // 执行登录请求
			// doLogin() {
			// 	// 这里添加登录接口请求逻辑
			// 	console.log('执行登录请求', {
			// 		phone: this.phone,
			// 		code: this.code
			// 	});

			// 	// 实际项目中这里应该调用后端登录接口
			// 	uni.showLoading({
			// 		title: '登录中...'
			// 	});

			// 	this.login({
			// 		username: this.phone,
			// 		password: this.code
			// 	}).then(() => {
			// 		this.loading = false
			// 		uni.showToast({
			// 			title: '登录成功'
			// 		})

			// 		// 跳转到之前的页面或首页
			// 		if (this.redirect) {
			// 			uni.redirectTo({
			// 				url: this.redirect
			// 			})
			// 		} else {
			// 			uni.switchTab({
			// 				url: '/pages/index/index'
			// 			})
			// 		}
			// 	}).catch(err => {
			// 		this.loading = false
			// 		uni.showToast({
			// 			title: err || '登录失败',
			// 			icon: 'none'
			// 		})
			// 	})

			// },
			// 处理登录
			async handleLogin() {
				// 重置所有错误提示
				this.showPhoneError = false;
				this.showCodeError = false;
				this.showAgreementError = false;

				// 验证手机号
				if (!this.phone) {
					this.showPhoneError = true;
					this.phoneErrorMsg = '请输入手机号';
					return;
				}

				if (!this.isPhoneValid) {
					this.showPhoneError = true;
					this.phoneErrorMsg = '请输入正确的手机号格式';
					return;
				}

				// 验证验证码
				if (!this.code) {
					this.showCodeError = true;
					this.codeErrorMsg = '请输入验证码';
					return;
				}

				if (this.code.length !== 6) {
					this.showCodeError = true;
					this.codeErrorMsg = '验证码长度为6位';
					return;
				}

				// 验证是否同意协议
				if (!this.agreeProtocol) {
					this.showAgreementError = true;
					return;
				}

				// 所有验证通过，执行登录逻辑
				await this.doLogin();
			},

			// 执行登录请求
			async doLogin() {
				// 这里添加登录接口请求逻辑
				console.log('执行登录请求', {
					phone: this.phone,
					code: this.code
				});

				// 实际项目中这里应该调用后端登录接口
				uni.showLoading({
					title: '登录中...'
				});

				this.loginByCode({
					phone: this.phone,
					code: this.code
				}).then((loginRes) => {
					uni.showToast({
						title: '登录成功'
					})
					// 操作成功后，触发全局事件，通知首页刷新
					uni.$emit("refreshMinePage");
					if (loginRes.isNew) {
						//引导至选择标签页
						uni.redirectTo({
							url: '/pages/guide/guide'
						})
					} else {
						// 跳转到之前的页面或首页
						if (this.redirect) {
							if (tabbarPages.includes(this.redirect)) {
								uni.switchTab({
									url: decodeURIComponent(this.redirect)
								})
							} else {
								uni.redirectTo({
									url: decodeURIComponent(this.redirect)
								})
							}

						} else {
							uni.switchTab({
								url: '/pages/home/home'
							})
						}
					}

				}).catch(err => {
					uni.showToast({
						title: err || '登录失败',
						icon: 'none'
					})
				})
			},

			// 打开协议页面
			openProtocol(type) {
				if (type === 'service') {
					uni.navigateTo({
						url: '/pages/app-info/user-agreement'
					});
				} else if (type === 'privacy') {
					uni.navigateTo({
						url: '/pages/app-info/privacy-policy'
					});
				}
			}
		}
	};
</script>

<style lang="less" scoped>
	.login-container {
		width: 750rpx;
		min-height: 100vh;
		background: url('/static/banner/login-bg.png') no-repeat center/cover;
		display: flex;
		flex-direction: column;
		align-items: center;

		.top-placeholder {
			margin-top: 207rpx;
			height: 200rpx;

			image {
				width: 290rpx;
				border-radius: 26rpx;
			}
		}

		.login-box-content {
			padding: 110rpx 96rpx 20rpx 96rpx;
		}

		.login-box {
			width: 680rpx;
			background-color: rgba(255, 255, 255, 0.9);
			border-radius: 20rpx;
			padding: 0 0 96rpx 0;
			box-sizing: border-box;

			.title {
				font-size: 36rpx;
				color: #4c6ef5;
				text-align: center;
				display: block;
				margin-bottom: 20rpx;
			}

			.sub-title {
				font-size: 28rpx;
				color: #4c6ef5;
				text-align: center;
				display: block;
				margin-bottom: 40rpx;
			}

			.input-item {
				display: flex;
				align-items: center;
				background-color: #fff;
				border-radius: 10rpx;
				padding: 20rpx;
				margin-top: 46rpx;

				.icon {
					margin-right: 20rpx;
				}

				.phone-icon {
					width: 24.67rpx;
				}

				.code-icon {
					width: 26.89rpx;
					height: 28rpx;
				}

				input {
					flex: 1;
					font-size: 28rpx;
				}

				.placeholder-style {
					color: #ccc;
				}

				.get-verify-btn {
					width: 160rpx;
					height: 36rpx;
					line-height: 36rpx;
					font-family: Roboto, Roboto;
					font-weight: 500;
					font-size: 20rpx;
					color: #FFFFFF;
					padding: 0;
				}
			}

			.login-btn {
				width: 100%;
				height: 80rpx;
				line-height: 80rpx;
				font-size: 32rpx;
				margin-top: 80rpx;
				margin-bottom: 30rpx;
				background: linear-gradient(315deg, #6367e8 0%, #4e80ed 100%);
				border-radius: 12rpx 12rpx 12rpx 12rpx;
			}

			.agreement {
				position: relative;
				display: flex;
				align-items: center;
				justify-content: center;
				font-size: 26rpx;
				color: #333;
				margin-top: 20rpx;
				padding: 0 20rpx;

				// 优化checkbox点击区域
				.checkbox-wrapper {
					margin-right: 10rpx;
					padding: 5rpx;

					// 增大点击区域
					&::after {
						content: '';
						position: absolute;
						width: 50rpx;
						height: 50rpx;
						top: 0;
					}
				}

				.protocol {
					color: #4c6ef5;
					margin: 0 10rpx;
					text-decoration: underline;
				}
			}

			// 错误提示样式
			.error-text {
				color: #ff4d4f;
				font-size: 24rpx;
				margin-top: 10rpx;
				display: block;
			}
		}
	}
</style>
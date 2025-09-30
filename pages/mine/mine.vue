<template>
	<view class="mine-page">
		<!-- 头部区域 -->
		<view class="header" @click="toLogin">
			<image class="avatar" src="/static/icons/avatar.png"></image>
			<view class="user-info">
				<text class="login-text">{{userInfo?userInfo.nickName:'登录/注册'}}</text>
				<text class="welcome-text">{{userInfo?'欢迎回来，你的法律后盾已就位~':''}}</text>
			</view>
		</view>

		<!-- 收藏与提问统计（上下结构） -->
		<view class="stats-container">
			<view class="stats">
				<view class="stat-item" @click="toFav">
					<text class="stat-num">{{favCount}}</text>
					<text class="stat-label">收藏</text>
				</view>
				<view class="stat-divider"></view>
				<view class="stat-item" @click="toAnswer">
					<text class="stat-num">{{consultCount}}</text>
					<text class="stat-label">提问</text>
				</view>
			</view>
		</view>

		<!-- 我的预约 -->
		<view class="reserve-box" @click="toAppointment">
			<view class="reserve-info">
				<text class="reserve-title">我的预约</text>
				<text class="reserve-desc">保障自己和家人的合法权益</text>
			</view>
			<text class="reserve-count">{{appointmentCount}}</text>
		</view>

		<!-- 我的服务 -->
		<view class="service-section">
			<text class="service-title">我的服务</text>
			<view class="service-list">
				<view class="service-item" v-for="(item, index) in serviceItems" :key="index"
					@click="toPage(item.path)">
					<image class="service-icon" :src="item.icon"></image>
					<view class="service-text">{{item.text}}</view>
				</view>
			</view>
		</view>

		<!-- 协议与反馈 -->
		<view class="agreement-list">
			<view class="agreement-item" v-for="(item, index) in agreementItems" :key="index"
				@click="toPage(item.path)">
				<image class="agreement-icon" :src="item.icon"></image>
				<text class="agreement-text">{{item.text}}</text>
				<uni-icons type="right" color="#d9d9d9"></uni-icons>
			</view>
		</view>

		<!-- 退出登录 -->
		<button class="logout-btn" @click="exit" v-if="userInfo">退出登录</button>
	</view>
</template>

<script>
	import {
		mapState,
		mapActions
	} from 'vuex'
	import {
		getAppointmentCount
	} from '@/api/appointment/index.js';
	import {
		getFavCount
	} from '@/api/essay/index.js';
	import {
		countConsultListByUserId
	} from '@/api/consult/index.js'

	export default {
		computed: {
			...mapState(['userInfo'])
		},
		data() {
			return {
				favCount: '-',
				appointmentCount: '-',
				consultCount: '-',
				serviceItems: [{
						icon: "/static/icons/newbie-help.png",
						path: '/pages/course/course',
						text: "新手帮助"
					},
					{
						icon: "/static/icons/follow-lawyer.png",
						path: '/pages/mine/subscription',
						text: "关注律师"
					},
					{
						icon: "/static/icons/answer-evaluate.png",
						path: '/pages/mine/consult-eval',
						text: "回答评价"
					},
					{
						icon: "/static/icons/account-setting.png",
						path: '/pages/account-setting/account-setting',
						text: "账号设置"
					}
				],
				agreementItems: [{
						icon: "/static/icons/feedback.png",
						path: "/pages/feedback/feedback",
						text: "意见反馈"
					},
					{
						icon: "/static/icons/privacy.png",
						path: "/pages/app-info/privacy-policy",
						text: "隐私协议"
					},
					{
						icon: "/static/icons/user-agreement.png",
						path: "/pages/app-info/user-agreement",
						text: "用户协议"
					}
				],
			};
		},
		methods: {
			...mapActions(['logout']),
			toLogin() {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			},
			exit() {
				uni.showLoading({
					title: '请稍后...'
				});
				this.logout().then(res => {
					uni.hideLoading();
					this.resetPageData();
					uni.showToast({
						title: '已退出登录',
						icon: 'none'
					})
				});
			},
			getConsultCount() {
				countConsultListByUserId().then(res => {
					if (res.code === 200) {
						this.consultCount = res.data;
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				})
			},
			toAppointment() {
				uni.navigateTo({
					url: '/pages/mine/appointment'
				})
			},
			toPage(path) {
				uni.navigateTo({
					url: path
				})
			},
			toAnswer() {
				uni.navigateTo({
					url: '/pages/mine/consult-answer'
				})
			},
			toFav() {
				uni.navigateTo({
					url: '/pages/mine/fav'
				})
			},
			getAppointmentCount() {
				getAppointmentCount().then(res => {
					if (res.code === 200) {
						this.appointmentCount = res.data;
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				})
			},
			getFavCount() {
				getFavCount().then(res => {
					if (res.code === 200) {
						this.favCount = res.data;
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				})
			},
			//刷新逻辑
			loadPageData() {
				const token = uni.getStorageSync('token')
				if (token) {
					this.getAppointmentCount();
					this.getFavCount();
					this.getConsultCount();
				} else {
					this.resetPageData();
				}
			},
			//复位
			resetPageData() {
				this.favCount = '-';
				this.appointmentCount = '-';
				this.consultCount = '-';
			}
		},
		onLoad() {
			// 注册全局事件：监听「需要刷新首页」的信号
			uni.$on("refreshMinePage", this.loadPageData);
			this.loadPageData();
		},
		onUnload() {
			// 页面销毁时：移除全局事件（关键！避免重复触发）
			uni.$off("refreshMinePage", this.loadPageData);
		},
	};
</script>

<style scoped>
	/* 页面整体 */
	.mine-page {
		padding: 36rpx;
		background-color: #fff;
		min-height: calc(100vh - 44px - 92rpx);
		box-sizing: border-box;
		/* 为底部导航留出空间 */
	}

	/* 头部 */
	.header {
		display: flex;
		align-items: center;
		padding: 20rpx 0;
	}

	.avatar {
		width: 120rpx;
		height: 120rpx;
		border-radius: 60rpx;
		margin-right: 20rpx;
	}

	.user-info {
		display: flex;
		flex-direction: column;
	}

	.login-text {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 44rpx;
		color: #222222;
	}

	.welcome-text {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 24rpx;
		color: #606672;
		margin-top: 6rpx;
	}

	/* 统计（上下结构） */
	.stats-container {
		display: flex;
		justify-content: center;
		margin: 30rpx 0;
	}

	.stats {
		display: flex;
		width: 100%;
		border-radius: 16rpx;
		overflow: hidden;
	}

	.stat-item {
		flex: 1;
		text-align: center;
		padding: 20rpx 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.stat-num {
		font-size: 36rpx;
		color: #333;
		font-weight: bold;
		line-height: 1.2;
	}

	.stat-label {
		font-size: 24rpx;
		color: #999;
		margin-top: 6rpx;
	}

	.stat-divider {
		width: 1rpx;
		background-color: #e5e5e5;
		height: 60rpx;
		align-self: center;
	}

	/* 我的预约 */
	.reserve-box {
		background-image: url('/static/icons/mine-banner.png');
		background-size: 100% 100%;
		color: #fff;
		padding: 30rpx;
		border-radius: 16rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.reserve-info {
		display: flex;
		flex-direction: column;
	}

	.reserve-title {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 48rpx;
		color: #FFFFFF;
	}

	.reserve-desc {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 28rpx;
		color: #FFFFFF;
	}

	.reserve-count {
		position: relative;
		right: 82rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 80rpx;
		color: #FFFFFF;
	}

	/* 我的服务 */
	.service-section {
		margin-top: 30rpx;
		background-color: #fff;
	}

	.service-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 20rpx;
	}

	.service-list {
		margin-top: 32rpx;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-around;
	}

	.service-item {
		width: 25%;
		text-align: center;
		margin-bottom: 30rpx;
	}

	.service-icon {
		width: 60rpx;
		height: 60rpx;
		margin-bottom: 10rpx;
	}

	.service-text {
		font-size: 24rpx;
		color: #333;
	}

	/* 协议与反馈 */
	.agreement-list {
		border-top: 1px solid #f5f5f5;
		margin-top: 20rpx;
	}

	.agreement-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 26rpx 0;
		border-bottom: 1px solid #f5f5f5;
	}

	.agreement-icon {
		width: 30rpx;
		height: 30rpx;
		margin-right: 16rpx;
	}

	.agreement-text {
		font-size: 28rpx;
		color: #333;
		flex: 1;
	}

	.arrow-icon {
		width: 24rpx;
		height: 24rpx;
		margin-left: 16rpx;
	}

	/* 退出登录 - 修改为渐变背景 */
	.logout-btn {
		background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
		box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(87, 129, 240, 0.4);
		border-radius: 43rpx 43rpx 43rpx 43rpx;
		color: #fff;
		font-size: 32rpx;
		margin: 40rpx 0;
		padding: 20rpx 0;
		width: 100%;
		border: none;
		line-height: normal;
	}

	.logout-btn::after {
		border: none;
		/* 去除默认按钮边框 */
	}

	/* 底部导航 */
	.tab-bar {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 100rpx;
		background-color: #fff;
		display: flex;
		justify-content: space-around;
		align-items: center;
		border-top: 1px solid #f5f5f5;
	}

	.tab-item {
		text-align: center;
	}

	.tab-icon {
		width: 40rpx;
		height: 40rpx;
		margin-bottom: 6rpx;
	}

	.tab-text {
		font-size: 24rpx;
		color: #333;
	}
</style>
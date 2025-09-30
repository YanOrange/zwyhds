<template>
	<view class="question-page">
		<!-- 纠纷类型选择 -->
		<view class="form-item">
			<text class="label">账号注销</text>
			<!-- 使用button标签确保点击区域可交互 -->
			<button class="cancel-btn" @click.stop="cancelAccount" hover-class="btn-hover">
				<text class="placeholder-text">账号将永久注销无法恢复</text>
				<uni-icons type="right" color="#d9d9d9"></uni-icons>
			</button>
		</view>
	</view>
</template>

<script>
	import {
		cancel
	} from '@/api/auth/index.js'
	import {
		mapState,
		mapActions
	} from 'vuex'
	export default {
		data() {
			return {

			}
		},
		methods: {
			...mapActions(['logout']),
			cancelAccount() {
				uni.showLoading({
					title: '请稍后...'
				});
				cancel().then(res1 => {
					this.logout().then(res => {
						uni.hideLoading();
						uni.showToast({
							title: '注销成功',
							icon: 'none'
						})
						// 操作成功后，触发全局事件，通知首页刷新
						uni.$emit("refreshMinePage");
						uni.switchTab({
							url: '/pages/mine/mine'
						})
					});
				})
			},
		}
	}
</script>

<style scoped>
	.question-page {
		padding: 20rpx;
		background: #fff;
	}

	.form-item {
		margin-bottom: 30rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 15rpx 31rpx;
		border-bottom: 1px solid #D8D8D8;
	}

	.label {
		width: 150rpx;
		font-family: Alibaba PuHuiTi 3.0, Alibaba PuHuiTi 30;
		font-weight: 400;
		font-size: 28rpx;
		color: #333333;
	}

	/* 使用button确保可点击性 */
	.cancel-btn {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		background: transparent;
		border: none;
		padding: 0;
		margin: 0;
		height: auto;
		line-height: normal;
	}

	/* 模拟输入框提示文字样式 */
	.placeholder-text {
		text-align: right;
		color: #A4A4A4;
		font-size: 26rpx;
		margin-right: 10rpx;
	}

	/* 点击反馈样式 */
	.btn-hover {
		background-color: #f5f5f5;
	}

	/* 移除button默认样式 */
	.cancel-btn::after {
		border: none;
	}
</style>
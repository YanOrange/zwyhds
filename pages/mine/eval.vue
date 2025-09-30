<template>
	<view class="question-page">
		<!-- 意见描述 -->
		<view class="form-item">
			<text class="label">评分</text>
			<uni-rate v-model="rateValue" color="#bbb" active-color="#5f7fe8" />
		</view>

		<view class="form-item">
			<text class="label">回答评价</text>
			<textarea class="desc-textarea" placeholder="请通过文字写下您的评价~" v-model="descContent"></textarea>
		</view>
		<!-- 提交按钮 -->
		<button class="submit-btn" @click="onSubmit">提交</button>
	</view>
</template>

<script>
	import {
		evalByLawyerId
	} from '@/api/lawyer/index.js';
	export default {
		data() {
			return {
				rateValue: 5,
				consultId: null,
				descContent: "",
			}
		},
		methods: {
			// 提交按钮点击事件，可根据实际需求对接接口等逻辑
			onSubmit() {
				if (!this.descContent.trim()) {
					uni.showToast({
						title: '请填写评价',
						icon: 'none'
					});
					return;
				}
				let formData = {
					consultId:this.consultId,
					content: this.descContent,
					score: this.rateValue
				}
				evalByLawyerId(formData).then(res => {
					if (res.code === 200) {
						uni.showToast({
							title: '评价成功',
							icon: 'none',
							mask: true,
							duration: 2000,
							success: () => {
								setTimeout(() => {
									uni.switchTab({
										url:'/pages/mine/mine'
									})
								}, 2000);
							}
						});
					} else {

					}
				})
			}
		},
		onLoad(options) {
			this.consultId = options.id;
		}
	}
</script>

<style scoped>
	.question-page {
		padding: 39rpx;
		background: #F5F6F8;
		min-height: calc(100vh - 44px);
		box-sizing: border-box;
	}

	.form-item {
		margin-bottom: 30rpx;
		background-color: #fff;
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		border-radius: 20rpx 20rpx 20rpx 20rpx;
		padding: 15rpx 31rpx;
	}

	.pick {
		flex: 1;
	}

	.label {
		display: block;
		margin-bottom: 10rpx;
		width: 150rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 26rpx;
		color: #3D3D3D;
	}

	.picker-view {
		width: 100%;
		height: 80rpx;
		line-height: 80rpx;
		padding: 0 20rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 22rpx;
		color: #A4A4A4;
	}

	.desc-textarea,
	.result-textarea {
		flex: 1;
		min-height: 700rpx;
		border: 1px solid #eee;
		border-radius: 10rpx;
		padding: 20rpx;
		font-size: 28rpx;
		color: #333;
	}

	.uni-textarea-placeholder {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 22rpx;
		color: #A4A4A4;
	}

	.submit-btn {
		position: fixed;
		bottom: 128rpx;
		left: 50%;
		transform: translateX(-50%);
		width: 640rpx;
		height: 86rpx;
		line-height: 86rpx;
		background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
		box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(87, 129, 240, 0.4);
		border-radius: 43rpx 43rpx 43rpx 43rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 42rpx;
		color: #FFFFFF;
	}
</style>
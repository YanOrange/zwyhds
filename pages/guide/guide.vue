<template>
	<view class="law-assist-page">
		<!-- 顶部“先逛逛”文字 -->
		<view class="top-tip" @click="toHome">先逛逛</view>

		<!-- 标题和描述 -->
		<view class="title">寻法助，护权益</view>
		<view class="desc">选择您的意向标签，为您匹配更优质的律师</view>

		<!-- 标签按钮区域 - 从data中获取标签数据 -->
		<view class="tags-group">
			<button class="tag-btn" :class="{active: activeTags.includes(tag.name)}" @click="toggleTag(tag.name)"
				v-for="(tag, index) in tagList" :key="index">
				{{ tag.name }}
			</button>
		</view>

		<!-- 底部确认按钮 -->
		<button class="confirm-btn" @click="confirm">选好了</button>
	</view>
</template>

<script>
	import {
		setTag
	} from '@/api/user/index.js'
	export default {
		data() {
			return {
				// 标签数据从这里获取
				tagList: [{
						name: '债务还款协商'
					},
					{
						name: '经济纠纷'
					},
					{
						name: '婚姻纠纷'
					},
					{
						name: '民事纠纷'
					},
					{
						name: '劳动纠纷'
					},
					{
						name: '债务脱困'
					},
					{
						name: '合同纠纷'
					},
					{
						name: '其他纠纷'
					}
				],
				activeTags: [] // 用于存储选中的标签
			}
		},
		methods: {
			toHome() {
				uni.switchTab({
					url: '/pages/home/home'
				})
			},
			toDebt() {
				uni.redirectTo({
					url: '/pages/activity/debt'
				})
			},
			// 切换标签选中状态
			toggleTag(tagName) {
				if (this.activeTags.includes(tagName)) {
					// 如果已选中，则移除
					this.activeTags = this.activeTags.filter(tag => tag !== tagName);
				} else {
					// 如果未选中，则添加
					this.activeTags.push(tagName);
				}
			},
			// 确认选择
			confirm() {
				console.log('选中的标签：', this.activeTags);
				// 实际项目中可在此处添加提交逻辑
				if (this.activeTags == 0) {
					uni.showToast({
						title: '请至少选择一项',
						icon: 'none'
					})
					return;
				}
				uni.showLoading({
					title: '提交中...',
				})
				setTag({'activeTags':this.activeTags}).then(res => {
					uni.hideLoading();
					this.toDebt();
				})

			}
		}
	}
</script>

<style lang="less" scoped>
	.law-assist-page {
		padding: 20rpx 54rpx;
		box-sizing: border-box;
		background-color: #fff;
		min-height: 100vh;

		.top-tip {
			text-align: right;
			font-size: 28rpx;
			color: #333;
			margin-top: 40rpx;
			margin-bottom: 40rpx;
		}

		.title {
			font-family: Alibaba PuHuiTi 3.0, Alibaba PuHuiTi 30;
			font-weight: 400;
			font-size: 48rpx;
			color: #333333;
			margin-bottom: 20rpx;
		}

		.desc {
			font-family: Alibaba PuHuiTi 3.0, Alibaba PuHuiTi 30;
			font-weight: 400;
			font-size: 32rpx;
			color: #333333;
			margin-bottom: 40rpx;
		}

		.tags-group {
			display: flex;
			flex-wrap: wrap;
			row-gap: 50rpx;
			column-gap: 40rpx;
			margin-bottom: 100rpx;

			.tag-btn {
				width: 300rpx;
				height: 100rpx;
				/* 调整高度以适应50rpx行高 */
				line-height: 100rpx;
				/* 行高改为50rpx */
				text-align: center;
				font-family: Alibaba PuHuiTi 3.0, Alibaba PuHuiTi 30;
				font-weight: 400;
				font-size: 34rpx;
				color: #333333;
				border-radius: 100rpx;
				border: 2rpx solid #d2d2d2;
				background-color: #fff;
				padding: 0;
				margin: 0;

				// 修改选中状态样式
				&.active {
					border-color: #FF3C3C;
					color: #FF3E3E;
				}
			}
		}

		.confirm-btn {
			width: 670rpx;
			height: 100rpx;
			background: #5D6FEE;
			border-radius: 24rpx 24rpx 24rpx 24rpx;
			line-height: 100rpx;
			text-align: center;
			font-size: 32rpx;
			color: #fff;
			margin: 0 auto;
		}
	}
</style>
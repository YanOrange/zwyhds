<template>
	<view class="answer-evaluation-page">
		<!-- 评价列表 -->
		<view class="hot-ask-list">
			<view class="hot-ask-item" v-for="(item, index) in hotAskList" :key="index" @click="toDetail(item.id)">
				<text class="ask-question">{{item.askTitle}}</text>
				<text class="ask-answer">{{item.answerContent}}</text>
				<view class="ask-bottom">
					<!-- 根据reply属性显示不同状态的按钮 -->
					<button class="ask-btn-small" :class="{ 'reply': item.lawyerId?true:false }"
						@click="handleEvaluation(index)" :disabled="item.lawyerId?true:false">
						{{ item.lawyerId ? '已回复' : '待回复' }}
					</button>
				</view>
				<image class="char-icon" src="/static/icons/char-icon.png" mode="widthFix"></image>
			</view>
		</view>
		<!-- 空内容提示 -->
		<view class="empty-tip" v-if="hotAskList.length === 0">
			<image class="empty-img" src="/static/icons/empty.png" mode="widthFix"></image> <!-- 替换实际空状态图标路径 -->
		</view>
	</view>
</template>

<script>
	import {
		findConsultListByUserId
	} from '@/api/consult/index.js'
	export default {
		data() {
			return {
				hotAskList: []
			};
		},
		methods: {
			toDetail(id) {
				uni.navigateTo({
					url: '/pages/consult/consult-detail?id=' + id
				})
			},
			// 处理评价操作
			handleEvaluation(index) {
				// 这里可以添加评价逻辑，比如跳转到评价页面
				uni.showToast({
					title: '评价成功',
					icon: 'success',
					duration: 2000
				});

				// 更新评价状态
				this.hotAskList[index].reply = true;
			},
			getConsultListByUserId() {
				findConsultListByUserId().then(res => {
					if (res.code === 200) {
						this.hotAskList = res.data;
					} else {

					}
				})
			}
		},
		onLoad() {
			this.getConsultListByUserId();
		}
	};
</script>

<style lang="less" scoped>
	// 页面整体
	.answer-evaluation-page {
		background-color: #f5f5f5;
		min-height: 100vh;
		padding-top: 20rpx;

		.hot-ask-list {
			padding: 35rpx;

			.hot-ask-item {
				position: relative;
				background-color: #fff;
				border-radius: 20rpx;
				padding: 30rpx;
				margin-bottom: 20rpx;
				box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);

				.ask-question {
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 500;
					font-size: 36rpx;
					color: #222222;
					margin-bottom: 20rpx;
					display: block;
					position: relative;
					z-index: 2;
				}

				.ask-answer {
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 28rpx;
					color: #606672;
					margin-bottom: 30rpx;
					line-height: 40rpx;
					position: relative;
					z-index: 2;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
					overflow: hidden;
				}

				.ask-btn-small {
					background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
					box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(84, 126, 238, 0.4);
					border-radius: 28rpx;
					margin-right: 20rpx;
					color: #fff;
					width: 210rpx;
					height: 56rpx;
					line-height: 56rpx;
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 32rpx;
					color: #FFFFFF;
					position: relative;
					z-index: 2;
					border: none;
					padding: 0;
				}

				/* 已评价按钮样式 - 已更新背景色为#93C0FF */
				.ask-btn-small.reply {
					background: #93C0FF;
					/* 更新为指定的禁用状态背景色 */
					box-shadow: none;
					color: #FFFFFF;
					/* 保持白色文字，与背景色形成对比 */
				}

				.like-icon-small {
					width: 32rpx;
					height: 32rpx;
					vertical-align: middle;
					margin-right: 10rpx;
				}

				.like-count {
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 24rpx;
					color: #5C85F1;
					vertical-align: middle;
				}

				.ask-bottom {
					display: flex;
					justify-content: space-between;
					align-items: center;
				}

				.like-content {
					display: flex;
					align-items: center;
					position: relative;
					z-index: 2;
				}

				.char-icon {
					position: absolute;
					right: 40rpx;
					bottom: 0;
					width: 180rpx;
					opacity: 0.8;
					z-index: 1;
				}
			}
		}
	}

	.empty-tip {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 100rpx;

		.empty-img {
			width: 463rpx;
			margin-bottom: 20rpx;
		}

		.empty-text {
			font-size: 28rpx;
			color: #999;
		}
	}
</style>
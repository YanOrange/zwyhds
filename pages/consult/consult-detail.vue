<template>
	<view class="container">
		<!-- 提问内容区域 -->
		<view class="question-section">
			<view class="question-type">
				<view class="aa">
					<image class="question-tag" src="/static/icons/ask-icon.png" mode="widthFix"></image>
					<text class="type-text">{{consult.categoryName}}纠纷</text>
				</view>
				<view class="go-lawyer" @click="goLawyer">去找律师<uni-icons type="right" color="#606672"></uni-icons>
				</view>
			</view>
			<view class="question-content">
				<text>{{consult.askContent}}</text>
			</view>
		</view>

		<!-- 回答区域 -->
		<view class="answer-section">
			<view class="answer-type">
				<image class="answer-tag" src="/static/icons/answer-icon.png" mode="widthFix"></image>
				<text class="type-text">律师解答</text>
			</view>
			<view class="lawyer-nav" v-if="consult.answerContent">
				<view class="lawyer-info" @click="toLawyerInfo(consult.lawyerId)">
					<image class="lawyer-avatar" :src="consult.lawyerImgUrl"></image>
					<!-- 假设头像图片放在 static 目录，实际替换路径 -->
					<view class="lawyer-name">
						<text>{{consult.lawyerName}}</text>
						<button class="reserve-btn" @click.stop="reserveLawyer(consult.lawyerId)">立即预约</button>
					</view>
				</view>
				<view class="answer-content">
					<text>{{consult.answerContent}}</text>
				</view>
				<view class="like-section">
					<image class="like-icon" src="/static/icons/like.png"></image> <!-- 假设点赞图标路径，实际替换 -->
					<text class="like-count">{{consult.likeNum}}</text>
				</view>
			</view>
			<view class="wait-reply" v-else>
				<image src="/static/icons/wait-reply.png" mode="widthFix"></image>
				<view class="wait-text">请耐心等待 1个工作日内回复</view>
			</view>

		</view>

		<!-- 底部操作按钮 -->
		<view class="bottom-btns">
			<button class="btn" disabled @click="onWaitReply" v-if="!consult.lawyerId">待回复</button>
			<button class="btn" @click="onGoEvaluate" v-if="consult.lawyerId && consult.evalStatus==0">去评价</button>
		</view>
	</view>
</template>
<script>
	import {
		getConsultInfo
	} from '@/api/consult/index.js';
	export default {
		data() {
			return {
				consult: {}

			};
		},
		methods: {
			getConsultInfo(id){
				getConsultInfo({consultId:id}).then(res=>{
					this.consult = res.data;
				})
			},
			onBack() {
				// 返回上一页逻辑，uniapp 中常用 uni.navigateBack()
				uni.navigateBack();
			},
			goLawyer() {
				// 跳转“去找律师”相关页面逻辑，示例用 navigateTo
				uni.switchTab({
					url: '/pages/lawyer/lawyer' // 假设目标页面路径，实际替换
				});
			},
			reserveLawyer(id) {
				uni.navigateTo({
					url: '/pages/lawyer/appointment?id=' + id
				})
			},
			onWaitReply() {

			},
			onGoEvaluate() {
				uni.navigateTo({
					url: '/pages/mine/eval?id=' + this.consult.id
				})
			},
			toLawyerInfo(id) {
				uni.navigateTo({
					url: '/pages/lawyer/lawyer-info?id=' + id
				})
			}
		},
		onLoad(options){
			let id = options.id;
			this.getConsultInfo(id);
		}
	};
</script>
<style lang="less" scoped>
	.container {
		padding: 36rpx; // 页面整体内边距，可根据设计图微调
		background-color: #f5f5f8;
		min-height: calc(100vh - 44px);
		box-sizing: border-box;

		// 头部样式
		.header {
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 24rpx;

			.back-arrow {
				font-size: 32rpx;
				color: #333;
			}

			.title {
				font-size: 36rpx;
				font-weight: bold;
				color: #333;
			}


		}

		.go-lawyer {
			font-size: 28rpx;
			color: #606672;
		}

		// 提问区域样式
		.question-section {
			margin-bottom: 32rpx;

			.question-type {
				display: flex;
				align-items: center;
				margin-bottom: 12rpx;
				justify-content: space-between;

				.aa {
					display: flex;
					align-items: center;
				}

				.question-tag {
					width: 40rpx;
				}

				.type-text {
					margin-left: 20rpx;
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 500;
					font-size: 36rpx;
					color: #3D3D3D;
				}
			}

			.question-content {
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 28rpx;
				color: #3D3D3D;
				line-height: 41rpx;
				background-color: #fff;
				padding: 44rpx 49rpx;
				border-radius: 20rpx 20rpx 20rpx 20rpx;
			}
		}

		// 回答区域样式
		.answer-section {
			margin-bottom: 32rpx;

			.answer-type {
				display: flex;
				align-items: center;
				margin-bottom: 12rpx;

				.answer-tag {
					width: 40rpx;
				}

				.type-text {
					margin-left: 20rpx;
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 500;
					font-size: 36rpx;
					color: #3D3D3D;
				}
			}

			.lawyer-nav {
				background: #E8EDF4;
				border-radius: 20rpx 20rpx 20rpx 20rpx;
				padding: 10rpx 35rpx;
			}

			.lawyer-info {
				display: flex;
				align-items: center;
				margin-bottom: 16rpx;
				justify-content: space-between;


				.lawyer-avatar {
					width: 116rpx;
					height: 116rpx;
					border-radius: 50%;
					margin-right: 12rpx;
				}

				.lawyer-name {
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					width: calc(100% - 92rpx);

					text {
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 500;
						font-size: 36rpx;
						color: #222222;
						margin-top: 20rpx;
					}

					.reserve-btn {
						background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
						box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(84, 126, 238, 0.4);
						border-radius: 50rpx;
						color: #fff;
						font-size: 26rpx;
						width: 210rpx;
						margin: 0;
					}
				}
			}

			.answer-content {
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 28rpx;
				color: #3D3D3D;
				line-height: 44rpx;
				margin-bottom: 16rpx;
			}

			.like-section {
				display: flex;
				align-items: center;
				justify-content: end;

				.like-icon {
					width: 36rpx;
					height: 36rpx;
					margin-right: 8rpx;
				}

				.like-count {
					font-size: 28rpx;
					color: #5C85F1;
				}
			}
		}

		// 底部按钮样式
		.bottom-btns {
			position: fixed;
			bottom: 103rpx;
			left: 50%;
			transform: translateX(-50%);
			display: flex;
			flex-direction: column;

			.btn {
				width: 640rpx;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
				box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(87, 129, 240, 0.4);
				border-radius: 43rpx 43rpx 43rpx 43rpx;
				color: #fff;
				font-size: 32rpx;
				margin-bottom: 16rpx;
			}
			
			.btn[disabled] {
				background: #ccc;
				box-shadow: 0px 2px 18px 0px rgba(255, 255, 255, 0.4);
			}
		}

		.wait-reply {
			margin-top: 50rpx;
			text-align: center;
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 40rpx;
			color: #3D3D3D;

			.wait-text {
				margin-top: 50rpx;
			}

			image {
				width: 221rpx;
			}
		}
	}
</style>
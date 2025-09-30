<template>
	<view class="qa-container">
		<!-- 提问按钮区域 -->
		<view class="praise-title">问答</view>
		<view class="ask-btn-wrap">
			<image src="/static/icons/consult-banner.png" mode="widthFix" @click="goAskDetail"></image>
		</view>

		<!-- 问答好评区域 -->
		<view class="praise-title">问答好评</view>
		<view class="praise-list" v-if="praiseList.length>0">
			<view class="praise-item" v-for="(item, index) in praiseList" :key="index" @click="toLawyerInfo(item.id)">
				<view class="consult-info">
					<image class="avatar" :src="item.lawyerImgUrl" mode="aspectFill"></image>
					<text class="lawyer-name">{{item.lawyerName}}</text>
					<text class="lawyer-time">{{item.timeAgo}}</text>
				</view>
				<text class="praise-content">{{item.content}}</text>
				<view class="praise-footer">
					<image class="star-icon" src="/static/icons/reputation.png" mode="aspectFill"></image>
					<text class="star-text">给予{{item.lawyerName}}{{item.score}}星好评</text>
					<image class="like-icon" src="/static/icons/like.png" mode="aspectFill"></image>
				</view>
			</view>
		</view>
		<view class="empty-tip" v-else>暂无评价</view>

		<!-- 热门提问区域 -->
		<view class="hot-ask-title">热门提问</view>
		<view class="tab-bar">
			<view class="tab-item" :class="{active: currentTab === index}" v-for="(tab, index) in tabList" :key="index"
				@click="switchTab(index)">
				{{tab.name}}
			</view>
		</view>
		<view class="hot-ask-list" v-if="hotAskList.length>0">
			<view class="hot-ask-item" v-for="(item, index) in hotAskList" :key="index" @click="toDetail(item.id)">
				<text class="ask-question">{{item.askTitle}}</text>
				<text class="ask-answer">{{item.answerContent}}</text>
				<view class="ask-bottom">
					<view class="like-content">
						<image class="like-icon-small" src="/static/icons/like.png" mode="aspectFill"></image>
						<text class="like-count">{{item.likeNum}}</text>
					</view>
					<button class="ask-btn-small" @click.stop="goAskDetail">我也要提问</button>
				</view>
				<image class="char-icon" src="/static/icons/char-icon.png" mode="widthFix"></image>
			</view>
		</view>
		<view class="empty-tip" v-else>暂无数据</view>
	</view>
</template>

<script>
	import {
		findTopEval
	} from '@/api/lawyer/index.js';

	import {
		getConsultList,
		getConsultCategoryList
	} from '@/api/consult/index.js';

	export default {
		data() {
			return {
				// 问答好评模拟数据
				praiseList: [],
				// 热门提问 tabs
				tabList: [],
				currentTab: 0,
				// 热门提问列表模拟数据
				hotAskList: []
			};
		},
		methods: {
			getConsultCategoryList() {
				return new Promise((resolve, rej) => {
					getConsultCategoryList().then(res => {
						if (res.code === 200) {
							this.tabList = res.data;
							resolve();
						} else {
							rej(res.msg);
						}
					})
				})

			},
			getConsultList() {
				let consultCategoryId = this.tabList[this.currentTab].id;
				getConsultList({
					consultCategoryId: consultCategoryId,
					hot: 1
				}).then(res => {
					this.hotAskList = res.data;
				})
			},
			findTopEval() {
				findTopEval().then(res => {
					if (res.code === 200) {
						this.praiseList = res.data;
					} else {

					}
				})
			},
			toLawyerInfo(id) {
				uni.navigateTo({
					url: '/pages/lawyer/lawyer-info?id=' + id
				})
			},
			// 前往提问页面
			goAsk() {
				// 可根据实际需求，比如跳转到提问表单页面
				uni.navigateTo({
					url: "/pages/ask/ask"
				});
			},
			// 切换热门提问 tabs
			switchTab(index) {
				this.currentTab = index;
				this.getConsultList();
			},
			// 前往提问详情（可传参等）
			goAskDetail() {
				uni.navigateTo({
					url: "/pages/consult/public"
				});
			},
			toDetail(id) {
				uni.navigateTo({
					url: '/pages/consult/consult-detail?id=' + id
				})
			}
		},
		async onLoad() {
			this.findTopEval();
			await this.getConsultCategoryList();
			this.getConsultList();
		}
	};
</script>

<style lang="scss" scoped>
	.qa-container {
		padding: 20rpx;
		background-color: #f5f5f5;
		min-height: calc(100vh - 44px);
		box-sizing: border-box;

		.ask-btn-wrap {
			border-radius: 10rpx;
			padding: 20rpx;

			image {
				width: 100%;
			}
		}

		.praise-title {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 48rpx;
			color: #000000;
			margin-top: 40rpx;
			margin-bottom: 20rpx;
		}

		.praise-list {
			display: flex;
			flex-wrap: nowrap;
			overflow-x: auto;

			.praise-item {
				flex-shrink: 0;
				width: 400rpx;
				background-color: #fff;
				border-radius: 20rpx;
				padding: 13rpx 26rpx 26rpx;
				margin-right: 20rpx;

				.consult-info {
					display: flex;
					justify-content: space-between;
					align-items: center;
				}

				.avatar {
					width: 110rpx;
					height: 110rpx;
					border-radius: 50%;
				}


				.lawyer-name {
					margin-top: 10rpx;
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 500;
					font-size: 36rpx;
					color: #222222;
					margin-right: 20rpx;
				}

				.lawyer-time {
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 24rpx;
					color: #606672;
				}

				.praise-content {
					margin-top: 20rpx;
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 28rpx;
					color: #606672;
					text-wrap: initial;
					display: -webkit-box;
					-webkit-line-clamp: 3;
					-webkit-box-orient: vertical;
					overflow: hidden;
					text-overflow: ellipsis;
					min-height: 130rpx;
				}

				.praise-footer {
					display: flex;
					align-items: center;
					margin-top: 20rpx;

					.star-text {
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 400;
						font-size: 24rpx;
						color: #606672;
						margin-right: 20rpx;
					}

					.star-icon,
					.like-icon {
						width: 36rpx;
						height: 36rpx;
						margin-right: 10rpx;
					}
				}
			}
		}

		.hot-ask-title {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 48rpx;
			color: #222222;
			margin-top: 40rpx;
			margin-bottom: 20rpx;
		}

		.tab-bar {
			display: flex;
			margin-bottom: 20rpx;
			overflow: scroll;
			width: 100%;
			padding: 0 10rpx;
			/* 增加容器内边距避免边缘被裁 */
			box-sizing: border-box;

			.tab-item {
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 32rpx;
				color: #B3BCCC;
				text-align: center;
				padding: 10rpx 40rpx;
				box-sizing: border-box;
				border-right: none;
				background: #e7ebf7;
				border-radius: 40rpx;
				margin-right: 20rpx;
				/* 与高度匹配实现垂直居中 */
				white-space: nowrap;
				/* 禁止文字换行 */

				&:last-child {
					border-right: 1px solid #ccc;
				}

				&.active {
					background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
					color: #fff;
					box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(86, 128, 239, 0.4);
					border-radius: 40rpx 40rpx 40rpx 40rpx;
				}
			}
		}

		.hot-ask-list {
			.hot-ask-item {
				position: relative;
				background-color: #fff;
				border-radius: 20rpx;
				padding: 20rpx;
				margin-bottom: 20rpx;

				.ask-question {
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 500;
					font-size: 36rpx;
					color: #222222;
					margin-bottom: 10rpx;
					display: block;
					position: relative;
					z-index: 2;
				}

				.ask-answer {
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 28rpx;
					color: #606672;
					margin-bottom: 20rpx;
					position: relative;
					z-index: 2;
					text-wrap: initial;
					display: -webkit-box;
					/* 将元素作为弹性伸缩盒子模型显示 */
					-webkit-line-clamp: 3;
					/* 限制在一个块元素显示的文本的行数 */
					-webkit-box-orient: vertical;
					/* 设置或检索伸缩盒对象的子元素的排列方式 */
					overflow: hidden;
					/* 隐藏超出容器的内容 */
					text-overflow: ellipsis;
					/* 用省略号标识被隐藏的文本 */
				}

				.ask-btn-small {
					background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
					box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(84, 126, 238, 0.4);
					border-radius: 28rpx 28rpx 28rpx 28rpx;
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
				}

				.char-icon {
					position: absolute;
					right: 40rpx;
					bottom: 0;
					width: 180rpx;
				}
			}
		}
	}

	.empty-tip {
		text-align: center;
		color: #999;
		padding: 100rpx 0;
		font-size: 28rpx;
	}
</style>
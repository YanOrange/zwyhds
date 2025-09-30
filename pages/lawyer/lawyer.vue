<template>
	<view class="lawyer-page">
		<!-- 名律推荐区域 -->
		<view class="recommend-top">
			<text class="recommend-title">名律推荐</text>
			<!-- <text class="view-all" @click="viewAllTop">查看全部<uni-icons type="right" color="#91959E"></uni-icons></text> -->
		</view>
		<view class="top-lawyers">
			<view class="lawyer-card" v-for="(item, index) in topLawyers" :key="index" @click="toLawyerInfo(item.id)">
				<image class="lawyer-avatar" :src="item.imgUrl" mode="aspectFill"></image>
				<text class="lawyer-name">{{item.name}}</text>
				<text class="hospital">{{item.post}}</text>
				<text class="intro">简介：{{item.description}}</text>
				<button class="consult-btn">立即预约</button>
			</view>
		</view>

		<!-- 推荐律师及分类标签 -->
		<view class="recommend-lawyers-area">
			<view class="recommend-title-row">
				<view class="tabs">
					<text class="tab" :class="{active: currentTab === index}" @click="switchTab(index)"
						v-for="(item,index) in tabList">{{item}}</text>
				</view>
			</view>
			<view class="lawyers-list">
				<view class="lawyer-item" v-for="(item, index) in lawyersList" :key="index"
					@click="toLawyerInfo(item.id)">
					<view class="lawyer-title">
						<image class="lawyer-item-avatar" :src="item.imgUrl" mode="aspectFill"></image>
						<view class="lawyer-info">
							<view class="name-and-type">
								<text class="lawyer-item-name">{{item.name}}</text>
								<text class="lawyer-type">{{item.post}}</text>
							</view>
							<text class="item-hospital">{{item.company}}</text>
						</view>
						<button class="follow-btn" :class="{followed: item.followed}"
							@click.stop="toggleFollow(item.id)">{{item.followed ? '已关注' : '关注'}}</button>
					</view>
					<view class="lawyer-content">
						<text class="skill">{{item.description}}</text>

						<view class="stats">
							<text class="like">
								<image class="like-icon" src="/static/icons/reputation.png" mode="aspectFill"></image>
								{{item.likeNum}}人已好评
							</text>
							<text class="consult-count">{{item.consultNum}}人已咨询</text>
						</view>
					</view>
				</view>

			</view>
		</view>
	</view>
</template>

<script>
	import {
		findLawyerList,
		checkFollow,
		toggleFollow
	} from '@/api/lawyer/index.js';
	export default {
		data() {
			return {
				tabList: ["推荐律师", "劳动", "婚姻", "债务", "合同", "经济", "协商", "民事", "其他"],
				topLawyers: [],
				currentTab: 0,
				lawyersList: []
			};
		},
		methods: {
			findTopLawyerList() {
				findLawyerList({
					lawyerCategoryId: 1
				}).then(res => {
					if (res.code === 200) {
						this.topLawyers = res.data;
					} else {

					}
				})
			},
			//补充关注状态
			replenishFollow() {
				this.lawyersList.forEach(lawyer => {
					checkFollow({lawyerId:lawyer.id}).then(res=>{
						if (res.code === 200) {
							let follow = res.data;
							lawyer.followed = follow;
						} else {
						
						}
					})
				})
			},
			findLawyerList(lawyerCategoryId) {
				this.lawyersList = [];
				findLawyerList({
					lawyerCategoryId: lawyerCategoryId
				}).then(res => {
					if (res.code === 200) {
						this.lawyersList = res.data;
						//登录后的操作
						const token = uni.getStorageSync('token');
						if(token){
							this.replenishFollow();
						}
						
					} else {

					}
				})
			},
			goBack() {
				// 返回上一页逻辑，可结合uniapp路由API，如uni.navigateBack()
				uni.navigateBack({
					delta: 1
				});
			},
			viewAllTop() {
				// 查看全部名律推荐逻辑，可跳转新页面等
				console.log("查看全部名律推荐");
			},
			switchTab(tabIndex) {
				this.currentTab = tabIndex;

				this.findLawyerList(this.currentTab + 1);
			},
			toggleFollow(id) {
				let followed = this.lawyersList.find(lawyer=>lawyer.id==id).followed;
				toggleFollow({lawyerId:id,followed:followed}).then(res=>{
					if (res.code === 200) {
						this.lawyersList.find(lawyer=>lawyer.id==id).followed = !this.lawyersList.find(lawyer=>lawyer.id==id).followed;
					} else {
						
					}
					
				})
				
			},
			toLawyerInfo(id) {
				uni.navigateTo({
					url: '/pages/lawyer/lawyer-info?id=' + id
				})
			}
		},
		onLoad() {
			this.findTopLawyerList();
			this.findLawyerList(this.currentTab + 1);
		}
	};
</script>

<style lang="less" scoped>
	.lawyer-page {
		background-color: #f5f5f8;
		min-height: 100vh;
		padding-top: 20rpx;

		.header {
			display: flex;
			align-items: center;
			padding: 0 20rpx 20rpx 20rpx;

			.back-icon {
				width: 40rpx;
				height: 40rpx;
				margin-right: 10rpx;
			}

			.page-title {
				font-size: 36rpx;
				font-weight: bold;
				color: #333;
			}
		}

		// 名律推荐顶部
		.recommend-top {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 0 20rpx;
			margin-bottom: 10rpx;

			.recommend-title {
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 42rpx;
				color: #222222;
			}

			.view-all {
				font-size: 28rpx;
				color: #999;
			}
		}

		.top-lawyers {
			display: flex;
			padding: 0 20rpx;
			overflow-x: auto;

			.lawyer-card {
				width: 280rpx;
				background-color: #fff;
				border-radius: 12rpx;
				padding: 20rpx;
				margin-right: 20rpx;
				flex-shrink: 0;
				display: flex;
				flex-direction: column;
				align-items: center;

				.lawyer-avatar {
					width: 80rpx;
					height: 80rpx;
					border-radius: 50%;
					margin-bottom: 10rpx;
				}

				.lawyer-name {
					font-size: 28rpx;
					font-weight: bold;
					color: #333;
					margin-bottom: 6rpx;
				}

				.hospital {
					font-size: 24rpx;
					color: #666;
					margin-bottom: 8rpx;
				}

				.intro {
					font-size: 22rpx;
					color: #999;
					text-align: center;
					margin-bottom: 12rpx;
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

				.consult-btn {
					background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
					box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(84, 125, 239, 0.4);
					border-radius: 28rpx 28rpx 28rpx 28rpx;
					color: #fff;
					font-size: 24rpx;
					width: 170rpx;
				}
			}
		}

		// 推荐律师及分类区域
		.recommend-lawyers-area {
			padding: 20rpx;

			.recommend-title-row {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 16rpx;

				.recommend-main-title {
					font-size: 32rpx;
					font-weight: bold;
					color: #333;
				}

				.tabs {
					display: flex;
					align-items: center;
					overflow: auto;
					width: 100%;

					.tab:first-child {
						margin-left: 0;
					}

					.tab {
						white-space: nowrap;
						font-size: 28rpx;
						color: #6B7C9B;
						margin-left: 92rpx;
						padding-bottom: 6rpx;
						position: relative;

						&.active {
							font-family: Source Han Sans, Source Han Sans;
							font-weight: 500;
							font-size: 42rpx;
							color: #222222;
						}

						&.active::after {
							content: '';
							position: absolute;
							bottom: 0;
							left: 50%;
							transform: translateX(-50%);
							width: 60rpx;
							height: 6rpx;
							background-color: #007aff;
							border-radius: 3rpx;
						}
					}
				}
			}

			.lawyers-list {
				display: flex;
				flex-direction: column;

				.lawyer-item {
					background-color: #fff;
					border-radius: 12rpx;
					padding: 20rpx;
					margin-bottom: 20rpx;

					.lawyer-title {
						display: flex;

						.follow-btn {
							background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
							color: #fff;
							font-size: 24rpx;
							border-radius: 8rpx;
							align-self: flex-start;
							margin-bottom: 10rpx;
							border-radius: 28rpx 28rpx 28rpx 28rpx;
							width: 180rpx;

							&.followed {
								background: #ccc;
							}
						}
					}

					.lawyer-content {
						.skill {
							font-size: 24rpx;
							color: #666;
							line-height: 36rpx;
							margin-bottom: 10rpx;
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



						.stats {
							margin-top: 34rpx;
							display: flex;
							justify-content: space-around;
							align-items: center;

							.like {
								display: flex;
								align-items: center;
								font-family: Source Han Sans, Source Han Sans;
								font-weight: 400;
								font-size: 24rpx;
								color: #F68834;

								.like-icon {
									width: 30rpx;
									height: 30rpx;
									margin-right: 6rpx;
								}

								text {
									font-size: 24rpx;
									color: #666;
								}
							}

							.consult-count {
								font-size: 24rpx;
								color: #666;
							}
						}
					}

					.lawyer-item-avatar {
						width: 80rpx;
						height: 80rpx;
						border-radius: 50%;
						margin-right: 20rpx;
					}

					.lawyer-info {
						display: flex;
						flex-direction: column;
						flex: 1;

						.name-and-type {
							display: flex;
							align-items: center;
							margin-bottom: 6rpx;

							.lawyer-item-name {
								font-size: 28rpx;
								font-weight: bold;
								color: #333;
								margin-right: 10rpx;
							}

							.lawyer-type {
								font-size: 24rpx;
								color: #666;
							}
						}

						.item-hospital {
							font-size: 24rpx;
							color: #999;
							margin-bottom: 10rpx;
						}

					}
				}
			}
		}
	}
</style>
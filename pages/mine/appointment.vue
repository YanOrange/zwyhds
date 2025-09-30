<template>
	<view class="lawyer-list-page">
		<!-- 律师列表项 -->
		<view class="lawyers-list">
			<view class="lawyer-item" v-for="(item, index) in lawyersList" :key="index">
				<view class="lawyer-title">
					<image class="lawyer-item-avatar" :src="item.lawyer.imgUrl" mode="aspectFill"></image>
					<view class="lawyer-info">
						<view class="name-and-type">
							<text class="lawyer-item-name">{{item.lawyer.name}}</text>
						</view>
						<text class="item-hospital">{{item.lawyer.post}}</text>
					</view>
					<button class="follow-btn"
						:class="{followed: item.finish}">{{item.finish ? '已完结' : '正在进行中'}}</button>
				</view>
				<view class="lawyer-content">
					<view class="skill">纠纷类型：{{item.type}}</view>
					<view class="skill">纠纷事项：{{item.description}}</view>
					<view class="skill">标的金额：{{item.amount}}</view>
					<view class="stats">
						<text class="consult-count">预约时间段：{{item.time}}</text>
					</view>
				</view>
			</view>

		</view>
		<!-- 空内容提示 -->
		<view class="empty-tip" v-if="lawyersList.length === 0">
			<image class="empty-img" src="/static/icons/empty.png" mode="widthFix"></image> <!-- 替换实际空状态图标路径 -->
		</view>
	</view>
</template>

<script>
	import {
		getAppointmentList
	} from '@/api/appointment/index.js';
	export default {
		data() {
			return {
				lawyersList: []
			};
		},
		methods: {
			toggleFollow(index) {
				console.log('更改关注状态')
				this.lawyersList[index].followed = !this.lawyersList[index].followed;
			},
			toLawyerInfo(id) {
				uni.navigateTo({
					url: '/pages/lawyer/lawyer-info?id=' + id
				})
			},
			getAppointmentList() {
				getAppointmentList().then(res => {
					if (res.code === 200) {
						this.lawyersList = res.data;
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				})
			}
		},
		onLoad() {
			this.getAppointmentList();
		}
	};
</script>

<style lang="less" scoped>
	.lawyer-list-page {
		background-color: #f5f5f5;
		min-height: calc(100vh - 44px);
		box-sizing: border-box;
		padding-top: 20rpx;

		.header {
			display: flex;
			align-items: center;
			padding: 20rpx 30rpx;
			background-color: #fff;

			.back-icon {
				width: 30rpx;
				height: 30rpx;
			}

			.title {
				font-size: 36rpx;
				color: #000;
				margin-left: 20rpx;
			}
		}

		.lawyers-list {
			display: flex;
			flex-direction: column;
			padding: 36rpx;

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
					}



					.stats {
						margin-top: 34rpx;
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
	}
</style>
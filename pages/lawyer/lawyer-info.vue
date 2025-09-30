<template>
	<view class="lawyer-home">
		<!-- 律师信息卡片 -->
		<view class="lawyer-card">
			<view class="lawyer-title">
				<image class="avatar" :src="lawyer.imgUrl" mode="widthFix"></image>
				<view class="lawyer-info">
					<view class="name-wrap">
						<text class="name">{{lawyer.name}}</text>
						<text class="position">{{lawyer.post}}</text>
						<!-- 关注按钮：动态绑定样式和文本，添加点击事件 -->
						<button class="follow-btn" :class="{ 'followed': lawyer.followed }" @click="toggleFollow(lawyer.id)">
							{{ lawyer.followed ? '已关注' : '关注' }}
						</button>
					</view>
				</view>
			</view>

			<!-- 其他内容保持不变 -->
			<view class="desc">
				<text>{{lawyer.description}}</text>
			</view>
			<view class="stats">
				<view class="stat-item">
					<image class="stat-icon" src="/static/icons/reputation.png" mode="widthFix"></image>
					<text class="stat-text">{{lawyer.likeNum}}人已好评</text>
				</view>
				<view class="stat-item">
					<text class="desc-text">{{lawyer.consultNum}}人已咨询</text>
				</view>
			</view>
		</view>

		<!-- 律师评价标题 -->
		<view class="eval-title-wrap">
			<text class="eval-title">律师评价</text>
			<view class="underline"></view>
		</view>

		<!-- 评价列表 -->
		<view class="eval-list" v-if="evalList.length>0">
			<view class="eval-item" v-for="(item, index) in evalList" :key="index">
				<view class="eval-nav">
					<image class="eval-avatar" src="/static/icons/avatar.png" mode="widthFix"></image>
					<view class="eval-info">
						<view class="eval-name-wrap">
							<text class="eval-name">{{ item.nickName }}</text>
							<text class="eval-time">{{ item.timeAgo }}</text>
						</view>
					</view>
				</view>

				<text class="eval-content">{{ item.content }}</text>
				<view class="eval-stats">
					<view class="eval-stat-item">
						<image class="eval-stat-icon" src="/static/icons/reputation.png" mode="widthFix"></image>
						<text class="eval-stat-text">给予{{item.lawyerName}}{{ item.score }}星好评</text>
					</view>
					<view class="eval-stat-item">
						<image class="eval-stat-icon" src="/static/icons/like.png" mode="widthFix"></image>
						<text class="eval-stat-text">{{ item.likeNum }}人已点赞</text>
					</view>
				</view>
			</view>
		</view>
		<view class="empty-tip" v-else>暂无评价</view>

		<!-- 立即预约按钮 -->
		<button class="reserve-btn" @click="appointment(lawyer.id)">立即预约</button>
	</view>
</template>

<script>
	import {
		getLawyerInfo,
		findEvalByLawyerId,
		checkFollow,
		toggleFollow
	} from '@/api/lawyer/index.js';
	export default {
		data() {
			return {
				lawyer: {},
				evalList: [{
						avatar: "/static/icons/avatar.png",
						name: "小千库",
						time: "4分钟前",
						content: "感谢王律师认真负责，并且有十分耐心的给我讲解如何预防此类疾病。",
						rateDesc: "给予王律师5星好评",
						likeCount: 32030
					},
					{
						avatar: "/static/icons/avatar.png",
						name: "千小库",
						time: "10天前",
						content: "感谢王律师认真负责，并且有十分耐心的给我讲解如何预防此类疾病。",
						rateDesc: "给予王律师5星好评",
						likeCount: 32030
					}
				]
			};
		},
		methods: {
			//补充关注状态
			replenishFollow() {
				let lawyer = this.lawyer;
				checkFollow({
					lawyerId: lawyer.id
				}).then(res => {
					if (res.code === 200) {
						let follow = res.data;
						console.log(follow)
						lawyer.followed = follow;
					} else {

					}
				})
			},
			getLawyerInfo(id) {
				getLawyerInfo({
					lawyerId: id
				}).then(res => {
					if (res.code === 200) {
						this.lawyer = res.data;
						//登录后的操作
						const token = uni.getStorageSync('token');
						if(token){
							this.replenishFollow();
						}
					} else {

					}
				})
			},
			toggleFollow(id) {
				let followed = this.lawyer.followed;
				toggleFollow({lawyerId:id,followed:followed}).then(res=>{
					if (res.code === 200) {
						console.log(this.lawyer.followed)
						this.lawyer.followed = !this.lawyer.followed;
						console.log(this.lawyer.followed)
					} else {
						
					}
					
				})
			},
			appointment(id) {
				uni.navigateTo({
					url: '/pages/lawyer/appointment?id=' + id
				})
			},
			onBack() {
				uni.navigateBack({
					delta: 1
				});
			},
			findEvalByLawyerId(id) {
				findEvalByLawyerId({
					lawyerId: id
				}).then(res => {
					if (res.code === 200) {
						this.evalList = res.data;
					} else {

					}
				})
			},
			// // 切换关注状态
			// toggleFollow() {
			// 	// 这里可以添加接口请求逻辑，如调用关注/取消关注的API
			// 	// 示例：假设接口请求成功后再切换状态
			// 	this.followed = !this.followed;

			// 	// 模拟接口请求（实际开发中替换为真实接口）
			// 	/* 
			// 	uni.request({
			// 		url: this.followed ? '/api/unfollow' : '/api/follow',
			// 		method: 'POST',
			// 		success: (res) => {
			// 			if (res.data.success) {
			// 				this.followed = !this.followed;
			// 				uni.showToast({ title: this.followed ? '关注成功' : '取消关注成功' });
			// 			} else {
			// 				uni.showToast({ title: res.data.msg, icon: 'none' });
			// 			}
			// 		},
			// 		fail: () => {
			// 			uni.showToast({ title: '网络错误', icon: 'none' });
			// 		}
			// 	});
			// 	*/
			// }

		},
		onLoad(options) {
			let id = options.id;
			this.getLawyerInfo(id);
			this.findEvalByLawyerId(id)
		}
	};
</script>

<style lang="less" scoped>
	.lawyer-home {
		background-color: #f5f5f8;
		min-height: 100vh;
		padding-bottom: 160rpx;

		// 律师信息卡片
		.lawyer-card {
			padding: 32rpx;
			margin: 32rpx;
			background-color: #fff;
			border-radius: 24rpx;
			box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);

			.lawyer-title {
				display: flex;
				align-items: center;
			}

			.avatar {
				width: 116rpx;
				border-radius: 50%;
				margin-right: 32rpx;
			}

			.lawyer-info {
				flex: 1;

				.name-wrap {
					display: flex;
					align-items: center;
					justify-content: space-between;

					.name {
						font-size: 40rpx;
						color: #333;
						font-weight: bold;
					}

					.position {
						font-size: 28rpx;
						color: #666;
						margin-left: 16rpx;
						flex: 1;
					}

					// 关注按钮样式
					.follow-btn {
						border-radius: 28rpx;
						color: #fff;
						font-size: 28rpx;
						border: none;
						width: 150rpx;
						height: 56rpx;
						line-height: 56rpx;
						// 未关注时的背景
						background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
					}

					// 已关注时的样式（灰色背景）
					.followed {
						background: #e5e5e5;
						color: #999;
					}
				}
			}

			// 其他样式保持不变
			.desc {
				font-size: 28rpx;
				color: #666;
				line-height: 44rpx;
				margin-top: 36rpx;
				margin-bottom: 32rpx;
				text-align: justify;
			}

			.stats {
				display: flex;
				align-items: center;
				justify-content: space-around;

				.stat-item {
					display: flex;
					align-items: center;
					margin-right: 48rpx;

					.stat-icon {
						width: 40rpx;
						height: 40rpx;
						margin-right: 8rpx;
					}

					.stat-text {
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 400;
						font-size: 24rpx;
						color: #F68834;
					}

					.desc-text {
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 400;
						font-size: 24rpx;
						color: #606672;
					}
				}
			}
		}

		// 评价标题
		.eval-title-wrap {
			padding: 0 32rpx;

			.eval-title {
				font-size: 36rpx;
				color: #333;
				font-weight: bold;
				position: relative;

				&::after {
					content: "";
					position: absolute;
					left: 50%;
					transform: translateX(-50%);
					bottom: -6px;
					width: 44px;
					height: 4px;
					background-color: #6699ff;
					border-radius: 2px;
				}
			}

			.underline {
				height: 4rpx;
				background-color: #f5f5f5;
				margin-top: 16rpx;
			}
		}

		// 评价列表
		.eval-list {
			margin: 32rpx;

			.eval-item {
				padding: 32rpx;
				background-color: #fff;
				border-radius: 24rpx;
				box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.03);
				margin-bottom: 32rpx;

				.eval-nav {
					display: flex;
					align-items: center;
				}

				.eval-avatar {
					width: 100rpx;
					height: 100rpx;
					border-radius: 50%;
					margin-right: 24rpx;
				}

				.eval-info {
					flex: 1;

					.eval-name-wrap {
						display: flex;
						align-items: center;
						justify-content: space-between;
						margin-bottom: 16rpx;

						.eval-name {
							font-size: 32rpx;
							color: #333;
							font-weight: bold;
						}

						.eval-time {
							font-size: 26rpx;
							color: #999;
						}
					}
				}

				.eval-content {
					margin-top: 8rpx;
					font-size: 28rpx;
					color: #666;
					line-height: 42rpx;
					margin-bottom: 24rpx;
				}

				.eval-stats {
					margin-top: 20rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;

					.eval-stat-item {
						display: flex;
						align-items: center;

						.eval-stat-icon {
							width: 36rpx;
							height: 36rpx;
							margin-right: 8rpx;
						}

						.eval-stat-text {
							font-size: 26rpx;
							color: #666;
							white-space: nowrap;
						}
					}
				}
			}
		}

		// 立即预约按钮
		.reserve-btn {
			position: fixed;
			bottom: 32rpx;
			left: 50%;
			transform: translateX(-50%);
			width: 640rpx;
			height: 88rpx;
			line-height: 88rpx;
			font-size: 32rpx;
			color: #fff;
			background-color: #6699ff;
			border-radius: 44rpx;
			border: none;
		}
	}

	.empty-tip {
		text-align: center;
		color: #999;
		padding: 100rpx 0;
		font-size: 28rpx;
	}
</style>
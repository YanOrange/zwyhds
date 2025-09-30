<template>
	<view class="lawyer-list-page">
		<!-- 律师列表项 -->
		<view class="lawyers-list">
			<view class="lawyer-item" v-for="(item, index) in lawyersList" :key="index" @click="toLawyerInfo(item.lawyerId)">
				<view class="lawyer-title">
					<image class="lawyer-item-avatar" :src="item.lawyer.imgUrl" mode="aspectFill"></image>
					<view class="lawyer-info">
						<view class="name-and-type">
							<text class="lawyer-item-name">{{item.lawyer.name}}</text>
							<text class="lawyer-type">{{item.lawyer.post}}</text>
						</view>
						<text class="item-hospital">{{item.lawyer.company}}</text>
					</view>
					<button class="follow-btn" :class="{followed: item.lawyer.followed}"
						@click.stop="toggleFollow(item.lawyerId)">{{item.lawyer.followed ? '已关注' : '关注'}}</button>
				</view>
				<view class="lawyer-content">
					<text class="skill">{{item.lawyer.description}}</text>

					<view class="stats">
						<text class="like">
							<image class="like-icon" src="/static/icons/reputation.png" mode="aspectFill"></image>
							{{item.lawyer.likeNum}}人已好评
						</text>
						<text class="consult-count">{{item.lawyer.consultNum}}人已咨询</text>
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
		toggleFollow,
		getFollowList
	} from '@/api/lawyer/index.js';
	export default {
		data() {
			return {
				lawyersList: []
			};
		},
		methods: {
			toggleFollow(id) {
				let followed = this.lawyersList.find(lawyer=>lawyer.lawyerId==id).lawyer.followed;
				toggleFollow({lawyerId:id,followed:followed}).then(res=>{
					if (res.code === 200) {
						this.lawyersList.find(lawyer=>lawyer.lawyerId==id).lawyer.followed = !this.lawyersList.find(lawyer=>lawyer.lawyerId==id).lawyer.followed;
					} else {
						
					}
					
				})
			},
			toLawyerInfo(id){
				uni.navigateTo({
					url:'/pages/lawyer/lawyer-info?id='+id
				})
			},
			getFollowList(){
				getFollowList().then(res=>{
					if (res.code === 200) {
						let data = res.data;
						this.lawyersList = data;
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				})
			}
		},
		onLoad(){
			this.getFollowList();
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
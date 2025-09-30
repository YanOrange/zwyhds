<template>
	<view class="container">
		<view class="question">
			<text>{{essay.title}}</text>
		</view>
		<!-- 模块 -->
		<view class="index-box">
			<image :src="essay.imgUrl" mode="widthFix"></image>
		</view>
		<!-- 正文内容 -->
		<view class="content">
			<rich-text :nodes="essay.content"></rich-text>
		</view>
		<!-- 收藏按钮 -->
		<view class="collect-btn" @click="toggleCollect(essay.id)">
			<!-- 根据 essay.followed 的值，切换显示实心爱心或空心爱心 -->
			<image :src="essay.followed ? '/static/icons/heart-solid.png' : '/static/icons/heart-hollow.png'"
				mode="widthFix" class="heart-icon"></image>
			<text class="collect-text">{{ essay.followed ? '已收藏' : '收藏' }}</text>
		</view>
	</view>
</template>

<script>
	import {
		getEssayInfo,
		checkFav,
		essayReadAdd,
		toggleFav
	} from '@/api/essay/index.js';

	export default {
		data() {
			return {
				essay: {}
			};
		},
		methods: {
			checkFav() {
				let essayId = this.essay.id;
				checkFav({
					essayId
				}).then(res => {
					if (res.code === 200) {
						let favStatus = res.data;
						this.essay.followed = favStatus;
					} else {

					}
				})
			},
			toggleCollect(id) {
				let followed = this.essay.followed;
				toggleFav({essayId:id,followed:followed}).then(res=>{
					if (res.code === 200) {
						console.log(this.essay.followed)
						this.essay.followed = !this.essay.followed;
						console.log(this.essay.followed)
					} else {
						
					}
				})
			},
			getEssayInfo(id) {
				return new Promise((resolve, rej) => {
					getEssayInfo({
						essayId: id
					}).then(res => {
						this.essay = res.data;
						resolve();
					}).catch(err => {
						rej(err); // 处理错误情况
					});
				})
			},
			essayReadAdd() {
				essayReadAdd({
					essayId: this.essay.id
				});
			}
		},
		async onLoad(options) {
			var id = options.id;
			await this.getEssayInfo(id)
			this.essayReadAdd();
			const token = uni.getStorageSync('token');
			if (token) {
				this.checkFav();
			}

		}
	};
</script>

<style lang="less" scoped>
	.container {
		padding: 40rpx;
	}

	.title {
		font-size: 36rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
	}

	.question {
		font-family: Alibaba PuHuiTi 3.0, Alibaba PuHuiTi 30;
		font-weight: 400;
		font-size: 46rpx;
		color: rgba(0, 0, 0, 0.8);
		margin-bottom: 30rpx;
	}

	.index-box {
		display: flex;

		image {
			width: 100%;
		}
	}

	.index-info {
		display: flex;
		flex-direction: column;
	}

	.index-name {
		font-size: 28rpx;
		font-weight: bold;
		margin-bottom: 8rpx;
	}

	.index-type {
		font-size: 24rpx;
		color: #999;
		margin-bottom: 12rpx;
	}

	.index-period {
		font-size: 24rpx;
		color: #666;
		margin-bottom: 8rpx;
	}

	.index-change {
		font-size: 26rpx;
	}

	.plus {
		color: red;
	}

	.chart {
		width: 300rpx;
	}

	.content {
		margin-top: 31rpx;
		font-size: 26rpx;
		line-height: 40rpx;
		color: #333;
		margin-bottom: 20rpx;
	}

	.collect-btn {
		display: flex;
		flex-direction: column;
		align-items: end;
	}

	.heart-icon {
		width: 50rpx;
		height: 50rpx;
		margin-bottom: 6rpx;
	}

	.collect-text {
		font-size: 24rpx;
		color: #666;
	}
</style>
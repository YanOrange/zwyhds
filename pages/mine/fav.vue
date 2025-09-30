<template>
	<view class="qa-container">
		<view class="article-list">
			<view class="article-item" v-for="(article, idx) in articleList" :key="idx"
				@click="toEssayInfo(article.id)">
				<view class="article-text">
					<view class="article-title">{{article.title}}</view>
					<view class="article-desc">{{article.contentSimpleText}}</view>
				</view>
				<image :src="article.imgUrl" class="article-img" mode="widthFix"></image>
			</view>
		</view>
		<!-- 空内容提示 -->
		<view class="empty-tip" v-if="articleList.length === 0">
			<image class="empty-img" src="/static/icons/empty.png" mode="widthFix"></image> <!-- 替换实际空状态图标路径 -->
		</view>
	</view>
</template>

<script>
	import {
		getFavList,
		toggleFav
	} from '@/api/essay/index.js';

	export default {
		data() {
			return {
				// 热门文章数据
				articleList: []
			};
		},
		methods: {
			getFavList() {
				getFavList().then(res => {
					if (res.code === 200) {
						this.articleList = res.data;
					} else {

					}
				})
			},
			toEssayInfo(id) {
				uni.navigateTo({
					url: '/pages/essay/essay-info?id=' + id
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
				// 这里可结合接口，根据 tab 切换请求不同数据
				// 比如：this.getHotAskListByTab(index); 
				uni.showToast({
					title: '切换tab，并且重新查找列表HotAskList',
					icon: 'none'
				})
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
		onLoad() {
			this.getFavList();
		}
	};
</script>

<style lang="scss" scoped>
	.qa-container {
		padding: 20rpx;
		background-color: #f5f5f5;
		min-height: calc(100vh - 44px);
		box-sizing: border-box;

		/* 热门文章 */
		.article-list {
			display: flex;
			flex-direction: column;
		}

		.article-item {
			display: flex;
			justify-content: space-between;
			align-items: center;
			background: #fff;
			border-radius: 20rpx;
			/* 原10px */
			padding: 20rpx;
			/* 原10px */
			margin-bottom: 20rpx;
			/* 原10px */
		}

		.article-text {
			flex: 1;
			margin-right: 20rpx;
			/* 原10px */
		}

		.article-title {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 36rpx;
			color: #222222;
			margin-bottom: 10rpx;
		}

		.article-desc {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 28rpx;
			color: #606672;
			margin-bottom: 15rpx;
			line-height: 1.5;
			display: -webkit-box;
			-webkit-line-clamp: 3;
			-webkit-box-orient: vertical;
			overflow: hidden;
		}

		.article-img {
			width: 250rpx;
			border-radius: 20rpx;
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
<template>
	<view class="container">
		<!-- 顶部横幅 -->
		<view class="banner">
			<image class="banner-img" src="/static/banner/knowledge.png" mode="widthFix"></image>
			<!-- 假设图片放static目录，实际替换路径 -->
		</view>
		<!-- 标签栏 -->
		<view class="tab-bar">
			<view :class="['tab-item', { active: currentTab === 0 }]" @click="switchTab(0)">法律科普</view>
			<view :class="['tab-item', { active: currentTab === 1 }]" @click="switchTab(1)">法律知识</view>
		</view>
		<!-- 内容列表，这里先以法律科普为例，法律知识类似可扩展 -->
		<view class="content-list" v-if="currentTab === 0">
			<view v-if="legalScienceList.length>0">
				<view class="list-item" v-for="(item, index) in legalScienceList" :key="index"
					@click="toEssayInfo(item.id)">
					<image class="item-img" :src="item.imgUrl" mode="widthFix"></image>
					<view class="item-info">
						<view class="item-title">{{item.title}}</view>
						<view class="item-desc">{{item.contentSimpleText}}</view>
						<view class="item-footer">
							<text class="source">{{item.type}}</text>
							<text class="read-count">{{item.readNum}}人阅读</text>
						</view>
					</view>
				</view>
			</view>
			<view class="empty-tip" v-else>内容待完善...</view>
		</view>
		<!-- 法律知识标签下内容，可根据实际数据结构扩展，这里简单示例空状态 -->
		<view class="content-list" v-if="currentTab === 1">
			<view v-if="legalKnowledgeList.length>0">
				<view class="list-item" v-for="(item, index) in legalKnowledgeList" :key="index"
					@click="toEssayInfo(item.id)">
					<image class="item-img" :src="item.imgUrl" mode="widthFix"></image>
					<view class="item-info">
						<view class="item-title">{{item.title}}</view>
						<view class="item-desc">{{item.contentSimpleText}}</view>
						<view class="item-footer">
							<text class="source">{{item.type}}</text>
							<text class="read-count">{{item.readNum}}人阅读</text>
						</view>
					</view>
				</view>
			</view>
			<view class="empty-tip" v-else>内容待完善...</view>
		</view>
	</view>
</template>
<script>
	import {
		findEssayList
	} from '@/api/essay/index.js';
	export default {
		data() {
			return {
				currentTab: 0, // 当前选中标签，0为法律科普，1为法律知识
				legalScienceList: [],
				legalKnowledgeList: []
			};
		},
		methods: {
			switchTab(tabIndex) {
				this.currentTab = tabIndex;
			},
			toEssayInfo(id) {
				uni.navigateTo({
					url: '/pages/essay/essay-info?id=' + id
				})
			},
			findEssayList(category) {
				findEssayList({
					category: category
				}).then(res => {
					if (res.code === 200) {
						if ('法律科普' == category) {
							this.legalScienceList = res.data;
						} else if ('法律知识' == category) {
							this.legalKnowledgeList = res.data;
						}
					} else {
						
					}
				})
			},
		},
		onLoad(options) {
			var currentTab = options.currentTab
			if (currentTab) {
				this.currentTab = parseInt(currentTab)
			}
			this.findEssayList('法律科普');
			this.findEssayList('法律知识');
		}
	}
</script>
<style lang="less" scoped>
	.container {
		padding: 20rpx;
		background-color: #f5f6f8;
		min-height: calc(100vh - 44px);
		box-sizing: border-box;
	}

	.banner {
		position: relative;
		text-align: center;
		border-radius: 16rpx;
		overflow: hidden;
	}

	.banner-img {
		width: 100%;
		height: auto;
	}

	.banner-text {
		position: absolute;
		top: 20%;
		left: 50%;
		transform: translateX(-50%);
		font-size: 36rpx;
		font-weight: bold;
	}

	.banner-subtext {
		position: absolute;
		top: 40%;
		left: 50%;
		transform: translateX(-50%);
		font-size: 28rpx;
	}

	.tab-bar {
		display: flex;
		border-bottom: 2rpx solid #eee;
		margin-bottom: 20rpx;
	}

	.tab-item {
		flex: 1;
		text-align: center;
		padding: 20rpx 0;
		color: #6B7C9B;
		;
		font-size: 32rpx;
		position: relative;
	}

	.tab-item.active {
		color: #222;
		font-weight: bold;
	}

	.tab-item.active::after {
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

	.content-list {
		display: flex;
		flex-direction: column;
		gap: 20rpx;
	}

	.list-item {
		display: flex;
		padding: 20rpx;
		border: 2rpx solid #eee;
		border-radius: 16rpx;
		background-color: #f9f9f9;
	}

	.item-img {
		width: 260rpx;
		margin-right: 20rpx;
		border-radius: 10rpx;
		flex-shrink: 0;
	}

	.item-info {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		flex-grow: 1;
	}

	.item-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
		color: #333;
		line-height: 1.4;
	}

	.item-desc {
		font-size: 26rpx;
		color: #666;
		margin-bottom: 15rpx;
		line-height: 1.5;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.item-footer {
		display: flex;
		justify-content: space-between;
		font-size: 24rpx;
		color: #999;

		.source {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 28rpx;
			color: #4F7EFF;
		}
	}

	.empty-tip {
		text-align: center;
		color: #999;
		padding: 100rpx 0;
		font-size: 28rpx;
	}
</style>
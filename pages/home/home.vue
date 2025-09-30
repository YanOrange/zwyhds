<template>
	<view class="container">
		<!-- 搜索栏 -->
		<view class="search-wrap">
			<uni-search-bar class="searchh-com" v-model="searchValue" @clear="clear" placeholder="搜索纠纷类型" radius="50"
				bg-color="#fff" @confirm="handleSearch" cancelButton="false"></uni-search-bar>
			</uni-search-bar>
			<view class="search-text" @click="pressSearch">搜索</view>
		</view>

		<!-- 功能区 -->
		<view class="function-section">
			<!-- 第一行：法律科普 + 预约咨询 -->
			<view class="function-xx">
				<view class="function-card big" style="background: #fff;"
					@click="toPage('/pages/essay/essay?currentTab=0')">
					<view class="left">
						<image src="/static/icons/law-icon.png" class="card-icon"></image>
					</view>
					<view class="right">
						<view class="card-title">法律科普</view>
						<view class="card-sub">全面法普</view>
					</view>
				</view>
				<view class="function-card big" style="background: #fff;" @click="toPage('','/pages/lawyer/lawyer')">
					<view class="left">
						<image src="/static/icons/consult-icon.png" class="card-icon"></image>
					</view>
					<view class="right">
						<view class="card-title">预约咨询</view>
						<view class="card-sub">预约律师解答</view>
					</view>
				</view>
			</view>
			<!-- 第二行：律师 + 利率计算 + 知识 + 问答 -->
			<view class="function-row">
				<view class="function-zz small" v-for="(item, idx) in functionList" :key="idx"
					@click="toPage(item.path,item.tabPath)">
					<image :src="item.icon" mode="widthFix"></image>
					<view class="icon-text">{{item.text}}</view>
				</view>
			</view>
		</view>

		<!-- 热门活动 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">热门活动</text>
				<!-- <text class="section-more">查看全部 <uni-icons type="right" color="#606672"></uni-icons> </text> -->
			</view>
			<scroll-view class="activity-scroll" scroll-x="true">
				<view class="activity-item" v-for="(item, idx) in activityList" :key="idx" @click="toPage(item.path)">
					<image :src="item.url" mode="widthFix"></image>
				</view>
			</scroll-view>
		</view>

		<!-- 名律推荐 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">名律推荐</text>
				<text class="section-more" @click="toPage('','/pages/lawyer/lawyer')">查看全部<uni-icons type="right"
						color="#606672"></uni-icons></text>
			</view>
			<scroll-view class="lawyer-scroll" scroll-x>
				<view class="lawyer-item" v-for="(lawyer, idx) in lawyerList" :key="idx"
					@click="toLawyerInfo(lawyer.id)">
					<view class="lawyer-info">
						<image :src="lawyer.imgUrl" class="lawyer-avatar"></image>
						<text class="lawyer-name">{{lawyer.name}}</text>
					</view>

					<text class="lawyer-desc">简介：{{lawyer.description}}</text>
					<button class="consult-btn">立即咨询</button>
				</view>
			</scroll-view>
		</view>

		<!-- 热门文章 -->
		<view class="section">
			<view class="section-header">
				<text class="section-title">热门文章</text>
				<text class="section-more" @click="toPage('/pages/essay/essay')">查看全部<uni-icons type="right"
						color="#606672"></uni-icons></text>
			</view>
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
		</view>

		<view class="bottom-content">
			已经到底了~
		</view>
	</view>
</template>

<script>
	import {
		findLawyerList
	} from '@/api/lawyer/index.js';
	import {
		findEssayList
	} from '@/api/essay/index.js';

	export default {
		data() {
			return {
				// 功能区数据
				functionList: [{
						icon: '/static/icons/lawyer-icon.png',
						tabPath: '/pages/lawyer/lawyer',
						text: '律师'
					},
					{
						icon: '/static/icons/calculator-icon.png',
						path: '/pages/calculator/calculator',
						text: '利率计算'
					},
					{
						icon: '/static/icons/knowledge-icon.png',
						path: '/pages/essay/essay?currentTab=1',
						text: '知识'
					},
					{
						icon: '/static/icons/qa-icon.png',
						tabPath: '/pages/consult/consult',
						text: '问答'
					}
				],
				// 热门活动数据
				activityList: [{
						url: '/static/icons/IDRP.png',
						path: '/pages/activity/debt'
					},
					{
						url: '/static/icons/economicDispute.png',
						path: '/pages/activity/economics'
					},
					{
						url: '/static/icons/laborDispute.png',
						path: '/pages/activity/labor'
					}
				],
				// 名律推荐数据
				lawyerList: [],
				// 热门文章数据
				articleList: [],
				searchValue: ''
			}
		},
		methods: {
			clear(res) {
				this.searchValue = '';
			},
			findEssayList() {
				findEssayList({
					hot: 1
				}).then(res => {
					if (res.code === 200) {
						this.articleList = res.data;
					} else {

					}
				})
			},
			findLawyerList() {
				findLawyerList({
					lawyerCategoryId: 1
				}).then(res => {
					if (res.code === 200) {
						this.lawyerList = res.data;
					} else {

					}
				})
			},
			toLawyerInfo(id) {
				uni.navigateTo({
					url: '/pages/lawyer/lawyer-info?id=' + id
				})
			},
			// 搜索事件
			handleSearch(e) {
				console.log('搜索内容：', e.value)
				this.doSearch(e.value);
			},
			pressSearch() {
				let keyword = this.searchValue;
				this.doSearch(keyword);
			},
			doSearch(keyword) {
				if (keyword) {
					uni.navigateTo({
						url: '/pages/essay/search?keyword=' + keyword
					})
				} else {
					uni.showToast({
						title: '请输入内容',
						icon: 'none'
					})
				}

			},
			// 中间按钮事件
			openConsult() {
				uni.showToast({
					title: '打开咨询页面',
					icon: 'none'
				})
			},

			toPage(path, tabPath) {
				if (path) {
					uni.navigateTo({
						url: path
					})
				} else {
					uni.switchTab({
						url: tabPath
					})
				}
			},
			toEssayInfo(id) {
				uni.navigateTo({
					url: '/pages/essay/essay-info?id=' + id
				})
			}
		},
		onLoad() {
			this.findLawyerList();
			this.findEssayList();
		}
	}
</script>

<style lang="less" scoped>
	/* 全局容器 */
	.container {
		background: #F5F5F5;
		min-height: 100vh;
		min-height: calc(100vh - 44px);
		padding-bottom: 120rpx;
		/* 给底部TabBar留空间 */
	}

	/* 搜索栏 */
	.search-wrap {
		border-radius: 50rpx;
		padding: 0 20rpx 0 5rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;

		.searchh-com {
			width: 85%;
		}

		.search-text {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 32rpx;
			color: #3D3D3D;
		}
	}

	/* 功能区 */
	.function-section {
		border-radius: 20rpx;
		// margin: 20rpx;
		padding: 20rpx;
	}

	.function-xx {
		display: flex;
		justify-content: space-between;
		margin-bottom: 30rpx;
		border-radius: 20rpx;
	}

	.function-row {
		display: flex;
		justify-content: space-between;
		margin-bottom: 30rpx;
		padding: 37rpx 27rpx;
		background-color: #fff;
		border-radius: 20rpx;
	}

	.function-card {
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 20rpx;

		.left {}

		.right {
			display: block;
			margin-left: 16rpx;
		}
	}

	.function-zz {
		align-items: center;
		justify-content: center;
		border-radius: 20rpx;
		text-align: center;

		image {
			width: 96rpx;
		}

		.icon-text {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 28rpx;
			color: #333333;
		}
	}

	.big {
		width: 48%;
		height: 200rpx;
	}

	.small {
		width: 20%;
		height: 140rpx;
	}

	.card-icon {
		width: 100rpx;
		/* 原35px */
		height: 100rpx;
		/* 原35px */
	}

	.card-title {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 36rpx;
		color: #222222;
	}

	.card-sub {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 28rpx;
		color: #878787;
	}

	/* 通用Section */
	.section {
		border-radius: 20rpx;
		/* 原10px */
		margin: 20rpx;
		/* 原10px */
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 24rpx;
		/* 原12px */
	}

	.section-title {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 42rpx;
		color: #222222;
	}

	.section-more {
		font-size: 30rpx;
		/* 原14px */
		color: #606672;
	}

	/* 热门活动 */
	.activity-scroll {
		/* 必须设置 white-space: nowrap 阻止子元素换行 */
		white-space: nowrap;
		/* 可选：设置滚动条样式（隐藏或自定义） */
		scrollbar-width: none;
		/* 隐藏滚动条（兼容 Firefox） */
		-webkit-overflow-scrolling: touch;
		/*  ios 上增加弹性滚动效果 */
		padding: 10rpx 0;
		/* 可选：增加内边距 */
	}

	/* 子元素样式 */
	.activity-item {
		display: inline-block;
		margin-right: 20rpx;

		image {
			width: 260rpx;
		}
	}

	.activity-title {
		font-size: 32rpx;
		/* 原16px */
		font-weight: bold;
		margin-bottom: 10rpx;
		/* 原5px */
	}

	.activity-sub {
		font-size: 24rpx;
		/* 原12px */
	}

	.activity-arrow {
		width: 40rpx;
		/* 原20px */
		height: 40rpx;
		/* 原20px */
		position: absolute;
		bottom: 20rpx;
		/* 原10px */
		right: 20rpx;
		/* 原10px */
	}

	/* 名律推荐 */
	.lawyer-scroll {
		/* 必须设置 white-space: nowrap 阻止子元素换行 */
		white-space: nowrap;
		/* 可选：设置滚动条样式（隐藏或自定义） */
		scrollbar-width: none;
		/* 隐藏滚动条（兼容 Firefox） */
		-webkit-overflow-scrolling: touch;
		/*  ios 上增加弹性滚动效果 */
		padding: 10rpx 0;
		/* 可选：增加内边距 */
	}

	.lawyer-item {
		display: inline-block;
		margin-right: 20rpx;
		text-align: center;
		background-color: #fff;
		border-radius: 20rpx;
		width: 292rpx;

		.lawyer-info {
			align-items: center;
			display: flex;
			justify-content: center;

		}
	}

	.lawyer-avatar {
		width: 120rpx;
		/* 原60px */
		height: 120rpx;
		/* 原60px */
		border-radius: 50%;
	}

	.lawyer-name {
		font-size: 32rpx;
		/* 原16px */
		font-weight: bold;
		margin-left: 10rpx;
		margin-bottom: 10rpx;
		/* 原5px */
	}

	.lawyer-desc {
		padding: 0 11px;
		font-size: 13px;
		color: #999;
		margin-top: 11px;
		margin-bottom: 16px;
		/* 增加高度限制，确保容器高度足够容纳3行文本 */
		max-height: 3.6em;
		/* 假设行高约为1.2em */
		line-height: 1.2;
		/* 明确设置行高 */

		/* 标准写法 */
		display: box;
		box-orient: vertical;
		line-clamp: 3;

		/* WebKit 浏览器兼容 */
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;

		/* 通用溢出控制 */
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: normal;
		/* 确保不强制单行显示 */
		word-break: break-all;
		/* 允许单词内换行 */
	}

	.consult-btn {
		margin-top: 10rpx;
		width: 210rpx;
		height: 56rpx;
		line-height: 56rpx;
		color: #FFF;
		background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
		box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(84, 125, 239, 0.4);
		font-size: 24rpx;
		border-radius: 28rpx 28rpx 28rpx 28rpx;
	}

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
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		white-space: normal;
	}

	.article-img {
		width: 250rpx;
		border-radius: 20rpx;
	}

	/* 自定义TabBar */
	.custom-tabbar {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 100rpx;
		/* 原50px */
		background: #FFF;
		border-top: 2rpx solid #ECECEC;
		/* 原1px */
		display: flex;
		justify-content: space-around;
		align-items: center;
	}

	.tab-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.tab-icon {
		width: 50rpx;
		/* 原25px */
		height: 50rpx;
		/* 原25px */
	}

	.tab-item text {
		font-size: 24rpx;
		/* 原12px */
	}

	.active {
		color: #6699FF;
	}

	.tab-center {
		position: absolute;
		bottom: 20rpx;
		/* 原10px */
		width: 120rpx;
		/* 原60px */
		height: 120rpx;
		/* 原60px */
		background: #6699FF;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.center-icon {
		width: 60rpx;
		/* 原30px */
		height: 60rpx;
		/* 原30px */
		tint-color: #FFF;
		/* 图标染色为白色 */
	}

	.bottom-content {
		text-align: center;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 24rpx;
		color: #666666;
	}
</style>
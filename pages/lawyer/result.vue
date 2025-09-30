<template>
	<view class="appointment-success-container">
		<!-- 提示文案 -->
		<view class="tip-text">
			律师已收到您的需求，会在您约定的时间内与您联系，请保持电话畅通~
		</view>
		<!-- 占位图（模拟设计图中灰色方块，实际可根据需求替换为图片等） -->
		<view class="placeholder-box">
			<!-- <image :src="lawyer.wechatImg" mode="widthFix"></image> -->
			<!-- <image
				:src="customerImgUrl"
				mode="widthFix"></image> -->
			<!-- 二维码画布 -->
			<view class="qrcode">
				<view v-for="(row, rowI) in modules" :key="rowI" style="display: flex;flex-direction: row;">
					<view v-for="(col, colI) in row" :key="colI">
						<view v-if="col.isBlack" style="width: 10px;height: 10px;background-color: black;">
							<!-- 黑色码点 -->
						</view>
						<view v-else style="width: 10px;height: 10px;background-color: white;">
							<!-- 白色码点 -->
						</view>
					</view>
				</view>
			</view>


		</view>
		<!-- 辅助文案 -->
		<view class="sub-tip-text">
			您也可以点击下方按钮，直接添加律师进行沟通您的案件~
		</view>
		<!-- 按钮区域 -->
		<view class="btn-group">
			<button class="add-lawyer-btn" @click="openWeWorkLink">添加律师</button>
			<button class="back-home-btn" @click="backHome">返回主页</button>
		</view>
	</view>
</template>

<script>
	import UQRCode from '@/uni_modules/Sansnn-uQRCode/js_sdk/uqrcode/uqrcode.js'
	import {
		getLawyerInfo
	} from '@/api/lawyer/index.js';
	import {
		record
	} from '@/api/clickRecord/index.js';
	export default {
		data() {
			return {
				modules: [],
				lawyer: {},
				customerLink: "https://work.weixin.qq.com/ca/cawcde8b642b9a2140",
				isInstalled: null, // 标记企业微信是否安装
				customerImgUrl: "https://oss.hzlanju.com/law-road/lawyer/wechat/d618f979-ae81-47ae-b623-51c5fcb9267f.png",
				position: 'addLawyerButton-other'
			};
		},
		methods: {
			/**
			 * 检查企业微信是否安装
			 */
			checkWeWorkInstalled() {
				// 企业微信的包名
				const weWorkPackage = 'com.tencent.mm';

				// 仅在App环境下可用
				if (typeof plus === 'undefined') {
					this.isInstalled = null;
					return;
				}

				plus.runtime.isApplicationExist({
					pname: weWorkPackage,
					action: 'weixin://' // 企业微信的协议头
				}, (exist) => {
					this.isInstalled = exist;
				});
			},
			record() {
				record({
					position: this.position,
					url: '/pages/lawyer/result',
					customerLink: this.customerLink
				});
			},

			/**
			 * 打开企业微信获客链接
			 */
			openWeWorkLink() {
				this.record();
				// 非App环境提示
				if (typeof plus === 'undefined') {
					uni.showToast({
						title: '该功能仅支持App端使用',
						icon: 'none'
					});
					return;
				}

				// 未安装微信时提示
				if (this.isInstalled === false) {
					uni.showModal({
						title: '提示',
						content: '请先安装微信',
						confirmText: '去下载',
						success: (res) => {
							if (res.confirm) {
								// 跳转到应用商店
								this.gotoAppStore();
							}
						}
					});
					return;
				}

				// 打开获客链接（微信会自动处理并唤起）
				plus.runtime.openURL(this.customerLink, (res) => {

					console.log('唤起微信成功', res);
				}, (err) => {
					console.error('唤起失败', err);
					uni.showToast({
						title: '唤起失败，请重试',
						icon: 'none'
					});
				});
			},

			/**
			 * 跳转到应用商店下载微信
			 */
			gotoAppStore() {
				if (plus.os.name === 'Android') {
					// 安卓应用市场
					plus.runtime.openURL('market://details?id=com.tencent.mm');
				} else {
					// iOS App Store
					plus.runtime.openURL('itms-apps://itunes.apple.com/cn/app/id414478124');
				}
			},
			backHome() {
				uni.switchTab({
					url: '/pages/home/home'
				})
			},
			addChat() {
				// 首先判断是否在App环境
				if (typeof plus === 'undefined') {
					uni.showToast({
						title: '该功能仅支持在App中使用',
						icon: 'none'
					});
					return;
				}

				// 构建跳转URL，假设用户标识为this.lawyer.wechatUserId
				// let url = "wxwork://chat?corpid=ww0f0e34318f2c9238&userid=923cc6885d7e99541a96c43cb3d468e1";
				// let url = "weixin://biz/ww/profile/15075617732";
				// let url = "weixin://biz.contact.profile/web?username=y";
				// 调用plus API
				plus.runtime.openURL(url, function(res) {
					if (res.code === 0) {
						console.log('成功拉起微信');
					} else {
						uni.showToast({
							title: '请先安装微信',
							icon: 'none'
						});
						console.log('拉起微信失败，错误码：' + res);
					}
				}, function(err) {
					console.log('拉起微信出错：' + err.message);
					uni.showToast({
						title: '请先安装微信',
						icon: 'none'
					});
				});
			},
			getQrCode(link) {
				// 生成二维码
				// 获取uQRCode实例
				var qr = new UQRCode();
				// 设置二维码内容
				qr.data = this.customerLink;
				qr.make();
				this.modules = qr.modules;
			}

		},
		onLoad(options) {
			let type = options.type;
			if (type && type == 1) {
				this.position = 'addLawyerButton-debt';
				this.customerLink = options.customerLink;
				this.getQrCode(this.customerLink);
				// this.customerLink = "https://work.weixin.qq.com/ca/cawcde3d735c46da93";
				// this.customerImgUrl = "https://oss.hzlanju.com/law-road/lawyer/wechat/d9a83e3edb884aa4dfdbdf27a5f3422b.png";
			} else {
				this.position = 'addLawyerButton-other';
				this.customerLink = options.customerLink;
				this.getQrCode(this.customerLink);
				// this.customerLink = "https://work.weixin.qq.com/ca/cawcde8b642b9a2140";
				// this.customerImgUrl =
				// 	"https://oss.hzlanju.com/law-road/lawyer/wechat/d618f979-ae81-47ae-b623-51c5fcb9267f.png";
			}
			this.checkWeWorkInstalled();
			// let id = options.id;
			// getLawyerInfo({
			// 	lawyerId: id
			// }).then(res => {
			// 	if (res.code === 200) {
			// 		this.lawyer = res.data;
			// 	} else {

			// 	}
			// })
		}
	};
</script>

<style lang="less" scoped>
	.qrcode {
		transform: scale(0.4);
		margin-top: -240rpx;
	}

	/* 容器样式，设置整体布局等 */
	.appointment-success-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 58rpx;
		/* 可根据实际需求调整内边距 */
		background-color: #fff;
		/* 假设背景为白色，可按设计图调整 */

		/* 标题样式 */
		.title {
			font-size: 36rpx;
			font-weight: bold;
			margin-bottom: 30rpx;
		}

		/* 提示文案样式 */
		.tip-text {
			font-size: 28rpx;
			color: #333;
			/* 文字颜色可按设计图调整 */
			text-align: center;
			margin-bottom: 109rpx;
		}

		/* 占位图样式，模拟设计图中灰色方块 */
		.placeholder-box {
			display: flex;
			flex-direction: column;
			align-items: center;
			height:400rpx;

			image {
				width: 100%;
				height: 100%;
			}
		}

		/* 辅助文案样式 */
		.sub-tip-text {
			font-size: 28rpx;
			color: #666;
			/* 文字颜色可按设计图调整 */
			text-align: center;
			margin-bottom: 40rpx;
		}

		/* 按钮组样式，设置按钮排列等 */
		.btn-group {
			display: flex;
			flex-direction: column;
			width: 100%;
			position: fixed;
			bottom: 100rpx;
			left: 50%;
			transform: translateX(-50%);

			/* 单个按钮通用样式 */
			button {
				margin-bottom: 50rpx;
				border-radius: 43rpx;
				height: 80rpx;
				line-height: 80rpx;
				font-size: 32rpx;
			}
		}

		.qrcode-canvas {
			margin: 30rpx 0;
			background-color: #ffffff;
		}

		/* “添加律师”按钮样式 */
		.add-lawyer-btn {
			width: 640rpx;
			height: 86rpx;
			border-radius: 43rpx;
			background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
			color: #fff;
		}

		/* “返回主页”按钮样式 */
		.back-home-btn {
			width: 640rpx;
			height: 86rpx;
			background: #90A6C8;
			box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(87, 129, 240, 0.4);
			border-radius: 43rpx;
			/* 按钮颜色可按设计图调整 */
			color: #fff;
		}
	}
</style>
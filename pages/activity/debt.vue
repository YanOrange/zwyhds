<template>
	<view>
		<image class="bg" src="/static/banner/debt-bg1.png" mode="widthFix"></image>
		<button class="submit-btn2" @click="openPopup">立即预约</button>
		<!-- 弹出层 -->
		<uni-popup ref="popup" type="bottom">
			<view class="popup-content">
				<view class="popup-header">
					<text class="header-text">辛苦您，填写材料后律师和您沟通更快捷~</text>
					<uni-icons type="close" size="30" @click="closePopup"></uni-icons>
				</view>

				<!-- 债务金额 -->
				<view class="form-item">
					<text class="item-label">债务金额</text>
					<view class="option-group">
						<button v-for="(item, index) in debtAmountOptions" :key="index" class="option-btn"
							:class="{ 'active': selectedDebtAmount === item.value }"
							@click="selectDebtAmount(item.value)">
							{{ item.label }}
						</button>
					</view>
				</view>

				<!-- 是否逾期 -->
				<view class="form-item">
					<text class="item-label">是否逾期</text>
					<view class="option-group">
						<button v-for="(item, index) in overdueOptions" :key="index" class="option-btn"
							:class="{ 'active': selectedOverdue === item.value }" @click="selectOverdue(item.value)">
							{{ item.label }}
						</button>
					</view>
				</view>

				<!-- 债务平台个数 -->
				<view class="form-item">
					<text class="item-label">债务平台个数</text>
					<view class="option-group">
						<button v-for="(item, index) in platformCountOptions" :key="index" class="option-btn"
							:class="{ 'active': selectedPlatformCount === item.value }"
							@click="selectPlatformCount(item.value)">
							{{ item.label }}
						</button>
					</view>
				</view>

				<button class="submit-btn" @click="submitForm">提交</button>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import {
		debtAppointment
	} from '@/api/appointment/index.js';
	export default {
		data() {
			return {
				// 债务金额选项
				debtAmountOptions: [{
						label: '2w以下',
						value: '2w以下'
					},
					{
						label: '2w-5w',
						value: '2w-5w'
					},
					{
						label: '5w-10w',
						value: '5w-10w'
					},
					{
						label: '10w-15w',
						value: '10w-15w'
					},
					{
						label: '15w-20w',
						value: '15w-20w'
					},
					{
						label: '20w以上',
						value: '20w以上'
					}
				],
				selectedDebtAmount: '2w以下', // 默认选中“2w以下”

				// 是否逾期选项
				overdueOptions: [{
						label: '已逾期',
						value: '已逾期'
					},
					{
						label: '未逾期',
						value: '未逾期'
					}
				],
				selectedOverdue: '',

				// 债务平台个数选项
				platformCountOptions: [{
						label: '1-3个',
						value: '1-3个'
					},
					{
						label: '4-7个',
						value: '4-7个'
					},
					{
						label: '8-10个',
						value: '8-10个'
					},
					{
						label: '10-15个',
						value: '10-15个'
					},
					{
						label: '15个以上',
						value: '15个以上'
					}
				],
				selectedPlatformCount: ''
			}
		},
		methods: {
			// 打开弹窗
			openPopup() {
				this.$refs.popup.open();
			},
			// 关闭弹窗
			closePopup() {
				this.$refs.popup.close();
			},
			// 选择债务金额
			selectDebtAmount(value) {
				this.selectedDebtAmount = value;
			},
			// 选择是否逾期
			selectOverdue(value) {
				this.selectedOverdue = value;
			},
			// 选择债务平台个数
			selectPlatformCount(value) {
				this.selectedPlatformCount = value;
			},
			// 数据校验方法
			validateForm() {
				// 检查债务金额是否选择
				if (!this.selectedDebtAmount) {
					uni.showToast({
						title: '请选择债务金额',
						icon: 'none',
						duration: 2000
					});
					return false;
				}

				// 检查是否逾期是否选择
				if (!this.selectedOverdue) {
					uni.showToast({
						title: '请选择是否逾期',
						icon: 'none',
						duration: 2000
					});
					return false;
				}

				// 检查债务平台个数是否选择
				if (!this.selectedPlatformCount) {
					uni.showToast({
						title: '请选择债务平台个数',
						icon: 'none',
						duration: 2000
					});
					return false;
				}

				// 所有校验通过
				return true;
			},
			// 提交表单
			submitForm() {
				// 先进行数据校验
				if (!this.validateForm()) {
					return; // 校验不通过，不提交
				}
				uni.showLoading({
					title: '提交中...'
				});
				let formData = {
					amount: this.selectedDebtAmount,
					isOverdue: this.selectedOverdue,
					platformNum: this.selectedPlatformCount,
				};
				console.log('提交的数据：', formData);
				debtAppointment(formData).then(res => {
					if (res.code === 200) {
						uni.hideLoading();
						uni.showToast({
							title: '提交成功',
							icon: 'success',
							mask: true,
							duration: 2000
						});
						let data = res.data;
						setTimeout(() => {
							this.closePopup();
							uni.redirectTo({
								url: '/pages/lawyer/result?id=' + data.id+'&customerLink='+data.customerLink+'&type=1'
							})
						}, 2000);
					} else {
						uni.hideLoading();
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				})
				
			}
		}
	}
</script>

<style lang="less" scoped>
	.bg {
		width: 100%;
	}

	.submit-btn {
		width: 640rpx;
		height: 86rpx;
		line-height: 86rpx;
		background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
		box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(87, 129, 240, 0.4);
		border-radius: 43rpx 43rpx 43rpx 43rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 42rpx;
		color: #FFFFFF;
		left: 50%;
		transform: translateX(-50%);
		margin-top: 50rpx;
	}

	.submit-btn2 {
		width: 640rpx;
		height: 86rpx;
		line-height: 86rpx;
		background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
		box-shadow: 0rpx 4rpx 34rpx 0rpx rgba(87, 129, 240, 0.4);
		border-radius: 43rpx 43rpx 43rpx 43rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 42rpx;
		color: #FFFFFF;
		left: 50%;
		bottom: 30rpx;
		position: fixed;
		transform: translateX(-50%);
	}

	.popup-content {
		width: 680rpx;
		padding: 30rpx;
		background-color: #fff;
		border-radius: 20rpx;

		.popup-header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 30rpx;

			.header-text {
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 22rpx;
				color: #3D3D3D;
			}

			.close-btn {
				width: 60rpx;
				height: 60rpx;
				line-height: 60rpx;
				text-align: center;
				font-size: 40rpx;
				color: #999;
				border: none;
				background-color: transparent;
			}
		}

		.form-item {
			margin-bottom: 30rpx;

			.item-label {
				display: block;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 26rpx;
				color: #3D3D3D;
				margin-bottom: 20rpx;
			}

			.option-group {
				display: flex;
				flex-wrap: wrap;
				gap: 20rpx;

				.option-btn {
					width: 200rpx;
					height: 60rpx;
					line-height: 60rpx;
					text-align: center;
					font-family: Alibaba PuHuiTi 3.0, Alibaba PuHuiTi 30;
					font-weight: 400;
					font-size: 20rpx;
					color: #333333;
					border: 2rpx solid #ddd;
					border-radius: 30rpx;
					background-color: #fff;

					&.active {
						border-color: #FF3E3E;
						font-family: Alibaba PuHuiTi 3.0, Alibaba PuHuiTi 30;
						font-weight: 400;
						font-size: 20rpx;
						color: #FF3E3E;
					}
				}
			}
		}
	}
</style>
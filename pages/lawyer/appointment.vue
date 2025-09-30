<template>
	<!-- 主容器 -->
	<view class="consult-page">
		<!-- 律师信息卡片 -->
		<view class="lawyer-card">
			<!-- 头像 -->
			<image class="lawyer-avatar" :src="lawyer.imgUrl"></image>
			<!-- 信息右侧区域 -->
			<view class="lawyer-info">
				<text class="lawyer-name">{{lawyer.name}}</text>
				<view class="stats">
					<image class="smile-icon" src="/static/icons/reputation.png"></image>
					<text class="good-count">{{lawyer.likeNum}}已好评</text>
					<text class="consult-count">{{lawyer.consultNum}}人已咨询</text>
				</view>
			</view>
		</view>

		<!-- 表单区域 -->
		<form class="form-container" @submit="handleSubmit" @reset="handleReset">
			<!-- 联系电话 -->
			<view class="form-item">
				<text class="label">联系电话 <text class="required">*</text></text>
				<input class="input" type="number" placeholder="请输入您的联系电话" placeholder-style="color:#CBCBCB"
					v-model="formData.phone" @blur="validatePhone" maxlength="11" />
				<text class="error-message" v-if="errors.phone">{{ errors.phone }}</text>
			</view>

			<!-- 预约时间 -->
			<view class="form-item arrow-item">
				<text class="label">预约时间 <text class="required">*</text></text>

				<picker mode="selector" :range="timeSlots" v-model="timeSlotIndex" @change="onTimeChange">
					<view class="picker-view-container">
						<view class="picker-view" :class="{ 'selected': formData.time }">
							{{ formData.time || '请选择您方便的时间段' }}
						</view>
					</view>
				</picker>

				<text class="error-message" v-if="errors.time">{{ errors.time }}</text>
			</view>

			<!-- 纠纷类型 -->
			<view class="form-item arrow-item">
				<text class="label">纠纷类型 <text class="required">*</text></text>

				<picker mode="selector" :range="types" v-model="typeIndex" @change="ontypeChange">
					<view class="picker-view-container">
						<view class="picker-view" :class="{ 'selected': formData.type }">
							{{ formData.type || '请选择您的纠纷类型' }}
						</view>
						<image class="arrow" src="/static/arrow-right.png"></image>
					</view>
				</picker>

				<text class="error-message" v-if="errors.type">{{ errors.type }}</text>
			</view>

			<!-- 标的金额 -->
			<view class="form-item arrow-item">
				<text class="label">标的金额 <text class="required">*</text></text>

				<picker mode="selector" :range="amountRanges" v-model="amountIndex" @change="onAmountChange">
					<view class="picker-view-container">
						<view class="picker-view" :class="{ 'selected': formData.amount }">
							{{ formData.amount || '请选择标的金额范围' }}
						</view>
						<image class="arrow" src="/static/arrow-right.png"></image>
					</view>
				</picker>

				<text class="error-message" v-if="errors.amount">{{ errors.amount }}</text>
			</view>

			<!-- 事情描述 -->
			<view class="form-item desc-item">
				<text class="label">事情描述 <text class="required">*</text></text>
				<textarea class="desc-input" placeholder="请通过文字写下事情的背景及过程" placeholder-style="color:#CBCBCB"
					v-model="formData.description" @blur="validateDescription" maxlength="500"></textarea>
				<view class="desc-footer">
					<text class="word-count">{{ formData.description.length }}/500</text>
					<text class="error-message" v-if="errors.description">{{ errors.description }}</text>
				</view>
			</view>

			<!-- 提交按钮 -->
			<button class="submit-btn" formType="submit">提交</button>
		</form>
	</view>
</template>

<script>
	import {
		appointment
	} from '@/api/appointment/index.js';
	import {
		getLawyerInfo
	} from '@/api/lawyer/index.js';


	export default {
		data() {
			return {
				lawyer: {},
				// 表单数据
				formData: {
					phone: '',
					time: '',
					type: '',
					amount: '',
					description: ''
				},
				// 错误信息
				errors: {
					phone: '',
					time: '',
					type: '',
					amount: '',
					description: ''
				},

				// 时间段选项
				timeSlots: [
					'9:00-10:00',
					'10:00-11:00',
					'11:00-12:00',
					'13:00-14:00',
					'14:00-15:00',
					'15:00-16:00',
					'16:00-17:00',
					'17:00-18:00'
				],
				timeSlotIndex: 0,

				// 纠纷类型选项
				types: ["劳动纠纷", "婚姻纠纷", "债务纠纷", "合同纠纷", "经济纠纷", "协商纠纷", "民事纠纷", "其他"],
				typeIndex: 0,

				// 标的金额选项
				amountRanges: ['5万以下', '5-10万', '10-50万', '50-100万', '100-500万', '500万以上'],
				amountIndex: 0
			};
		},
		methods: {
			getLawyerInfo(id) {
				getLawyerInfo({
					lawyerId: id
				}).then(res => {
					if (res.code === 200) {
						this.lawyer = res.data;
					} else {

					}
				})
			},
			// 返回逻辑
			success(data) {
				//判断当前预约类型，若是债务(2)，则返回type=1，否则返回type=2
				let type = 2
				if(this.typeIndex==2){
					type = 1;
				}
				uni.redirectTo({
					url: '/pages/lawyer/result?id=' + data.id+'&type='+type+'&customerLink='+data.customerLink
				})
			},

			// 时间段选择变化
			onTimeChange(e) {
				this.timeSlotIndex = e.detail.value;
				this.formData.time = this.timeSlots[this.timeSlotIndex];
				this.validateField('time');
			},

			// 纠纷类型选择变化
			ontypeChange(e) {
				this.typeIndex = e.detail.value;
				this.formData.type = this.types[this.typeIndex];
				this.validateField('type');
			},

			// 标的金额选择变化
			onAmountChange(e) {
				this.amountIndex = e.detail.value;
				this.formData.amount = this.amountRanges[this.amountIndex];
				this.validateField('amount');
			},

			// 验证手机号
			validatePhone() {
				const {
					phone
				} = this.formData;
				if (!phone) {
					this.errors.phone = '请输入联系电话';
					return false;
				}

				// 手机号正则：以1开头，11位数字
				const phoneReg = /^1[3-9]\d{9}$/;
				if (!phoneReg.test(phone)) {
					this.errors.phone = '请输入正确的手机号';
					return false;
				}

				this.errors.phone = '';
				return true;
			},

			// 验证描述
			validateDescription() {
				const {
					description
				} = this.formData;
				if (!description) {
					this.errors.description = '请输入事情描述';
					return false;
				}

				if (description.length < 10) {
					this.errors.description = '描述至少需要10个字符';
					return false;
				}

				this.errors.description = '';
				return true;
			},

			// 验证单个字段
			validateField(field) {
				switch (field) {
					case 'phone':
						return this.validatePhone();
					case 'time':
						if (!this.formData.time) {
							this.errors.time = '请选择预约时间';
							return false;
						}
						this.errors.time = '';
						return true;
					case 'type':
						if (!this.formData.type) {
							this.errors.type = '请选择纠纷类型';
							return false;
						}
						this.errors.type = '';
						return true;
					case 'amount':
						if (!this.formData.amount) {
							this.errors.amount = '请选择标的金额';
							return false;
						}
						this.errors.amount = '';
						return true;
					case 'description':
						return this.validateDescription();
					default:
						return true;
				}
			},

			// 验证所有字段
			validateForm() {
				let isValid = true;

				// 验证必填字段
				const fields = ['phone', 'time', 'type', 'amount', 'description'];
				fields.forEach(field => {
					if (!this.validateField(field)) {
						isValid = false;
					}
				});

				return isValid;
			},

			// 处理表单提交
			handleSubmit(e) {
				e.preventDefault();

				if (this.validateForm()) {
					// 表单验证通过，可以提交数据
					uni.showLoading({
						title: '提交中...'
					});

					let formData = this.formData;
					formData.lawyerId = this.lawyer.id;
					appointment(formData).then(res => {
						if (res.code === 200) {
							uni.hideLoading();
							uni.showToast({
								title: '提交成功',
								icon: 'success',
								mask: true,
								duration: 2000
							});

							// 2秒后返回上一页
							setTimeout(() => {
								this.success(res.data);
							}, 2000);
						} else {
							uni.hideLoading();
							uni.showToast({
								title: res.msg,
								icon: 'none'
							});
						}
					})

				} else {
					// 表单验证失败，滚动到第一个错误位置
					this.scrollToError();
				}
			},

			// 重置表单
			handleReset() {
				this.formData = {
					phone: '',
					time: '',
					type: '',
					amount: '',
					description: ''
				};
				this.errors = {
					phone: '',
					time: '',
					type: '',
					amount: '',
					description: ''
				};
				this.timeSlotIndex = 0;
				this.typeIndex = 0;
				this.amountIndex = 0;
			},

			// 滚动到第一个错误位置
			scrollToError() {
				const errorFields = Object.keys(this.errors).filter(key => this.errors[key]);
				if (errorFields.length > 0) {
					const firstErrorField = errorFields[0];
					console.log('第一个错误字段:', firstErrorField);
				}
			}
		},
		onLoad(options) {
			let id = options.id;
			this.getLawyerInfo(id);
		}
	}
</script>

<style lang="less" scoped>
	/* 页面基础样式 */
	.consult-page {
		width: 750rpx;
		min-height: 100vh;
		margin: 0 auto;
		background-color: #F5F5F5;
		padding-top: 44rpx;
		box-sizing: border-box;

		/* 律师卡片 */
		.lawyer-card {
			display: flex;
			align-items: center;
			background-color: #fff;
			margin: 0 24rpx 32rpx;
			padding: 24rpx;
			border-radius: 16rpx;

			.lawyer-avatar {
				width: 96rpx;
				height: 96rpx;
				border-radius: 50%;
				margin-right: 20rpx;
			}

			.lawyer-info {
				.lawyer-name {
					font-size: 32rpx;
					font-weight: bold;
					color: #333;
					margin-bottom: 8rpx;
					display: block;
				}

				.stats {
					display: flex;
					align-items: center;

					.smile-icon {
						width: 32rpx;
						height: 32rpx;
						margin-right: 8rpx;
					}

					.good-count {
						font-size: 24rpx;
						color: #FF9900;
						margin-right: 32rpx;
					}

					.consult-count {
						font-size: 24rpx;
						color: #999;
					}
				}
			}
		}

		/* 表单容器 */
		.form-container {
			padding: 34rpx;

			.form-item {
				display: flex;
				background-color: #fff;
				border-radius: 16rpx;
				padding: 25rpx 31rpx;
				margin-bottom: 24rpx;
				align-items: center;
				flex-wrap: wrap;

				.label {
					font-size: 28rpx;
					color: #333;
					width: 180rpx;
				}

				.required {
					color: #ff4d4f;
				}

				.input {
					flex: 1;
					font-size: 26rpx;
					color: #333;
					height: 48rpx;
					padding: 0;
					margin: 0;
				}

				.error-message {
					width: 100%;
					font-size: 24rpx;
					color: #ff4d4f;
					margin-top: 8rpx;
					margin-left: 180rpx;
				}
			}

			/* 带箭头的表单项 */
			.arrow-item {
				flex-direction: row;
				align-items: center;

				.picker-view-container {
					flex: 1;
					display: flex;
					align-items: center;
					justify-content: space-between;
					min-height: 48rpx;
					/* 保持与输入框一致的高度 */
				}

				.picker-view {
					font-size: 26rpx;
					color: #CBCBCB;
					/* 未选择时的颜色 */
				}

				/* 选中状态的样式 - 颜色改为#333 */
				.picker-view.selected {
					color: #333;
				}

				.arrow {
					width: 24rpx;
					height: 40rpx;
					margin-left: 16rpx;
				}
			}

			/* 描述项 */
			.desc-item {
				flex-direction: column;
				align-items: flex-start;

				.desc-input {
					width: 100%;
					min-height: 160rpx;
					font-size: 26rpx;
					color: #333;
					line-height: 40rpx;
					padding: 0;
					margin: 0;
				}

				.desc-footer {
					width: 100%;
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-top: 8rpx;
				}

				.word-count {
					font-size: 24rpx;
					color: #999;
				}
			}

			/* 提交按钮 */
			.submit-btn {
				width: 100%;
				height: 88rpx;
				background: linear-gradient(315deg, #4975EC 0%, #97B3FF 100%);
				border-radius: 44rpx;
				color: #fff;
				font-size: 32rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				margin-top: 40rpx;
				border: none;
			}
		}
	}
</style>
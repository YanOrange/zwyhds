<template>
	<view class="debt-calculator">
		<!-- 顶部标题区域 -->
		<view class="header">
			<text class="subtitle">轻松计算</text>
			<image class="calc-icon" src="/static/icons/calculator.png" mode="widthFix"></image>
		</view>

		<!-- 表单区域 -->
		<view class="form-card">
			<view class="form-item">
				<text class="label">贷款金额</text>
				<view class="input-row">
					<input class="input" type="number" placeholder="请输入本金" v-model="form.principal"
						placeholder-style="color: #ccc" @input="handleInput" />
					<text class="unit">元</text>
				</view>
			</view>

			<view class="form-item">
				<text class="label">年利率</text>
				<view class="input-row">
					<input class="input" type="number" placeholder="请输入年利率" v-model="form.annualRate"
						placeholder-style="color: #ccc" step="0.01" @input="handleInput" />
					<text class="unit">%</text>
				</view>
			</view>

			<view class="form-item">
				<text class="label">还款期限</text>
				<view class="input-row">
					<input class="input" type="number" placeholder="请输入月数" v-model="form.term"
						placeholder-style="color: #ccc" @input="handleInput" />
					<text class="unit">月</text>
				</view>
			</view>

			<!-- 还款方式区域 - flex布局 -->
			<view class="form-item">
				<text class="label">还款方式</text>
				<view class="repayment-types-container">
					<button class="repayment-type" :class="{ 'active': activeRepaymentType === '等额本息' }"
						@click="activeRepaymentType = '等额本息'">
						等额本息
					</button>
					<button class="repayment-type" :class="{ 'active': activeRepaymentType === '等额本金' }"
						@click="activeRepaymentType = '等额本金'">
						等额本金
					</button>
				</view>
			</view>
		</view>

		<!-- 详细数据区域 -->
		<view class="detail-card">
			<text class="detail-title">详细数据</text>
			<view class="stats">
				<view class="stat-item blue">
					<text class="stat-label">总还款额</text>
					<text class="stat-value">{{ totalRepayment }}</text>
				</view>
				<view class="stat-item green">
					<text class="stat-label">总利息</text>
					<text class="stat-value">{{ totalInterest }}</text>
				</view>
			</view>
			<view class="detail-row">
				<view class="detail-item">
					<text class="detail-label">
						{{ activeRepaymentType === '等额本息'? '每月还款金额' : '首月还款金额' }}
					</text>
					<text class="detail-value">{{ monthlyPayment }}</text>
				</view>
				<view class="detail-item">
					<text class="detail-label">还款利率</text>
					<text class="detail-value">{{ interestRate }}</text>
				</view>
			</view>
		</view>

		<!-- 还款计划表入口 -->
		<view class="schedule-entry" v-if="showScheduleEntry">
			<button class="schedule-btn" @click="showSchedule = true">
				查看详细还款计划
			</button>
		</view>

		<!-- 还款计划表弹窗 -->
		<view class="schedule-modal" v-if="showSchedule">
			<view class="modal-content">
				<view class="modal-header">
					<text class="modal-title">还款计划表</text>
					<button class="close-btn" @click="showSchedule = false">×</button>
				</view>
				<view class="schedule-scroll">
					<view class="schedule-header">
						<text class="schedule-col">期数</text>
						<text class="schedule-col">还款金额</text>
						<text class="schedule-col">本金</text>
						<text class="schedule-col">利息</text>
						<text class="schedule-col">剩余本金</text>
					</view>
					<view class="schedule-body">
						<view class="schedule-row" v-for="(item, index) in repaymentSchedule" :key="index">
							<text class="schedule-col">{{ item.period }}</text>
							<text class="schedule-col">{{ item.payment.toFixed(2) }}元</text>
							<text class="schedule-col">{{ item.principal.toFixed(2) }}元</text>
							<text class="schedule-col">{{ item.interest.toFixed(2) }}元</text>
							<text class="schedule-col">{{ item.remaining.toFixed(2) }}元</text>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 操作按钮区域 -->
		<view class="button-group">
			<button class="btn calculate-btn" @click="calculate">计算</button>
			<button class="btn reset-btn" @click="reset">重置</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 表单数据
				form: {
					principal: '', // 本金
					annualRate: '', // 年利率(%)
					term: '' // 还款期限(月)
				},
				// 还款方式 - 默认选中等额本息
				activeRepaymentType: '等额本息',
				// 计算结果
				totalRepayment: '0.00元',
				totalInterest: '0.00元',
				monthlyPayment: '0.00元',
				interestRate: '0.00%',
				// 还款计划相关
				showScheduleEntry: false,
				showSchedule: false,
				repaymentSchedule: []
			};
		},
		methods: {
			// 输入处理
			handleInput() {
				// 输入变化时隐藏还款计划
				this.showSchedule = false;
			},

			// 计算逻辑
			calculate() {
				// 表单验证
				if (!this.form.principal || !this.form.annualRate || !this.form.term) {
					uni.showToast({
						title: '请填写完整信息',
						icon: 'none',
						duration: 2000
					});
					return;
				}

				const principal = parseFloat(this.form.principal);
				const annualRate = parseFloat(this.form.annualRate);
				const term = parseInt(this.form.term);

				// 验证数值有效性
				if (principal <= 0 || annualRate <= 0 || term <= 0) {
					uni.showToast({
						title: '请输入有效的数值',
						icon: 'none',
						duration: 2000
					});
					return;
				}

				// 计算月利率
				const monthlyRate = annualRate / 12 / 100;

				// 根据还款方式计算
				if (this.activeRepaymentType === '等额本息') {
					this.calculateEqualInstallment(principal, monthlyRate, term, annualRate);
				} else {
					this.calculateEqualPrincipal(principal, monthlyRate, term, annualRate);
				}

				// 显示还款计划入口
				this.showScheduleEntry = true;
			},

			/**
			 * 等额本息计算
			 * 公式：每月还款额 = [本金×月利率×(1+月利率)^还款月数]÷[(1+月利率)^还款月数 - 1]
			 */
			calculateEqualInstallment(principal, monthlyRate, term, annualRate) {
				// 计算每月还款额
				const monthlyPayment = principal * monthlyRate * Math.pow(1 + monthlyRate, term) /
					(Math.pow(1 + monthlyRate, term) - 1);

				// 计算总还款额
				const totalRepayment = monthlyPayment * term;

				// 计算总利息
				const totalInterest = totalRepayment - principal;

				// 生成还款计划
				this.generateEqualInstallmentSchedule(principal, monthlyRate, term, monthlyPayment);

				// 更新UI显示
				this.updateResultDisplay(
					totalRepayment,
					totalInterest,
					monthlyPayment,
					annualRate
				);
			},

			/**
			 * 等额本金计算
			 * 公式：每月还款额 = (本金÷还款月数) + (本金-已还本金)×月利率
			 */
			calculateEqualPrincipal(principal, monthlyRate, term, annualRate) {
				// 每月应还本金
				const monthlyPrincipal = principal / term;

				// 首月还款额
				const firstMonthPayment = monthlyPrincipal + principal * monthlyRate;

				// 计算总利息
				let totalInterest = 0;
				let remainingPrincipal = principal;

				// 生成还款计划并计算总利息
				this.repaymentSchedule = [];
				for (let i = 0; i < term; i++) {
					const interest = remainingPrincipal * monthlyRate;
					const payment = monthlyPrincipal + interest;
					totalInterest += interest;

					this.repaymentSchedule.push({
						period: i + 1,
						payment,
						principal: monthlyPrincipal,
						interest,
						remaining: remainingPrincipal - monthlyPrincipal
					});

					remainingPrincipal -= monthlyPrincipal;
				}

				// 计算总还款额
				const totalRepayment = principal + totalInterest;

				// 更新UI显示
				this.updateResultDisplay(
					totalRepayment,
					totalInterest,
					firstMonthPayment,
					annualRate
				);
			},

			/**
			 * 生成等额本息还款计划表
			 */
			generateEqualInstallmentSchedule(principal, monthlyRate, term, monthlyPayment) {
				this.repaymentSchedule = [];
				let remainingPrincipal = principal;

				for (let i = 0; i < term; i++) {
					// 当月利息
					const interest = remainingPrincipal * monthlyRate;
					// 当月本金
					const principalPayment = monthlyPayment - interest;

					this.repaymentSchedule.push({
						period: i + 1,
						payment: monthlyPayment,
						principal: principalPayment,
						interest,
						remaining: remainingPrincipal - principalPayment
					});

					remainingPrincipal -= principalPayment;
				}
			},

			/**
			 * 更新结果显示
			 */
			updateResultDisplay(totalRepayment, totalInterest, monthlyPayment, annualRate) {
				this.totalRepayment = totalRepayment.toFixed(2) + '元';
				this.totalInterest = totalInterest.toFixed(2) + '元';
				this.monthlyPayment = monthlyPayment.toFixed(2) + '元';
				this.interestRate = annualRate.toFixed(2) + '%';
			},

			// 重置表单
			reset() {
				this.form = {
					principal: '',
					annualRate: '',
					term: ''
				};
				this.activeRepaymentType = '等额本息';
				this.totalRepayment = '0.00元';
				this.totalInterest = '0.00元';
				this.monthlyPayment = '0.00元';
				this.interestRate = '0.00%';
				this.showScheduleEntry = false;
				this.showSchedule = false;
				this.repaymentSchedule = [];
			}
		}
	};
</script>

<style lang="less" scoped>
	.debt-calculator {
		padding: 32rpx;
		padding-bottom: 200rpx;
		background-color: #fff;
		min-height: calc(100vh - 44px);
		box-sizing: border-box;

		// 顶部标题
		.header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 32rpx;
			padding: 16rpx 0;

			.subtitle {
				font-size: 28rpx;
				color: #666;
				margin-right: 12rpx;
			}

			.title {
				font-size: 36rpx;
				font-weight: 600;
				color: #333;
				flex: 1;
			}

			.calc-icon {
				width: 56rpx;
				height: 56rpx;
			}
		}

		// 表单卡片
		.form-card {
			background: linear-gradient(120deg, #fff 0%, #EFF6FF 100%);
			box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
			border-radius: 24rpx;
			padding: 32rpx;
			margin-bottom: 32rpx;

			.form-item {
				margin-bottom: 32rpx;

				&:last-child {
					margin-bottom: 0;
				}

				.label {
					display: block;
					font-size: 30rpx;
					color: #333;
					margin-bottom: 12rpx;
					font-weight: 500;
				}

				.input-row {
					display: flex;
					align-items: center;

					.input {
						flex: 1;
						height: 80rpx;
						line-height: 80rpx;
						background: #fff;
						border: 1px solid #e5e7eb;
						border-radius: 12rpx;
						padding: 0 20rpx;
						font-size: 30rpx;
						color: #333;
						box-sizing: border-box;

						&:focus {
							border-color: #699cff;
							outline: none;
						}
					}

					.unit {
						margin-left: 12rpx;
						font-size: 30rpx;
						color: #666;
					}
				}

				// 还款方式容器 - flex布局
				.repayment-types-container {
					display: flex;
					gap: 16rpx;
					flex-wrap: wrap;
					align-items: center;
				}

				// 还款方式按钮样式
				.repayment-type {
					flex: 1;
					min-width: 160rpx;
					height: 80rpx;
					line-height: 80rpx;
					text-align: center;
					background: #e6f0ff;
					border-radius: 12rpx;
					font-size: 30rpx;
					color: #333;
					border: none;
					padding: 0;
					transition: all 0.3s ease;

					// 激活状态样式
					&.active {
						background: linear-gradient(270deg, #92AFFE 0%, #4F7AEE 100%);
						color: #fff;
						transform: translateY(-2rpx);
						box-shadow: 0 4rpx 8rpx rgba(105, 156, 255, 0.3);
					}
				}
			}
		}

		// 详细数据卡片
		.detail-card {
			background: linear-gradient(120deg, #fff 0%, #EFF6FF 100%);
			box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
			border-radius: 24rpx;
			padding: 32rpx;
			margin-bottom: 32rpx;

			.detail-title {
				font-size: 32rpx;
				font-weight: 600;
				color: #333;
				margin-bottom: 24rpx;
				position: relative;
				padding-bottom: 12rpx;

				&::after {
					content: "";
					position: absolute;
					left: 0;
					bottom: 0;
					width: 120rpx;
					height: 6rpx;
					background: #699cff;
					border-radius: 3rpx;
				}
			}

			.stats {
				margin-top: 34rpx;
				display: flex;
				justify-content: space-between;
				margin-bottom: 32rpx;

				.stat-item {
					width: calc(50% - 16rpx);
					border-radius: 16rpx;
					padding: 24rpx;

					.stat-label {
						font-size: 28rpx;
						margin-bottom: 8rpx;
						display: block;
					}

					.stat-value {
						font-size: 32rpx;
						font-weight: 600;
					}
				}

				.blue {
					background: #e6f3ff;
					color: #1f6eff;
				}

				.green {
					background: #eafff3;
					color: #12b76a;
				}
			}

			.detail-row {
				display: flex;
				justify-content: space-between;

				.detail-item {
					width: calc(50% - 16rpx);
					padding: 24rpx;

					.detail-label {
						font-size: 28rpx;
						color: #666;
						margin-bottom: 8rpx;
						display: block;
					}

					.detail-value {
						font-size: 32rpx;
						font-weight: 600;
						color: #333;
					}
				}
			}
		}

		// 还款计划入口
		.schedule-entry {
			margin-bottom: 32rpx;
			text-align: center;

			.schedule-btn {
				width: 100%;
				height: 80rpx;
				line-height: 80rpx;
				background: #f0f7ff;
				color: #1f6eff;
				border-radius: 12rpx;
				font-size: 28rpx;
				border: none;
			}
		}

		// 还款计划弹窗
		.schedule-modal {
			position: fixed;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			background: rgba(0, 0, 0, 0.5);
			display: flex;
			align-items: center;
			justify-content: center;
			z-index: 999;

			.modal-content {
				width: 90%;
				max-width: 600rpx;
				background: #fff;
				border-radius: 24rpx;
				max-height: 80vh;
				display: flex;
				flex-direction: column;

				.modal-header {
					padding: 24rpx;
					border-bottom: 1px solid #eee;
					display: flex;
					justify-content: space-between;
					align-items: center;

					.modal-title {
						font-size: 32rpx;
						font-weight: 600;
						color: #333;
					}

					.close-btn {
						width: 48rpx;
						height: 48rpx;
						line-height: 48rpx;
						text-align: center;
						font-size: 40rpx;
						color: #666;
						background: transparent;
						border: none;
						padding: 0;
					}
				}

				.schedule-scroll {
					flex: 1;
					overflow-y: auto;
				}

				.schedule-header,
				.schedule-row {
					display: flex;
					padding: 16rpx 24rpx;
					border-bottom: 1px solid #f5f5f5;

					.schedule-col {
						flex: 1;
						text-align: center;
						font-size: 26rpx;
						overflow: hidden;
						text-overflow: ellipsis;
						white-space: nowrap;
					}
				}

				.schedule-header {
					background: #f9fafb;

					.schedule-col {
						font-weight: 600;
						color: #666;
					}
				}

				.schedule-body {
					.schedule-row:nth-child(even) {
						background: #f9fafb;
					}
				}
			}
		}

		// 操作按钮
		.button-group {
			display: flex;
			justify-content: space-between;
			bottom: 46rpx;
			position: fixed;
			width: 100%;
			left: 50%;
			transform: translateX(-50%);

			.btn {
				width: calc(50% - 16rpx);
				height: 96rpx;
				line-height: 96rpx;
				text-align: center;
				border-radius: 16rpx;
				font-size: 32rpx;
				border: none;
				padding: 0;
				font-weight: 500;
			}

			.calculate-btn {
				background: linear-gradient(270deg, #92AFFE 0%, #4F7AEE 100%);
				color: #fff;
			}

			.reset-btn {
				background: #f0f0f0;
				color: #666;
			}
		}
	}
</style>
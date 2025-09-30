<template>
	<view class="question-page">
		<!-- 纠纷类型选择 -->
		<view class="form-item">
			<text class="label">纠纷类型</text>
			<picker class="pick" mode="selector" :range="disputeTypes" @change="onDisputeTypeChange">
				<view class="picker-view">
					{{ selectedDisputeType || '请选择您的纠纷类型' }}
				</view>
			</picker>
		</view>

		<!-- 事情描述 -->
		<view class="form-item">
			<text class="label">纠纷标题</text>
			<textarea class="title-textarea" placeholder="请通过文字写下事情的标题" v-model="askTitle"></textarea>
		</view>

		<!-- 事情描述 -->
		<view class="form-item">
			<text class="label">事情描述</text>
			<textarea class="desc-textarea" placeholder="请通过文字写下事情的背景及过程" v-model="descContent"></textarea>
		</view>

		<!-- 理想结果 -->
		<view class="form-item">
			<text class="label">理想结果</text>
			<textarea class="result-textarea" placeholder="请通过文字写出您期望想要的结果" v-model="resultContent"></textarea>
		</view>

		<!-- 提交按钮 -->
		<button class="submit-btn" @click="onSubmit">提交</button>
	</view>
</template>

<script>
	import {
		getConsultCategoryList,
		consultSubmit
	} from '@/api/consult/index.js';
	export default {
		data() {
			return {
				// 纠纷类型选项数组，可根据实际需求扩展
				disputeTypes: [],
				selectedDisputeType: "",
				descContent: "",
				askTitle: "",
				resultContent: "",
				tabList: []
			};
		},
		methods: {
			getConsultCategoryList() {
				return new Promise((resolve, rej) => {
					getConsultCategoryList().then(res => {
						if (res.code === 200) {
							let disputeTypes = [];
							let tabList = res.data;
							tabList.forEach(tab => {
								disputeTypes.push(tab.name)
							})
							this.disputeTypes = disputeTypes;
							this.tabList = tabList;
						} else {

						}
					})
				})

			},
			// 纠纷类型选择改变时触发
			onDisputeTypeChange(e) {
				this.selectedDisputeType = this.disputeTypes[e.detail.value];
			},
			// 提交按钮点击事件，可根据实际需求对接接口等逻辑
			onSubmit() {
				if (!this.selectedDisputeType) {
					uni.showToast({
						title: '请选择纠纷类型',
						icon: 'none'
					});
					return;
				}

				if (!this.askTitle.trim()) {
					uni.showToast({
						title: '请填写纠纷标题',
						icon: 'none'
					});
					return;
				}
				if (!this.descContent.trim()) {
					uni.showToast({
						title: '请填写事情描述',
						icon: 'none'
					});
					return;
				}
				if (!this.resultContent.trim()) {
					uni.showToast({
						title: '请填写理想结果',
						icon: 'none'
					});
					return;
				}

				let consultCategoryId = this.tabList.find(tab => tab.name == this.selectedDisputeType).id;

				let formData = {
					consultCategoryId: consultCategoryId,
					askTitle: this.askTitle,
					askContent: this.descContent,
					expectResult: this.resultContent
				}

				console.log("提交数据：", formData);
				consultSubmit(formData).then(res => {
					if (res.code === 200) {
						uni.showToast({
							title: '提交成功，请耐心等待回复',
							icon: 'none',
							mask: true,
							duration: 2000,
							success: () => {
								setTimeout(() => {
									uni.navigateBack({
										delta: 1
									});
								}, 2000);
							}
						});

					} else {

					}
				})
			}
		},
		onLoad() {
			this.getConsultCategoryList();
		}
	}
</script>

<style scoped>
	.question-page {
		padding: 20rpx;
		background: #F5F6F8;
		min-height: calc(100vh - 44px);
		box-sizing: border-box;
	}

	.form-item {
		margin-bottom: 30rpx;
		background-color: #fff;
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		border-radius: 20rpx 20rpx 20rpx 20rpx;
		padding: 15rpx 31rpx;
	}

	.pick {
		flex: 1;
	}

	.label {
		display: block;
		margin-bottom: 10rpx;
		width: 150rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 26rpx;
		color: #3D3D3D;
	}

	.picker-view {
		width: 100%;
		height: 80rpx;
		line-height: 80rpx;
		padding: 0 20rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 22rpx;
		color: #A4A4A4;
	}


	.title-textarea {
		flex: 1;
		height: 36rpx;
		border: 1px solid #eee;
		border-radius: 10rpx;
		padding: 20rpx;
		font-size: 28rpx;
		color: #333;
	}

	.desc-textarea,
	.result-textarea {
		flex: 1;
		min-height: 200rpx;
		border: 1px solid #eee;
		border-radius: 10rpx;
		padding: 20rpx;
		font-size: 28rpx;
		color: #333;
	}

	.uni-textarea-placeholder {
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 22rpx;
		color: #A4A4A4;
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
	}
</style>
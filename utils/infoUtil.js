export default {
	// 初始化基础信息
	async init() {
		console.log('开始获取OA')
		const baseInfo = {
			ua: this.getUA(),
			conv_time:new Date().getTime(),
			app_version: this.getAppVersion(),
			platform: 'android'
		};

		// 存储到本地缓存
		uni.setStorageSync('baseInfo', baseInfo);
		console.log('获取OA完毕')
		return baseInfo;
	},

	// 获取用户代理UA
	getUA() {
		try {
			const systemInfo = uni.getSystemInfoSync();
			// 组合完整UA信息（部分设备原生UA可能不完整）
			return systemInfo.ua;
		} catch (e) {
			return 'unknown-ua';
		}
	},

	// 获取APP版本
	getAppVersion() {
		try {
			const manifest = uni.getAppBaseInfo();
			return manifest.versionName || '1.0.0';
		} catch (e) {
			return '1.0.0';
		}
	}
};
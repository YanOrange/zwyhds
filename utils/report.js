import infoUtil from './infoUtil';
import {
	report
} from '@/api/user/index.js'

// 推广方上报接口（替换为实际接口）
const REPORT_API = 'https://promoter-domain.com/report';

export default {
	// 初始化信息（确保UA和IP已获取）
	async init() {
		let info = uni.getStorageSync('baseInfo');
		if (!info) {
			info = await infoUtil.init();
		}
		return info;
	},

	// 通用上报方法
	async report(eventType, extraData = {}) {
		try {
			// 获取基础信息（UA+IP）
			const baseInfo = await this.init();

			// 构造上报数据
			const reportData = {
				...baseInfo,
				event_type: eventType, // 事件类型
				...extraData // 额外业务参数
			};

			// 调用上报接口
			const res = await report({
				reportData
			});
		} catch (e) {
			console.error(`[上报异常] 事件: ${eventType}`, e);
		}
	},
};
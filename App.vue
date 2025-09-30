<script>
	import {
		mapGetters
	} from 'vuex'
	import infoUtil from '@/utils/infoUtil';

	const authRequiredPaths = [
		'/pages/lawyer/appointment',
		'/pages/consult/public',
		'/pages/mine/eval',
		'/pages/mine/fav',
		'/pages/mine/consult-answer',
		'/pages/mine/appointment',
		'/pages/mine/subscription',
		'/pages/mine/consult-eval',
		'/pages/account-setting/account-setting',
		'/pages/feedback/feedback'
	];

	export default { 
		onLaunch: function() {
			console.log('App Launch')
			let info = uni.getStorageSync('baseInfo');
			if (!info||!info.conv_time) {
				infoUtil.init();
			}
			// 监听中间tabBar按钮点击
			uni.onTabBarMidButtonTap(() => {
				// 1. 跳转页面
				uni.navigateTo({
					url: '/pages/consult/public'
				});
			});
			// 初始化时检查登录状态
			this.checkLoginStatus()
			// 拦截 navigateTo 跳转
			uni.addInterceptor('navigateTo', {
				invoke: (args) => {
					// args 为 navigateTo 的参数对象，包含 url 等信息
					const url = args.url
					// 判断目标页面是否需要登录（可自定义规则，比如 url 中包含需要权限的路径）
					const needAuth = authRequiredPaths.some(path => url.includes(path));
					// const needAuth = url.includes('/pages/mine/mine') // 示例：个人中心页面需要登录

					if (needAuth && !this.isLogin) {
						// 未登录，拦截跳转并跳转到登录页
						uni.navigateTo({
							url: `/pages/login/login?redirect=${encodeURIComponent(url)}`
						})
						return false // 阻止原跳转
					}
					return true // 允许跳转
				}
			})

			// 拦截 switchTab 跳转
			uni.addInterceptor('switchTab', {
				invoke: (args) => {
					// args 为 navigateTo 的参数对象，包含 url 等信息
					const url = args.url
					// 判断目标页面是否需要登录（可自定义规则，比如 url 中包含需要权限的路径）
					const needAuth = authRequiredPaths.some(path => url.includes(path));

					if (needAuth && !this.isLogin) {
						// 未登录，拦截跳转并跳转到登录页
						uni.navigateTo({
							url: `/pages/login/login?redirect=${encodeURIComponent(url)}`
						})
						return false // 阻止原跳转
					}
					return true // 允许跳转
				}
			})
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		},
		computed: {
			...mapGetters(['isLogin'])
		},
		methods: {
			// 检查登录状态
			checkLoginStatus() {
				const token = uni.getStorageSync('token')
				const refreshToken = uni.getStorageSync('refreshToken')

				if (token && refreshToken) {
					this.$store.commit('setToken', token)
					this.$store.commit('setRefreshToken', refreshToken)
					this.$store.dispatch('getUserInfo')
				}
			}
		}
	}
</script>

<style>
	/*每个页面公共css */
</style>
<template>
	<view class="privacy-page">
		<!-- 顶部导航栏 -->
		<!-- <view class="navbar">
      <view class="back-btn" @click="navigateBack">
        <text class="iconfont">←</text>
      </view>
      <text class="navbar-title">隐私政策</text>
      <view class="empty-btn"></view>
    </view> -->

		<!-- 内容区域 -->
		<scroll-view class="content-scroll" scroll-y="true" enhanced show-scrollbar="false"
			:scroll-with-animation="true">
			<view class="privacy-container">
				<!-- 标题和日期 -->
				<view class="policy-header">
					<text class="policy-title">“债务优化师”用户隐私政策</text>
					<view class="date-wrapper">
						<text class="date-item">最近更新日期：2025年08月24日</text>
						<text class="date-item">生效日期：2025年08月24日</text>
					</view>
				</view>

				<!-- 摘要部分 -->
				<view class="section">
					<text class="section-title">摘要：</text>
					<text class="section-content">
						福建重茂律师事务所（以下简称“我们”）非常重视保护您的隐私和个人信息。我们将通过本摘要向您简单、直观的说明本《隐私政策》的主要内容。我们非常注重客户（“客户”或“您”）的信息，保护客户的个人信息是我们重要的目标，同时，我们认为客户提供的信息能够帮助我们为客户提供更好的产品与服务。因此，我们根据《中华人民共和国个人信息保护法》、《中华人民共和国网络安全法》等法律法规，并参考《信息安全技术个人信息安全规范》（GB/T35273-2020）等国家标准，制定了《隐私政策》（“本政策”）以保护客户的个人信息。我们尽量以通俗易懂、清晰简明的方式展示本政策。针对个人敏感信息，本政策将向您说明我们会如何处理（包括收集、存储、使用、加工、传输、提供、公开、删除等）您的信息，并说明您享有的权利。
					</text>
				</view>

				<!-- 我们收集您的个人信息种类 -->
				<view class="section">
					<text class="section-title">我们收集您的个人信息种类</text>

					<!-- 一、基本产品或服务需提供的信息 -->
					<view class="subsection">
						<text class="subsection-title">一、基于基本产品或服务需要，您须提供的个人信息种类：</text>
						<text class="section-content">
							联系电话（以登录后您选择的产品或服务展示界面内容为准）；个人信息是指以电子或者其他方式记录的与已识别或者可识别的自然人有关的各种信息，不包括匿名化处理后的信息。敏感个人信息是指一旦泄露或者非法使用，容易导致自然人的人格尊严受到侵害或者人身、财产安全受到危害的个人信息，包括生物识别、宗教信仰、特定身份、医疗健康、金融账户、行踪轨迹等信息，以及不满十四周岁未成年人的个人信息。
						</text>
						<text class="section-content">
							为避免疑义，本政策提及的部分个人信息可能并非客户本人的个人信息，客户应在此确认并保证，客户提供给我们的所有信息包括但不限于客户自身和/或其他相关主体的数据和个人信息（如有），均已根据适用的法律法规及监管要求取得了所需的授权和/或同意，就适用本政策之目的，我们无需进一步获得其他相关方的授权和/或同意。如果客户提供了非客户本人的个人信息，则客户应已取得了他人的正式许可，并已告知该人士我们将如何使用其信息。客户所提供的他人信息也适用本政策。
						</text>
						<text class="section-content">
							如您选择不提供或不同意采集、使用以上个人信息，则无法提供相应产品或服务。除法律法规另有规定外，在收集和使用您的个人信息前，我们会征得您授权同意。
						</text>
						<text class="section-content">我们收集和使用您的个人信息的种类场景如下，相应收集使用的个人信息详见正文第一部分：</text>
						<view class="list-container">
							<view class="list-item">1、为您提供您所需要的产品或服务；</view>
							<view class="list-item">2、我们与第三方开展其他业务合作，根据具体业务场景需要及法律法规的要求，在必要时我们将单独获得您的授权。</view>
						</view>
					</view>

					<!-- 二、自主填写的信息 -->
					<view class="subsection">
						<text class="subsection-title">二、根据您选择的产品或服务类型，可能需要您自主填写：</text>
						<text class="section-content">
							家庭情况、收入情况、逾期信息、信用卡信息、贷款信息等（以登录后您选择的产品或服务展示界面内容为准）。您可以自主选择是否提供上述信息，如果你拒绝提供上述信息，则无法为您提供部分产品或服务。
						</text>
					</view>
				</view>

				<!-- 我们如何收集和使用您的个人信息 -->
				<view class="section">
					<text class="section-title">我们如何收集和使用您的个人信息</text>
					<text class="section-content">
						除法律法规另有规定外，在收集和使用您的个人信息前，我们会征得您授权同意。我们收集和使用您的个人信息的种类场景如下，相应收集使用的个人信息详见正文第一部分：
					</text>
					<view class="list-container">
						<view class="list-item">1、为您提供您所需要的产品或服务；</view>
						<view class="list-item">2、我们与第三方开展其他业务合作，根据具体业务场景需要及法律法规的要求，在必要时我们将单独获得您的授权。</view>
					</view>
				</view>

				<!-- 系统权限说明 -->
				<view class="section">
					<text class="section-title">系统权限说明</text>
					<text class="section-content">
						我们在提供产品和产品或服务过程中，您可能需要同意我们使用以下系统权限，以便为您提供持续稳定的服务支持，同时有助于我们不断改善自身服务，使您在使用我们服务过程中获得最优体验，我们需要您同意我们使用的系统权限内容及用途如下：
					</text>
					<view class="list-container">
						<view class="list-item">1、访问网络链接：用于数据交互和服务器通信，实现联网功能，保障软件与服务的正常运行；</view>
						<view class="list-item">2、获取网络信息状态：读取网络信息，用于保障APP基础功能，保障软件与服务的正常运行；</view>
						<view class="list-item">3、获取当前wifi接入状态:用于数据交互和服务器通信，保障软件和服务的正常运行；</view>
						<view class="list-item">4、访问设备的手机功能：用于标识用户的唯一性 ，保障服务的正常使用，运行以及账号安全，改进及优化服务体验，提供更好的用户服务；</view>
						<view class="list-item">5、访问位置权限：收集地理位置信息，为统计用户分布情况，便于优化服务内容；</view>
						<view class="list-item">6、访问相机以及相册权限：用于用户更换头像、拍摄或编辑图片和视频。上述均为敏感权限，我们仅在您使用对应功能所需时开启；</view>
						<view class="list-item">7、访问麦克风或录音权限： 用户可以交互发送语音、进行音频录制，更好服务用户。该权限，我们仅在您使用对应功能需要时开启；</view>
						<view class="list-item">8、应用程序读写SD卡 ：用于储存和查看关键标识信息。以保障服务的正常使用、运行以及账号安全；</view>
						<view class="list-item">9、允许程序访问设备信息（IMEI/OAID/android ID/ICCID/运行中的进程、SIM 卡 IMSI 信息）:
							首次进入app时进行授权申请，读取设备识别码和手机设备相关信息，用于数据分析，为用户提供更好的服务。</view>
					</view>
					<text class="section-content">
						若您不希望我们继续获取某项权限，您可以通过所使用的设备随时选择关闭已开启的权限或对权限进行管理，但您关闭部分权限时，可能会影响您使用软件部分服务。
					</text>
				</view>

				<!-- 概述部分 -->
				<view class="section">
					<text class="section-title">概述：</text>
					<view class="subsection">
						<text class="subsection-title">一、隐私保护原则</text>
						<text class="section-content">
							我们深知个人信息对用户(以下简称“您”)的重要性，并会尽全力保护您对个人信息的安全可控。我们会恪守以下原则保护您的个人信息：权责一致原则、目的明确原则、选择同意原则、最少必要原则、确保安全原则、主体参与原则、公开透明原则等，并将采取相应的安全保护措施来保护您的个人信息。
						</text>
					</view>
					<view class="subsection">
						<text class="subsection-title">二、政策同意条款</text>
						<text class="section-content">
							您在使用我们的产品或服务前，建议您仔细阅读并了解《隐私政策》正文所有条款。一旦您使用或继续使用我们的产品或服务，即表示您同意我们按照本政策（包括后续修订内容）处理您的个人信息。
						</text>
					</view>
					<view class="subsection">
						<text class="subsection-title">三、其他相关协议</text>
						<text class="section-content">
							在您使用我们的产品或服务时，除本政策外，我还会在相应的业务场景与您签署《注册协议》、《个人信息授权书》等其他协议或相关产品或服务条款约定处理您的个人信息的相关事项，与本政策共同组成您的个人信息相关授权内容。
						</text>
					</view>
					<view class="subsection">
						<text class="subsection-title">四、本政策适用范围</text>
						<text
							class="section-content">（一）本政策适用于平台向您提供各项产品或服务，包括我们债务优化师应用程序（App）、微信平台账号、小程序及其他各类由我们运营和管理的网站、客户端和页面（以下统称为“我们”），以及我们通过合作单位提供的所有产品/产品或服务。适用的时间为您初次登录或注册平台账号，至您的产品或服务完毕。</text>
						<text class="section-content">
							（二）当您在使用平台接受合作单位提供的产品或服务时，合作单位可能会通过平台收集您的电话号码及其他合作单位为您提供具体产品或服务所必需的信息。在经过您的明示同意后，合作单位可收集您的相关个人信息。如您拒绝，将可能会导致您无法通过我们平台上使用合作单位提供的具体产品或服务，但这不影响您使用平台的其他产品或服务。
						</text>
						<text class="section-content">
							对于您在使用合作单位产品或服务时主动提供给合作单位的相关信息，平台将视为您允许该合作单位收集这些信息。对于合作单位在向您提供产品或服务时处理您的个人信息的行为，您可关注合作单位的个人信息处理规则。如您对该合作单位的产品/产品或服务或其处理您个人信息的行为有异议，或其违反相关法律法规或与您之间的其他约定，您可与该合作单位协商解决或对其采取合法的法律措施；我们将尽商业上合理的努力推动合作单位解决问题。
						</text>
					</view>
				</view>

				<!-- 正文部分 -->
				<view class="section">
					<text class="section-title">正文：</text>
					<text class="section-content">本政策将帮助您了解以下内容：</text>
					<view class="list-container">
						<view class="list-item">1、我们如何收集和使用您的个人信息</view>
						<view class="list-item">2、信息保护和储存</view>
						<view class="list-item">3、您的权利</view>
						<view class="list-item">4、信息的共享、转让与委托处理</view>
						<view class="list-item">5、信息披露与保密</view>
						<view class="list-item">6、账号注销渠道及时效</view>
						<view class="list-item">7、未成年人隐私权特别约定</view>
						<view class="list-item">8、修订</view>
						<view class="list-item">9、效力和适用</view>
						<view class="list-item">10、联系我们</view>
						<view class="list-item">11、法律管辖</view>
						<view class="list-item">12、开发</view>
					</view>

					<!-- 1、我们如何收集和使用您的个人信息 -->
					<view class="detail-section">
						<text class="detail-title">1、我们如何收集和使用您的个人信息</text>

						<view class="detail-subsection">
							<text class="detail-subtitle">1.1 您同意并授权我们通过发送服务链接的方式向您收集和使用您的下列信息：</text>
							<text
								class="section-content">1.1.1因我们与您提供债权债务优化服务的单位系合作关系，因此，本次服务链接也系根据您对服务单位的授权而生成，在您点击我们发送的服务链接“接受并同意”隐私政策和个人信息授权委托书所有条款后，根据服务单位要求，输入您注册或提供的手机号码，点击获取验证码并输入，根据您的授权，我们会从服务单位处获取您授权共享的账户信息（头像、昵称），完成登录。</text>
							<text
								class="section-content">1.1.2登录完成，为提供服务的需要，您需要通过登录后的界面提示如实填写完成您的信息，包括但不限于经您的姓名、身份信息、债务类型、债务金额、欠款平台数、逾期时间等（实际需要填写内容以实际展示界面为准），同意我们将信息保存至“平台名称”客户服务管理系统，并可以将您所提供的信息同步至您的服务单位为您提供服务。</text>
							<text
								class="section-content">1.1.3我们为了提供服务及改进服务质量的合理需要而获得的您的其他信息，包括您与客服联系时您提供的相关信息，您参与问卷调查时向我们发送的问卷答复信息，以及您与我们的关联方、我们合作伙伴互动时我们取得您授权或依据法律共享获得的相关信息。</text>
							<text class="section-content">1.1.4基于服务需要，我们可能会使用您的身份信息、联系信息，并通过电话、短信等方式与您联系。</text>
							<text
								class="section-content">1.1.5基于服务需要，启动app前台运行时，我们需要收集您的个人信息类型：设备Mac地址，设备序列号，IMEI，网络状态等，个人常用设备信息（包括硬件型号、设备MAC地址、操作系统类型、软件列表、唯一设备识别码（如IMEI/android
								ID/IDFA/OPENUDID/GUID、SIM卡IMSI信息等在内的描述个人常用设备基本情况的信息）。使用目的：用户行为数据分析，提高产品质量。</text>
							<text
								class="section-content">1.1.6我们通过1.1.1和1.1.2所述的方式获取您的信息时，不会保存您的登录账户，登录账户的信息和数据的获取是一次性的，除非得到您的再次授权，否则我们不会以您的名义发起登录而采集您的信息。</text>
							<text
								class="section-content">1.1.7业务功能一：账号注册、登录。当客户账号注册时，视客户注册APP时，我们需要收集账号密码、手机号码、短信验证码。</text>
							<text
								class="section-content">1.1.8业务功能二：进件预约申请，当客户为自身而使用“立即预约”操作时，客户需要向我们提供：联系方式、个人案件相关信息（事情经过、案件标的金额和债务相关金额），以便律师后台阅览提升与您沟通的案件顺畅性；</text>
						</view>

						<view class="detail-subsection">
							<text class="detail-subtitle">1.2 征得授权同意的例外</text>
							<text class="section-content">1.2.1根据相关法律法规规定，以下情形中收集您的信息无需征得您的授权同意：</text>
							<view class="list-container">
								<view class="list-item">1.2.1.1与国家安全、国防安全有关的；</view>
								<view class="list-item">1.2.1.2与公共安全、公共卫生、重大公共利益有关的；</view>
								<view class="list-item">1.2.1.3与犯罪侦查、起诉、审判和判决执行等有关的；</view>
								<view class="list-item">1.2.1.4出于维护信息主体或其他个人的生命、财产等重大合法权益但又很难得到您本人同意的；</view>
								<view class="list-item">1.2.1.5所收集的信息是您自行向社会公众公开的；</view>
								<view class="list-item">1.2.1.6从合法公开披露的信息中收集信息的，如合法的新闻报道、政府信息公开等渠道；</view>
								<view class="list-item">1.2.1.7根据您的要求签订合同和提供服务所必需的；</view>
								<view class="list-item">1.2.1.8为合法的新闻报道所必需的；</view>
								<view class="list-item">
									1.2.1.9学术研究机构基于公共利益开展统计或学术研究所必要，且对外提供学术研究或描述的结果时，对结果中所包含的信息进行去标识化处理的；</view>
								<view class="list-item">1.2.1.10法律法规规定和合作单位平台规定的其他情形。</view>
							</view>
						</view>

						<view class="detail-subsection">
							<text class="detail-subtitle">1.3 其他用途</text>
							<text class="section-content">1.3.1若您提供的信息中含有其他用户的个人信息，在向我们提供这些个人信息之前，您需确保您已经取得合法的授权。</text>
							<text
								class="section-content">1.3.2若我们将信息用于本政策未载明的其他用途，或者将基于特定目的收集而来的信息用于其他目的，或者我们主动从第三方处获取您的个人信息，均会事先获得您的同意。</text>
							<text
								class="section-content">1.3.3若我们从第三方处间接获取您的信息的，我们会在收集前明确以书面形式要求该第三方在已依法取得您同意后收集个人信息，并向您告知共享的信息内容，且涉及敏感信息的在提供给我们使用前需经过您的明确确认，要求第三方对个人信息来源的合法性和合规性作出承诺，如第三方有违反行为的，我们会明确要求对方承担相应法律责任；同时，我们的专业安全团队对个人信息会进行安全加固（包括敏感信息报备、敏感信息加密存储、访问权限控制等）。我们会使用不低于我们对自身用户个人信息同等的保护手段与措施对间接获取的个人信息进行保护。</text>
						</view>

						<view class="detail-subsection">
							<text class="detail-subtitle">1.4 法律法规规定的其他情形</text>
							<text
								class="section-content">1.4.1请知悉，根据适用的法律，若我们对个人信息采取技术措施和其他必要措施进行处理，使得数据接收方无法重新识别特定个人且不能复原，或我们可能会对收集的信息进行去标识化地研究、统计分析和预测，用于改善我们服务界面的内容和布局，为商业决策提供产品或服务支撑，以及改进我们的产品和服务（包括使用匿名数据进行机器学习或模型算法训练），则此类处理后数据的使用无需另行向您通知并征得您的同意。</text>
						</view>
					</view>

					<!-- 2、信息保护和存储 -->
					<view class="detail-section">
						<text class="detail-title">2、信息保护和存储</text>
						<text
							class="section-content">2.11为保障您的信息安全，我们会采取各种合理的物理、电子和管理方面的安全措施来保护您的信息，使您的信息不会被泄露、毁损或者丢失。对可能接触到您的信息的员工或外包人员也采取了严格管理，包括根据岗位的不同采取不同的权限控制，与他们签署保密声明，监控他们的操作情况等措施。</text>
						<text
							class="section-content">2.12您的信息存储于中国境内的产品或服务器上，为了安全及备份的需要，我们可能将您的信息和资料储存到旗下具备相应安全措施的公司的产品或服务器（阿里云）上。</text>
						<text
							class="section-content">2.13平台为您提供产品或服务之目的在法律法规允许范围内所必须且最短的期间内保存您的个人信息，我们需要在业务存续期间保存您的个人信息，以向您提供相应的产品或服务、保障您的账号安全和平台系统安全，若您不愿意平台保留您信息的，可以与平台联系或直接注销账号。</text>

						<text class="detail-subtitle">2.2 接入第三方SDK清单</text>
						<text class="section-content">MSA移动安全联盟SDK(图片处理com.asus.msa)</text>
						<text
							class="section-content">使用目的：用于MSA移动安全联盟推送设备oaid生成收集的方式：自动收集收集的个人信息类型：唯一设备识别码所属公司/机构：MSA移动安全联盟所属公司/机构：数字天堂（北京）网络技术有限公司</text>
						<text class="section-content">DCloud(io.dcloud)</text>
						<text class="section-content">使用目的：提供统计分析服务，并通过应用启动数据及异常错误日志分析改进性能和用户体验，为用户提供更好的服务</text>
						<text
							class="section-content">收集的方式：自动收集收集的个人信息类型：设备唯一识别码（IMEI/Android_ID/ANDROIDID/DEVICE_ID/IDFA、SIM序列号、OAID）所属公司/机构：数字天堂（北京）网络技术有限公司OpenSDK个人信息处理规则(qq.com)</text>
						<text class="section-content">企业微信SDK</text>
						<text class="section-content">企业SDK是腾讯为移动开发者提供的公共组件和服务库，企业可在自建的app引</text>
						<text class="section-content">使用场景：提交案件信息，立即预约成功时；</text>
						<text
							class="section-content">使用目的：使用APP唤起相关的Appappid、IMEI、系统版本接口传输深圳市腾讯计算机系统有限公司。App将展示企业微信工作人员账号，您长按识别将跳转跳转微信。</text>
						<text class="section-content">极光推送SDK</text>
						<text class="section-content">极光推送SDK可以轻松地通过极光推送完成运营推送工作</text>
						<text class="section-content">使用场景：进件、预约期间、公告等各类主要业务场景</text>
						<text
							class="section-content">使用目的：APP及时收到动态消息IMEI、系统版本接口传输深圳市和讯华谷信息技术有限公司极光隐私政策(jiguang.cn)RNDeviceInfoSDK（开源组件）ReactNative版的设备信息获取组件</text>
						<text class="section-content">获取信息：获取IMEI、系统版本、手机型号、网络、是否开启位置服务、设备存储等。</text>
						<text
							class="section-content">okhttp、okio、RNFetchBlob、AndroidSupportLibraryCompat、ReactNative、SoLoader、rn-fetch-blob（开源组件）网络传输工具以及便捷开发</text>
						<text class="section-content">使用场景：网络数据传输、底层数据传输、网络请求等</text>
						<text class="section-content">使用目的：网络数据传输、底层数据传输、网络请求以及开发必要基础组件数据流///</text>

						<text class="detail-subtitle">2.3 我们获取的设备权限</text>
						<text
							class="section-content">2.31为向客户提供便捷、优质的服务，我们可能会调用客户设备上的一些权限。在客户使用相应功能时会看到弹窗提醒，询问客户是否授权。客户可以在客户端或设备的设置功能中选择关闭部分或全部权限。在不同设备中，上述权限的开启和关闭方式可能有所不同，具体请参考设备及系统开发方的说明或指引。为保障平台功能实现与安全稳定运行的目的，我们可能会申请或使用设备的权限。</text>
						<text
							class="section-content">2.32我们在以下列表中展示平台可能申请、使用的设备权限。随着平台的升级，如申请或使用的设备权限类型与目的发生变动，我们将及时更新列表。</text>
					</view>

					<!-- 3、您的权利 -->
					<view class="detail-section">
						<text class="detail-title">3、您的权利</text>
						<text
							class="section-content">我们深知您对个人信息权益的重视，我们将参照中国相关的法律、法规、监管规定、行业标准，保障您在我们个人信息处理活动中的权利。</text>
						<text class="section-content">您有权按以下方式行使相关权利：</text>

						<text class="detail-subtitle">3.1 知情权</text>
						<text
							class="section-content">您有权了解我们对您的个人信息的处理情况。我们通过本政策向您说明了我们如何以收集、使用、保存、提供等方式处理您的个人信息，以及我们为您提供的查询、更新、删除和保护这些个人信息的方式。</text>
						<text class="section-content">您可通过App内【我的-设置】路径查看本政策，以知悉我们如何收集您的信息、收集了哪些信息以及对您个人信息如何处理。</text>

						<text class="detail-subtitle">3.2 决定权</text>
						<text
							class="section-content">您有权限制或拒绝我们对您的个人信息进行处理。您在下载并打开我们的App并阅读本政策后，有权拒绝同意本政策，我们将无法处理您的个人信息。如您同意使用我们的产品或服务，我们将按制定的个人信息处理规则进行个人信息处理。您也有权直接申请注销您的账户。如果您需要注销账号，你可以从【我的-设置】路径进行注销。</text>

						<text class="detail-subtitle">3.3 查阅、复制权</text>
						<text
							class="section-content">您可通过App内【我的-设置】路径查看本政策，以查阅、复制的形式了解我们如何收集您的个人信息、收集了哪些个人信息以及对您个人信息如何处理。</text>

						<text class="detail-subtitle">3.4 更正、补充权</text>
						<text
							class="section-content">若您发现我们处理的您的个人信息不准确或者不完整的，您可进行更正、补充，我们有权对您要求更正、补充的个人信息进行核实。您也可通过联系客服电话进行处理。</text>

						<text class="detail-subtitle">3.5 解释权</text>
						<text
							class="section-content">您可以要求我们对个人信息处理规则的内容进行解释说明。我们通过本政策向您说明了我们对您的个人信息的处理规则，包括如何以收集、使用、保存、提供等方式处理您的个人信息，以及我们为您提供的查询、更新、删除和保护这些个人信息的方式。</text>
						<text class="section-content">如果通过上述途径仍然无法解决您的问题，您可通过联系客服电话进行处理。</text>
					</view>

					<!-- 4、信息的共享、转让与委托处理 -->
					<view class="detail-section">
						<text class="detail-title">4、信息的共享、转让与委托处理</text>

						<text class="detail-subtitle">4.1 信息的共享</text>
						<text
							class="section-content">您同意并授权平台在下列情况下将您的信息与第三方共享，在信息共享过程中，我们将严格采取国家现行法律法规要求的数据传输信息方法，也采用合同约定方式严格要求信息接收方在法律法规的规定下保护您的信息，请您了解，共享个人信息仅在下列场景中发生，本身不会对您带来高危风险，如果信息接收方给你造成了任何损失，您可向我们反馈或与该第三方协商解决或对其采取合法的法律措施，我们将尽商业上合理的努力推动第三方解决问题：</text>
						<view class="list-container">
							<view class="list-item">4.1.1
								基于您的自主选择，为了向您提供合作单位产品或服务的需要，将共享的信息包含本政策1.1.2条所列信息给合作单位使用，且您同意合作单位通过电话联系与您沟通具体服务需求，合作单位详见具体服务提交界面。
							</view>
							<view class="list-item">4.1.2 只有共享您的信息，合作单位才能为您提供您自主选择的产品或服务，或协调您与他人的纠纷或争议；</view>
							<view class="list-item">4.1.3 为维护平台其他用户的合法权益；</view>
							<view class="list-item">4.1.4 为遵守适用的法律法规、法院裁定或其他法律程序的规定、相关政府机关的要求。</view>
						</view>

						<text class="detail-subtitle">4.2 信息的转让</text>
						<text class="section-content">我们不会将您的个人信息转让给任何公司、组织和个人，但以下情况除外：</text>
						<view class="list-container">
							<view class="list-item">4.2.1事先获得您的明确同意；</view>
							<view class="list-item">4.2.2根据法律法规或强制性的行政或司法要求；</view>
							<view class="list-item">
								4.2.3在涉及资产转让、收购、兼并、重组或破产清算时，如涉及到个人信息转让，我们会向您告知有关情况，并要求新的持有您个人信息的公司、组织继续受本政策的约束。如变更个人信息的处理目的、处理方式时，我们将要求该公司、组织重新取得您的明确同意。
							</view>
						</view>

						<text class="detail-subtitle">4.3 委托处理</text>
						<text
							class="section-content">为了提升信息处理效率，降低信息处理成本，或提高信息处理准确性，我们可能会委托有能力的我们的合作单位或其他专业机构代表我们来处理信息。我们会通过书面协议、现场审计等方式要求受托公司遵守严格的保密义务及采取有效的保密措施，禁止其将这些信息用于未经您授权的用途。在委托关系解除时，受托公司不再保存个人信息。我们承诺对此负责。</text>
					</view>

					<!-- 5、信息的披露与保密 -->
					<view class="detail-section">
						<text class="detail-title">5、信息的披露与保密</text>
						<text class="section-content">5.1平台将根据法律法规规定对您的个人信息予以保密不会对外披露您的个人信息，但下列情形除外：</text>
						<view class="list-container">
							<view class="list-item">5.1.1 法律、法规、规章及其他规范性文件另有规定；</view>
							<view class="list-item">5.1.2 政府机关、司法机关及监管部门提出要求；</view>
							<view class="list-item">5.1.3 相关信息已成为公开信息；</view>
							<view class="list-item">5.1.4 本政策另有约定；</view>
							<view class="list-item">5.1.5获得您的同意需要对外披露的情况。</view>
						</view>

						<text
							class="section-content">5.2您应当了解，互联网环境并非百分之百安全，我们将尽力确保您的个人信息安全，如果因为我们的原因导致您的信息被损坏或泄露，导致您的合法权益受损，我们将承担相应的法律责任。如果发生个人信息安全事件，我们将按照法律法规的要求，及时向您告知：安全事件的基本情况和可能的影响、我们已采取或将要采取的处置措施、您可自主防范和降低风险的建议、对您的补救措施等。我们将及时将事件相关情况以邮件、信函、电话、推送通知等方式告知您，难以逐一告知个人信息主体时，我们会采取合理、有效的方式发布公告。同时，我们还将按照监管部门要求，上报个人信息安全事件的处置情况。</text>

						<text
							class="section-content">5.3请您务必妥善保管好您的注册手机号、用户名及其他身份要素。您在使用平台提供的产品或服务时，我们会通过您的用户名及其他身份要素来识别您的身份。一旦您泄露了前述信息，您可能会蒙受损失，并可能产生对您不利的法律后果。如您发现前述信息可能或已经泄露时，请您立即和我们取得联系，以便我们及时采取相应措施以避免或降低相关损失。</text>
					</view>

					<!-- 6、账号注销渠道及时效 -->
					<view class="detail-section">
						<text class="detail-title">6、账号注销渠道及时效</text>
						<text class="section-content">6.1 在app我的页面“设置”选项中可完成注销流程。</text>
						<text class="section-content">6.2 注销生效时间为1-14个工作日。</text>
						<text class="section-content">6.3
							您申请注销平台账号后，我们将停止为您提供产品或服务、停止使用、对外提供您的个人信息，并按照法律法规或监管部门规定执行后续信息的处理流程。</text>
					</view>

					<!-- 7、未成年人隐私权特别约定 -->
					<view class="detail-section">
						<text class="detail-title">7、未成年人隐私权特别约定</text>
						<text
							class="section-content">平台重视未成年人的个人信息保护，我们不会主动收集、处理未满18周岁未成年人的信息。如您为未成年人，建议请您的监护人仔细阅读本政策，并在征得您的监护人同意的前提下使用平台产品或服务或向平台提供信息。</text>
					</view>

					<!-- 8、修订 -->
					<view class="detail-section">
						<text class="detail-title">8、修订</text>
						<text
							class="section-content">平台可能根据法律法规的要求或业务运营的需求。不时会对本声明进行修订。对于涉及用户权益重大影响的隐私政策更新情形前，我们将选择在平台关联公司网站或者移动设备客户端等以公告或声明更新的方式予以公布而不再另行单独通知您，该等修订将在公布时即时生效。若您在本政策修订后继续访问平台网站及其相关网站、平台的移动设备客户端，或使用平台提供的任一产品或服务，您确认这代表您已充分阅读、理解并接受修改后的本政策并受之约束，如果您不同意相关修订，你应该停止使用平台产品或服务，并及时注销平台账号。</text>
					</view>

					<!-- 9、效力和适用 -->
					<view class="detail-section">
						<text class="detail-title">9、效力和适用</text>
						<text
							class="section-content">您应认真阅读并充分理解本隐私政策所有内容（特别是加粗字体内容）的意义以及由此产生的法律效力，自愿同意本政策。一旦您在线点击“同意”本隐私权保护声明即视为该等行为是您本人真实的意思表示，您同意承担由此带来的一切法律后果。</text>
					</view>

					<!-- 10、联系我们 -->
					<view class="detail-section">
						<text class="detail-title">10、联系我们</text>
						<text class="section-content">如您对本政策存在任何疑问，或对于您的个人信息处理存在任何投诉、意见，请通过以下渠道联系我们：</text>
						<text class="section-content">（1）app的“意见反馈”。</text>
						<text class="section-content">我们将在收到您的意见，在核实情况后， 10个工作日之内向您反馈。如果你不满意我们的产品或服务或答复。</text>
					</view>

					<!-- 11、法律管辖 -->
					<view class="detail-section">
						<text class="detail-title">11、法律管辖</text>
						<text class="section-content">因您与平台基于本政策的相关产品或服务而产生争议，您同意提交至杭州市人民法院管辖。</text>
					</view>
					
					<!-- 12、开发 -->
					<view class="detail-section">
						<text class="detail-title">12、开发</text>
						<text class="section-content">我们的产品基于DCloud uni-app(5+ App/Wap2App)开发，应用运行期间需要收集您的设备唯一识别码（IMEI/android ID/DEVICE_ID/IDFA、SIM 卡 IMSI 信息、OAID）以提供统计分析服务，并通过应用启动数据及异常错误日志分析改进性能和用户体验，为用户提供更好的服务。详情内容请访问《[DCloud App引擎隐私政策](https://dcloud.io/license/appprivacy.html)》</text>
					</view>

					<!-- 底部留白 -->
					<view class="bottom-space"></view>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 页面数据
			};
		},
		onLoad() {
			// 页面加载时执行
		},
		methods: {
			// 返回上一页
			navigateBack() {
				uni.navigateBack({
					delta: 1
				});
			}
		}
	};
</script>

<style lang="less" scoped>
	.privacy-page {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		background-color: #f5f5f5;
	}

	// 导航栏样式
	.navbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 100rpx;
		padding: 0 30rpx;
		background-color: #ffffff;
		border-bottom: 1px solid #eee;
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 999;

		.back-btn {
			width: 60rpx;
			height: 60rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 36rpx;
			color: #333;
		}

		.navbar-title {
			font-size: 36rpx;
			font-weight: bold;
			color: #333;
		}

		.empty-btn {
			width: 60rpx;
			height: 60rpx;
		}
	}

	// 滚动区域样式
	.content-scroll {
		flex: 1;
		margin-top: 50rpx;
		padding-bottom: 20rpx;
	}

	// 内容容器样式
	.privacy-container {
		width: 100%;
		padding: 30rpx;
		box-sizing: border-box;
	}

	// 政策标题和日期样式
	.policy-header {
		text-align: center;
		margin-bottom: 40rpx;

		.policy-title {
			font-size: 36rpx;
			font-weight: bold;
			color: #333;
			line-height: 60rpx;
		}

		.date-wrapper {
			margin-top: 20rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 10rpx;

			.date-item {
				font-size: 26rpx;
				color: #666;
			}
		}
	}

	// 章节通用样式
	.section {
		margin-bottom: 40rpx;
		// background-color: #fff;
		padding: 30rpx;
		// border-radius: 16rpx;
		// box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);

		.section-title {
			font-size: 32rpx;
			font-weight: bold;
			color: #333;
			line-height: 50rpx;
			margin-bottom: 20rpx;
			display: block;
		}

		.section-content {
			font-size: 28rpx;
			color: #666;
			line-height: 48rpx;
			display: block;
			margin-bottom: 20rpx;
			text-align: justify;
		}

		.subsection {
			margin-top: 25rpx;
			margin-bottom: 15rpx;

			.subsection-title {
				font-size: 30rpx;
				font-weight: 600;
				color: #333;
				line-height: 48rpx;
				display: block;
				margin-bottom: 15rpx;
			}
		}

		.list-container {
			margin: 15rpx 0 20rpx 20rpx;

			.list-item {
				font-size: 28rpx;
				color: #666;
				line-height: 48rpx;
				margin-bottom: 10rpx;
				text-align: justify;
				position: relative;
				padding-left: 40rpx;

				&::before {
					content: "";
					position: absolute;
					left: 10rpx;
					top: 22rpx;
					width: 6rpx;
					height: 6rpx;
					border-radius: 50%;
					background-color: #666;
				}
			}
		}
	}

	// 详细章节样式
	.detail-section {
		margin-top: 30rpx;

		.detail-title {
			font-size: 30rpx;
			font-weight: bold;
			color: #333;
			line-height: 48rpx;
			display: block;
			margin: 30rpx 0 20rpx 0;
		}

		.detail-subtitle {
			font-size: 28rpx;
			font-weight: 600;
			color: #333;
			line-height: 48rpx;
			display: block;
			margin: 25rpx 0 15rpx 0;
		}
	}

	// 底部留白
	.bottom-space {
		height: 40rpx;
	}
</style>
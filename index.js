$(function(){
				getnewdpxx();
				var settings = {
				   "url": "https://mycst.cn//NEWKP/LOGIN/GetToken?UserName=SHGLY_L&Password1=Aa@123654",
				   "method": "POST",
				   "timeout": 0,
				};
				
				$.ajax(settings).done(function (response) {
					 // 示例：获取后存储为全局变量
					 window.youtoken = response.ID;
					 localStorage.setItem("youtoken",youtoken);
					 console.log(youtoken);
					  const iframe = document.getElementById('SCCRMBG');
					     // 保存当前iframe的src地址
					     const currentSrc = iframe.src;
					     // 先将src设为空（触发刷新）
					     iframe.src = 'about:blank';
					     // 再恢复原地址（带token参数的地址会重新加载）
					     setTimeout(() => {
					         iframe.src = currentSrc;
					     }, 0);
				});
				
				$("#getsqlj").click(async function(){//初始化获取授权链接按钮点击函数
					getnewdpxx();
					console.log("开始查询店铺信息...");
					 // 等待getDPXX执行完成并返回结果
					 const result = await getDPXX();
					 console.log(result.data.sqwz);
					 $("#authLink").val(result.data.sqwz);
				})
				updateOrderLink()
			})
			function getnewdpxx(){
				localStorage.setItem("pt",$("#globalPlatform option:selected").text());
				localStorage.setItem("bb",$("#orderVersion option:selected").text());
				localStorage.setItem("dpmc",$("#globalShopName").val().trim());
			}
			// 页面加载完成后绑定新按钮事件
			document.addEventListener('DOMContentLoaded', function() {
			    // 获取Token按钮（预留位置，你可以在这里添加自己的逻辑）
			    document.getElementById('getTokenBtn').addEventListener('click', function() {
			        // 这里是获取Token的逻辑，你可以自行实现
			        var settings = {
			           "url": "https://mycst.cn//NEWKP/LOGIN/GetToken?UserName=SHGLY_L&Password1=Aa@123654",
			           "method": "POST",
			           "timeout": 0,
			        };
			        
			        $.ajax(settings).done(function (response) {
						 // 示例：获取后存储为全局变量
						 window.youtoken = response.ID;
						 localStorage.setItem("youtoken",youtoken);
						  const iframe = document.getElementById('SCCRMBG');
						     // 保存当前iframe的src地址
						     const currentSrc = iframe.src;
						     // 先将src设为空（触发刷新）
						     iframe.src = 'about:blank';
						     // 再恢复原地址（带token参数的地址会重新加载）
						     setTimeout(() => {
						         iframe.src = currentSrc;
						     }, 0);
			        });
			       
			       
			    });
			
			    // 显示更新日志按钮
			    document.getElementById('showChangelogBtn').addEventListener('click', function() {
			        loadChangelog();
			        document.getElementById('changelogModal').classList.remove('hidden');
			    });
			
			    // 关闭更新日志按钮
			    document.getElementById('closeChangelogBtn').addEventListener('click', function() {
			        document.getElementById('changelogModal').classList.add('hidden');
			    });
			    document.getElementById('closeChangelogBtn2').addEventListener('click', function() {
			        document.getElementById('changelogModal').classList.add('hidden');
			    });
			
			    // 点击弹窗外部关闭
			    document.getElementById('changelogModal').addEventListener('click', function(e) {
			        if (e.target === this) {
			            this.classList.add('hidden');
			        }
			    });
			});
			
			// 加载README.md文件内容
			function loadChangelog() {
			    const contentElem = document.getElementById('changelogContent');
			    
			    // 显示加载状态
			    contentElem.innerHTML = '<div class="flex items-center justify-center h-40 text-gray-500"><i class="fa fa-spinner fa-spin mr-2"></i>加载更新日志中...</div>';
			    
			    // 读取同目录下的README.md文件
			    fetch('README.md')
			        .then(response => {
			            if (!response.ok) {
			                throw new Error('无法加载更新日志');
			            }
			            return response.text();
			        })
			        .then(text => {
			            // 将Markdown转换为HTML显示（简单处理）
			            const html = markdownToHtml(text);
			            contentElem.innerHTML = html;
			        })
			        .catch(error => {
			            contentElem.innerHTML = `<div class="text-red-500 p-4 text-center">
			                <i class="fa fa-exclamation-circle mr-2"></i>
			                加载失败：${error.message}
			                <p class="mt-2 text-sm text-gray-500">请确保README.md文件在同一目录下</p>
			            </div>`;
			        });
			}
			
			// 简单的Markdown转HTML处理
			function markdownToHtml(markdown) {
			    // 处理标题
			    let html = markdown.replace(/#{6}\s(.*?)\n/g, '<h6 class="text-lg font-semibold mt-4 mb-2">$1</h6>');
			    html = html.replace(/#{5}\s(.*?)\n/g, '<h5 class="text-lg font-semibold mt-4 mb-2">$1</h5>');
			    html = html.replace(/#{4}\s(.*?)\n/g, '<h4 class="text-lg font-semibold mt-4 mb-2">$1</h4>');
			    html = html.replace(/#{3}\s(.*?)\n/g, '<h3 class="text-xl font-semibold mt-4 mb-2">$1</h3>');
			    html = html.replace(/#{2}\s(.*?)\n/g, '<h2 class="text-2xl font-semibold mt-6 mb-3">$1</h2>');
			    html = html.replace(/#\s(.*?)\n/g, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>');
			    
			    // 处理段落
			    html = html.replace(/(^[^<\n].*?)(?=\n|$)/g, '<p class="mb-3">$1</p>');
			    
			    // 处理列表
			    html = html.replace(/^- (.*?)$/gm, '<li class="ml-6 mb-1">$1</li>');
			    html = html.replace(/(<li.*?<\/li>)\s+(?=<li)/gs, '$1');
			    html = html.replace(/(<li.*?<\/li>+)/gs, '<ul class="list-disc mb-4">$1</ul>');
			    
			    // 处理粗体
			    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
			    
			    // 处理链接
			    html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="text-blue-600 hover:underline">$1</a>');
			    
			    return html;
			}
			// 平台和链接数据（订购区分正式/试用，授权不区分）
        const PLATFORMS = {
            jd: {
                name: "京东",
                order: {
                    officialUrl: "https://fw.jd.com/main/detail/FW_GOODS-646813",
                    trialUrl: "https://fw.jd.com/main/detail/FW_GOODS-1910804?p=fw&t=searchbutton"
                },
                hasTrial: true // 支持试用版
            },
            tmall: {
                name: "天猫",
                order: {
                    officialUrl: "https://c.tb.cn/Y4.tAFpD ",
                    trialUrl: "https://fuwu.taobao.com/ser/detail.htm?service_code=FW_GOODS-1001259578"
                },
                hasTrial: true // 支持试用版
            },
            taobao: {
                name: "淘宝",
                order: {
                    officialUrl: "https://c.tb.cn/Y4.tAFpD ",
                    trialUrl: "https://fuwu.taobao.com/ser/detail.htm?service_code=FW_GOODS-1001259578"
                },
                hasTrial: true // 支持试用版，与天猫相同
            },
            pinduoduo: {
                name: "拼多多",
                order: {
                    officialUrl: "https://fuwu.pinduoduo.com/service-market/service-detail?detailId=86573",
                    trialUrl: "https://fuwu.pinduoduo.com/service-market/service-detail?detailId=86573"
                },
                hasTrial: true // 支持试用版
            },
            douyin: {
                name: "抖音",
                order: {
                    officialUrl: "https://fuwu.jinritemai.com/detail?from=isv.promotion&service_id=21291&promotionIdCode=CgYIASAHKAESXgpczTz5waQ4TaJoqM11DdaHYW9oY2ahaHa5c4IczE3veAEIRpVHubx3fXtTZQNKqyAWpl1EyGS1tU%2F2ZJz6CJYATN9FBszcKIO%2BIe3jwF6PXv%2BJ%2FjbExxZKXrqnaDcaAA%3D%3D",
                    trialUrl: ""
                },
                hasTrial: false
            },
            youzan: {
                name: "有赞",
                order: {
                    officialUrl: "https://yingyong.youzan.com/cloud-app-detail/80486",
                    trialUrl: ""
                },
                hasTrial: false
            },
            kuaishou: {
                name: "快手",
                order: {
                    officialUrl: "https://fuwu.kwaixiaodian.com/new/detail?id=21156288793273",
                    trialUrl: ""
                },
                hasTrial: false
            },
            alibaba: {
                name: "1688",
                order: {
                    officialUrl: "https://pc.1688.com/product/detail.htm?spm=a26370.20994420.fwsj_work_bench.1.b96961cedu7N41&productCode=9fur2Bd5AC7fWgDPb80upmuotqHlnyFlgBgW%2BxznMkg%3D&productType=GROUP",
                    trialUrl: "https://pc.1688.com/product/detail.htm?spm=a26370.20994420.fwsj_work_bench.1.b96961cedu7N41&productCode=9fur2Bd5AC7fWgDPb80upmuotqHlnyFlgBgW%2BxznMkg%3D&productType=GROUP"
                },
                hasTrial: true
            },
            taobaoshangou: {
                name: "淘宝闪购",
                order: {
                    officialUrl: "https://nr.ele.me/eleme-nr-bfe-openapi/service-market-retail/index.html#/service/detail?serviceNo=5921f8736c985a6e69d7ad328e2cd15d&needLite=true",
                    trialUrl: ""
                },
                hasTrial: false
            },
            douyinRetail: {
                name: "抖音及时零售",
                order: {
                    officialUrl: "https://fuwu.jinritemai.com/detail?from=open_partner_svcList&service_id=35430",
                    trialUrl: "https://fuwu.jinritemai.com/detail?from=open_partner_svcList&service_id=35430"
                },
                hasTrial: true
            },
            yecaiRetail: {
                name: "业财",
                order: {
                    officialUrl: "https://c.tb.cn/Y4.GaNBH",
                    trialUrl: "https://c.tb.cn/Y4.GaNBH"
                },
                hasTrial: true
            }
        };

        // 话术模板（区分正式版/试用版，按平台定制）
        const SCRIPT_TEMPLATES = {
            // 授权话术（固定格式：链接+换行+文字）
            auth: "麻烦使用【{{platformName}}】的【{{shopName}}】店铺主账号登录进这个链接授权一下，授权好以后的信息给截图看一下{{pddExtra}}",
            
            // 订购话术（区分正式版/试用版）
            order: {
                jd: {
                    official: "请使用京东的【{{shopName}}】店铺主账号订购【授权专属】——>【一年】。支付二维码发出来，由我们这边扫码支付费用144元。\n订购好以后@我给您发送授权链接",
                    trial: "请使用京东【{{shopName}}】京东店铺主账号订购【免费试用十五天】。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）"
                },
                tmall: {
                    official: "请使用【天猫】的【{{shopName}}】主账号点击链接进行订购，先登录主账号，然后选择【我要订购】->【轻量版】，支付0.01元,不用勾选自动续费。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）",
                    trial: "请使用【{{shopName}}】天猫店铺主账号购买试用版【轻量版】。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）"
                },
                taobao: {
                    official: "请使用【淘宝】的【{{shopName}}】主账号点击链接进行订购，先登录主账号，然后选择【我要订购】->【轻量版】，支付0.01元,不用勾选自动续费。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）",
                    trial: "请使用【{{shopName}}】淘宝店铺主账号购买试用版【轻量版】。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）"
                },
                pinduoduo: {
                    official: "请使用【拼多多】的【{{shopName}}】店铺主账号进行订购。支付二维码发出来，由我们这边扫码支付费用1000元。\n订购好以后@我给您发送授权链接",
                    trial: "请使用【{{shopName}}】拼多多店铺主账号购买【基础版】【七天】。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）"
                },
                douyin: {
                    official: "请使用【抖音】的【{{shopName}}】店铺主账号进行订购[订单管理版1年]，支付0.01。\n订购好以后@我给您发送授权链接",
                    trial: "请使用【抖音】的【{{shopName}}】店铺主账号进行订购[订单管理版1年]，支付0.01。\n订购好以后@我给您发送授权链接。"
                },
                youzan: {
                    official: "请使用【有赞】的【{{shopName}}】店铺主账号进行订购[连锁版(每店)]。支付二维码发出来，由我们这边扫码支付费用799元。\n订购好以后@我给您发送授权链接",
                    trial: "请使用【有赞】的【{{shopName}}】店铺主账号进行订购。支付二维码发出来，由我们这边扫码支付费用。"
                },
                kuaishou: {
                    official: "请使用【快手】的【{{shopName}}】店铺主账号进行订购【专业版 一年】。支付二维码发出来，由我们这边扫码支付费用180元。\n订购好以后@我给您发送授权链接",
                    trial: "请使用【快手】的【{{shopName}}】店铺主账号进行订购。支付二维码发出来，由我们这边扫码支付费用。"
                },
                alibaba: {
                    official: "请使用【1688】的【{{shopName}}】店铺主账号订购【乐企版】【1年】，由我们这边来支付420元。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）",
                    trial: "请使用【1688】的【{{shopName}}】店铺主账号进行订购【轻量版】【7天】试用。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）"
                },
                taobaoshangou: {
                    official: "请使用【淘宝闪购】的【{{shopName}}】店铺主账号进行订购税盘版。支付二维码发出来，由我们这边扫码支付费用10元。",
                    trial: "请使用【淘宝闪购】的【{{shopName}}】店铺主账号进行订购。支付二维码发出来，由我们这边扫码支付费用。"
                },
                douyinRetail: {
                    official: "请使用【抖音及时零售】的【{{shopName}}】店铺主账号进行订购【数电版 1年】。支付二维码发出来，由我们这边扫码支付费用1499。",
                    trial: "请使用【抖音及时零售】的【{{shopName}}】店铺主账号订购试用。"
                },
				yecaiRetail: {
				    official: "请使用【{{shopName}}】店铺主账号进行订购，先登录店铺主账号，再选择【我要订购】——>【KA商家授权专用】，支付0.01元,不用勾选自动续费。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）",
				    trial: "请使用【{{shopName}}】店铺主账号订购试用。\n订购好以后@我给您发送授权链接（不用点平台上那个授权链接）"
				}
            }
        };

        // 京东授权链接处理配置
        const JD_APP_KEY = "272360321C3863E8405AC6EBD57A9A64";
        const JD_SUFFIX = "_272360321C3863E8405AC6EBD57A9A64";

        // 价格映射表（只保留正式版，无"元"单位）
        const PRICE_MAP = {
            "京东": 144,
            "天猫": 600,
            "淘宝": 600,  // 淘宝与天猫价格一致
            "拼多多": 1000,
            "抖音": 180,
            "有赞": 799,
            "快手": 180,
            "1688": 420,
            "抖音及时零售": 1499,
			"淘宝闪购":10,
			"业财":0.01,
        };

        // 页面加载完成初始化
        document.addEventListener('DOMContentLoaded', () => {
            initGlobalPlatformSelect();
            initTabs();
            bindEvents();
            updateOrderVersionSelect();
            updateOrderLink();
            loadSettings();
        });

        // 初始化全局平台选择下拉框
        function initGlobalPlatformSelect() {
            const globalPlatform = document.getElementById('globalPlatform');
            
            globalPlatform.innerHTML = '<option value="">-- 请选择平台 --</option>';
            
            Object.keys(PLATFORMS).forEach(key => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = PLATFORMS[key].name;
                
                globalPlatform.appendChild(option.cloneNode(true));
            });
        }

        // 初始化标签切换
        function initTabs() {
            document.querySelectorAll('.main-tab').forEach(tab => {
                tab.addEventListener('click', function() {
                    document.querySelectorAll('.main-tab').forEach(t => {
                        t.classList.remove('bg-indigo-600', 'text-white');
                        t.classList.add('bg-gray-200', 'text-gray-700');
                    });
                    this.classList.remove('bg-gray-200', 'text-gray-700');
                    this.classList.add('bg-indigo-600', 'text-white');
                    
                    const target = this.getAttribute('data-target');
                    document.querySelectorAll('.main-content').forEach(content => {
                        content.classList.add('hidden');
                    });
                    document.getElementById(target).classList.remove('hidden');
                });
            });
        }

        // 绑定事件监听
        function bindEvents() {
            // 全局平台和店铺名称变更事件
            document.getElementById('globalPlatform').addEventListener('change', function() {
                const platformValue = this.value;
                saveSetting('lastGlobalPlatform', platformValue);
                updateOrderVersionSelect();
                updateOrderLink();
            });
            
            // 版本选择变更事件
            document.getElementById('orderVersion').addEventListener('change', function() {
                saveSetting('lastOrderVersion', this.value);
                updateOrderVersionSelect();
                updateOrderLink();
            });
            
            document.getElementById('globalShopName').addEventListener('change', function() {
                saveSetting('lastShopName', this.value);
            });

            // 授权模块
            document.getElementById('generateAuthBtn').addEventListener('click', generateAuthScript);
            document.getElementById('copyAuthBtn').addEventListener('click', () => copyResult('authResult', 'authMessage'));
            document.getElementById('clearAuthBtn').addEventListener('click', () => clearForm('auth'));
           
            // 订购模块
            document.getElementById('generateOrderBtn').addEventListener('click', generateOrderScript);
            document.getElementById('copyOrderBtn').addEventListener('click', () => copyResult('orderResult', 'orderMessage'));
            document.getElementById('clearOrderBtn').addEventListener('click', () => clearForm('order'));
            
            // 添加生成表格按钮事件（从订购话术传递参数到表格）
            document.getElementById('generateTableFromOrderBtn').addEventListener('click', function() {
                // 获取全局平台和店铺名称
                const orderPlatformKey = document.getElementById('globalPlatform').value;
                const shopName = document.getElementById('globalShopName').value.trim();
                
                if (!orderPlatformKey) {
                    showMessage(document.getElementById('orderMessage'), '请先选择平台', 'error');
                    return;
                }
                
                if (!shopName) {
                    showMessage(document.getElementById('orderMessage'), '请先输入店铺名称', 'error');
                    return;
                }
                
                // 切换到表格标签页
                document.querySelector('[data-target="tableTab"]').click();
            });
            
            // 回车键触发
            document.getElementById('authLink').addEventListener('keyup', e => e.key === 'Enter' && generateAuthScript());
            document.getElementById('globalShopName').addEventListener('keyup', e => {
                if (e.key === 'Enter') {
                    const activeTab = document.querySelector('.main-tab.bg-indigo-600').getAttribute('data-target');
                    if (activeTab === 'authTab') generateAuthScript();
                    if (activeTab === 'orderTab') generateOrderScript();
                }
            });

            // 表格生成模块
            const orderForm = document.getElementById('orderForm');
            const orderTableBody = document.getElementById('orderTableBody');
            const copyTableBtn = document.getElementById('copyTableBtn');

            orderForm.addEventListener('submit', function(e) {
                e.preventDefault();

                // 获取表单输入值
                const customerName = document.getElementById('customerName').value || ''; // 允许为空
                const ownership = document.getElementById('ownership').value || ''; // 归属信息
                
                // 获取全局选择的平台和店铺名称
                const platformKey = document.getElementById('globalPlatform').value;
                const shopName = document.getElementById('globalShopName').value.trim();
                
                // 校验必填项
                if (!platformKey) {
                    showMessage(document.getElementById('tableMessage'), '请在左侧选择平台', 'error');
                    return;
                }
                
                if (!shopName) {
                    showMessage(document.getElementById('tableMessage'), '请在左侧输入店铺名称', 'error');
                    return;
                }
                
                // 获取平台显示名称
                const platformType = PLATFORMS[platformKey].name;
                
                // 获取设置的默认值
                const settings = getSettings();
                const defaultApplicant = settings.defaultApplicant || '';
                const defaultPayer = settings.defaultPayer || '';

                // 获取自动计算的出帐金额（无"元"单位）
                const amount = PRICE_MAP[platformType] || "";
                // 获取今天日期
                const today = getTodayDate();

                // 清空表格中已有的行（只保留最新一行）
                orderTableBody.innerHTML = '';

                // 创建新表格行
                const newRow = document.createElement('tr');
                newRow.className = "hover:bg-gray-50";
                newRow.innerHTML = `
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600"></td> <!-- 付款日期 - 空 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600">${defaultPayer}</td> <!-- 付款人 - 默认值 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600">${today}</td> <!-- 申请日期 - 今天 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600">${customerName}</td> <!-- 客户名称 - 可为空 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600">支付公司电商平台费用</td> <!-- 资金用处 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600 font-medium">${platformType}</td> <!-- 平台类型 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600 font-medium">${shopName}</td> <!-- 店铺名称 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600">${ownership}</td> <!-- 归属 - 新增字段 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600 font-medium">${amount}</td> <!-- 出帐金额（无单位） -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600 font-medium">${document.getElementById('orderVersion').value === 'trial' ? '试用' : '正式'}</td> <!-- 版本 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600">${defaultApplicant}</td> <!-- 申请人 - 默认值 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600"></td> <!-- 备注 - 空 -->
                    <td class="border border-gray-200 px-4 py-3 text-sm text-gray-600"></td> <!-- 是否结算 - 空 -->
                `;

                // 添加到表格
                orderTableBody.appendChild(newRow);

                // 启用复制按钮
                copyTableBtn.disabled = false;
                copyTableBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            });

            // 保存默认值按钮事件
            document.getElementById('saveDefaultsBtn').addEventListener('click', function() {
                const applicant = document.getElementById('defaultApplicant').value.trim();
                const payer = document.getElementById('defaultPayer').value.trim();
                
                if (applicant) saveSetting('defaultApplicant', applicant);
                if (payer) saveSetting('defaultPayer', payer);
                
                const messageElem = document.getElementById('settingsMessage');
                messageElem.textContent = '已保存';
                messageElem.className = 'text-xs text-green-600';
                
                setTimeout(() => {
                    messageElem.textContent = '';
                }, 1500);
            });

            // 复制表格内容功能（不复制表头）
            copyTableBtn.addEventListener('click', function() {
                const rows = orderTableBody.querySelectorAll('tr');
                let copyText = "";

                // 只复制tbody中的内容，不包含表头
                rows.forEach(row => {
                    const cells = row.querySelectorAll('td');
                    const cellValues = Array.from(cells).map(cell => cell.textContent.trim() || "");
                    copyText += cellValues.join('\t') + '\n';
                });

                // 创建临时文本域用于复制
                const tempTextarea = document.createElement('textarea');
                tempTextarea.value = copyText;
                document.body.appendChild(tempTextarea);
                tempTextarea.select();
                document.execCommand('copy');
                document.body.removeChild(tempTextarea);

                // 提示复制成功
                copyText = "";
                copyTableBtn.textContent = "✅ 复制成功！";
                setTimeout(() => {
                    copyTableBtn.innerHTML = '<i class="fa fa-copy mr-2"></i>复制表格内容';
                }, 2000);
            });
        }

        // 更新订购版本选择可用性
        function updateOrderVersionSelect() {
            const platform = document.getElementById('globalPlatform').value;
            const versionSelect = document.getElementById('orderVersion');
            
            if (platform && PLATFORMS[platform] && PLATFORMS[platform].hasTrial) {
                versionSelect.disabled = false;
                versionSelect.classList.remove('opacity-50', 'cursor-not-allowed');
            } else {
                versionSelect.value = 'official';
                versionSelect.disabled = true;
                versionSelect.classList.add('opacity-50', 'cursor-not-allowed');
            }
        }

        // 更新订购链接（自动填充对应版本链接）
        function updateOrderLink() {
            const platform = document.getElementById('globalPlatform').value;
            const version = document.getElementById('orderVersion').value;
            const linkInput = document.getElementById('orderLink');
            
            if (platform && PLATFORMS[platform] && PLATFORMS[platform].order) {
                const url = version === 'trial' && PLATFORMS[platform].hasTrial 
                    ? PLATFORMS[platform].order.trialUrl 
                    : PLATFORMS[platform].order.officialUrl;
                
                linkInput.value = url;
            } else {
                linkInput.value = '';
            }
        }

        // 处理京东授权链接（仅在试用版时处理）
        function processJdAuthLink(link, isTrial) {
            // 只有试用版才处理链接
            if (!isTrial) return link;
            
            if (!link || !link.startsWith('https://open-oauth.jd.com/oauth2/to_login')) {
                return link;
            }
            
            // 替换app_key
            // 固定配置：新的app_key（替换目标值）
                const newAppKey = '272360321C3863E8405AC6EBD57A9A64';
                const oldAppKey = '113DA7F165F229A38EF2184C66BEA366';
            
                // 1. 解析URL，替换app_key参数
                let modifiedUrl = link.replace(`app_key=${oldAppKey}`, `app_key=${newAppKey}`);
            
                // 2. 替换redirect_uri中末尾的旧app_key
                const redirectUriRegex = new RegExp(`(${encodeURIComponent('/oauth/')})${oldAppKey}`);
                modifiedUrl = modifiedUrl.replace(redirectUriRegex, `$1${newAppKey}`);
            
                // 3. 替换state参数（原state + _新app_key）
                const stateRegex = /(state=)([^&]+)/;
                modifiedUrl = modifiedUrl.replace(stateRegex, `$1$2_${newAppKey}`);
            
                return modifiedUrl;
        }

        // 生成授权话术
        function generateAuthScript() {
            const platform = document.getElementById('globalPlatform').value;
            const version = document.getElementById('orderVersion').value;
            const shopName = document.getElementById('globalShopName').value.trim();
            let link = document.getElementById('authLink').value.trim();
            const resultElem = document.getElementById('authResult');
            const messageElem = document.getElementById('authMessage');
            
            // 基础校验
            if (!platform) return showMessage(messageElem, '请选择平台', 'error');
            if (!shopName) return showMessage(messageElem, '请输入店铺名称', 'error');
            if (!link) return showMessage(messageElem, '请输入授权链接', 'error');
            
            try {
                // 判断是否为拼多多，添加额外内容
                const isPdd = platform === 'pinduoduo';
                const pddExtra = isPdd ? "，麻烦复制出来发群里" : "";
                
                // 京东链接处理（仅试用版）
                let isJdTrial = false;
                if (platform === 'jd') {
                    isJdTrial = version === 'trial';
                    link = processJdAuthLink(link, isJdTrial);
                }
				if (platform === 'tmall'||platform === 'taobao') {
				    $("#tmsqts").text("*天猫授权需先维护商品!");
					$("#tmsqts").show();
                }else if(platform === 'tmall'||platform === 'jd') {
				    $("#tmsqts").text("*京东需要提醒客户开启自开服务！");
					$("#tmsqts").show()
                }else{
					$("#tmsqts").hide()
				}
                // 生成话术（链接+换行+文字）
                const platformName = PLATFORMS[platform].name;
                const scriptText = SCRIPT_TEMPLATES.auth
                    .replace('{{platformName}}', platformName)
                    .replace('{{shopName}}', shopName)
                    .replace('{{pddExtra}}', pddExtra);
                const finalScript = `${link}\n${scriptText}`;
                
                resultElem.value = finalScript;
                resultElem.select();
                showMessage(messageElem, '授权话术生成成功', 'success');
            } catch (error) {
                showMessage(messageElem, '生成失败：' + error.message, 'error');
                resultElem.value = '';
            }
        }

        // 生成订购话术（区分正式/试用版）
        function generateOrderScript() {
            const platform = document.getElementById('globalPlatform').value;
            const version = document.getElementById('orderVersion').value;
            const shopName = document.getElementById('globalShopName').value.trim();
            const link = document.getElementById('orderLink').value.trim();
            const resultElem = document.getElementById('orderResult');
            const messageElem = document.getElementById('orderMessage');
            
            // 基础校验
            if (!platform) return showMessage(messageElem, '请选择平台', 'error');
            if (!shopName) return showMessage(messageElem, '请输入店铺名称', 'error');
            if (!link) return showMessage(messageElem, '请选择平台获取订购链接', 'error');
            
            try {
                // 选择对应版本的话术模板
                const template = SCRIPT_TEMPLATES.order[platform][version] || SCRIPT_TEMPLATES.order[platform].official;
                // 生成话术（链接+换行+文字）
                const scriptText = template.replace('{{shopName}}', shopName);
                const finalScript = `${link}\n${scriptText}`;
                
                resultElem.value = finalScript;
                resultElem.select();
                showMessage(messageElem, '订购话术生成成功', 'success');
            } catch (error) {
                showMessage(messageElem, '生成失败：' + error.message, 'error');
                resultElem.value = '';
            }
        }

        // 复制结果
        function copyResult(resultId, messageId) {
            const resultElem = document.getElementById(resultId);
            const messageElem = document.getElementById(messageId);
            
            if (resultElem.value) {
                resultElem.select();
                document.execCommand('copy');
                showMessage(messageElem, '已复制到剪贴板', 'success');
            } else {
                showMessage(messageElem, '没有可复制的内容', 'error');
            }
        }

        // 清空表单
        function clearForm(formType) {
            if (formType === 'auth') {
                document.getElementById('authLink').value = '';
                document.getElementById('authResult').value = '';
                document.getElementById('authMessage').textContent = '';
            } else if (formType === 'order') {
               // document.getElementById('orderLink').value = '';
                document.getElementById('orderResult').value = '';
                document.getElementById('orderMessage').textContent = '';
            }
        }

        // 显示消息提示
        function showMessage(element, text, type) {
            element.textContent = text;
            element.className = 'mt-2 text-sm';
            element.classList.add(type === 'success' ? 'text-green-600' : 'text-red-600');
            setTimeout(() => element.textContent = '', 3000);
        }

        // 保存/获取设置（记住上次选择）
        function saveSetting(key, value) {
            const settings = getSettings();
            settings[key] = value;
            localStorage.setItem('ecommerceToolSettings', JSON.stringify(settings));
        }
        
        function getSettings() {
            const saved = localStorage.getItem('ecommerceToolSettings');
            return saved ? JSON.parse(saved) : {};
        }
        
        function loadSettings() {
            const settings = getSettings();
            if (settings.lastGlobalPlatform) {
                document.getElementById('globalPlatform').value = settings.lastGlobalPlatform;
            }
            if (settings.lastOrderVersion) {
                document.getElementById('orderVersion').value = settings.lastOrderVersion;
            }
            if (settings.lastShopName) {
                document.getElementById('globalShopName').value = settings.lastShopName;
            }
            if (settings.defaultApplicant) {
                document.getElementById('defaultApplicant').value = settings.defaultApplicant;
            }
            if (settings.defaultPayer) {
                document.getElementById('defaultPayer').value = settings.defaultPayer;
            }
            
            // 触发相关更新
            updateOrderVersionSelect();
            updateOrderLink();
        }

        // 获取当前日期（YYYY-MM-DD格式）
        function getTodayDate() {
            const date = new Date();
            return date.toISOString().split('T')[0];
        }
		

const canvas = document.getElementById('wave-canvas');
		 const ctx = canvas.getContext('2d');
		 let canvasWidth = window.innerWidth;
		 let canvasHeight = canvas.offsetHeight;
		 
		 // 初始化 Canvas 尺寸（适配窗口）
		 function resizeCanvas() {
		     canvasWidth = window.innerWidth;
		     canvas.height = canvasHeight;
		     canvas.width = canvasWidth;
		 }
		 resizeCanvas();
		 window.addEventListener('resize', resizeCanvas);
		 
		 // 波浪配置（可调整参数）
		 const waves = [
		     { y: canvasHeight * 0.6, amplitude: 15, speed: 0.004, color: 'rgba(120, 200, 255, 0.8)' },
		     { y: canvasHeight * 0.8, amplitude: 10, speed: 0.001, color: 'rgba(0, 85, 255, 0.6)' },
		     { y: canvasHeight * 0.7, amplitude: 25, speed: 0.006, color: 'rgba(80, 180, 255, 0.6)' },
		 ];
		 
		 // 海鸥类
		 class Seagull {
		     constructor() {
		         this.reset();
		     }
		 
		     reset() {
		         // 随机初始位置和方向
		         this.direction = -1; // 1: 向右, -1: 向左
		         this.x = this.direction === 1 ? -50 : canvasWidth + 50;
		         this.y = Math.random() * (canvasHeight * 0.4);
		         this.size = 15 + Math.random() * 10;
		         this.speed = (1 + Math.random() * 2) * this.direction; // 速度包含方向
		         this.angle = 0;
		         this.angleSpeed = 0.1 + Math.random() * 0.1;
		     }
		 
		     update() {
		         // 移动逻辑 - 使用固定方向移动
		         this.x += this.speed;
		         
		         // 超出边界后重置
		         if (this.x < -50 || this.x > canvasWidth + 50) {
		             this.reset();
		         }
		 
		         // 翅膀煽动动画
		         this.angle += this.angleSpeed;
		     }
		 
		     draw() {
		         ctx.save();
		         ctx.translate(this.x, this.y);
		         
		         // 根据移动方向翻转
		         if (this.direction === -1) {
		             ctx.scale(-1, 1);
		         }
		 
		         // 绘制海鸥身体
		         ctx.fillStyle = 'rgba(221, 221, 221, 0.8)';
		         ctx.beginPath();
		         ctx.ellipse(0, 0, this.size * 0.3, this.size * 0.2, 0, 0, Math.PI * 2);
		         ctx.fill();
		 
		         // 绘制翅膀
		         const wingAngle = Math.sin(this.angle) * 0.5;
		         ctx.beginPath();
		         ctx.moveTo(0, 0);
		         ctx.lineTo(this.size * 0.8, this.size * wingAngle);
		         ctx.lineTo(this.size * 0.3, this.size * 0.1);
		         ctx.closePath();
		         ctx.fill();
		 
		         // 绘制头部和嘴
		         ctx.beginPath();
		         ctx.arc(this.size * 0.3, 0, this.size * 0.2, 0, Math.PI * 2);
		         ctx.fill();
		         
		         ctx.fillStyle = 'orange';
		         ctx.beginPath();
		         ctx.moveTo(this.size * 0.5, 0);
		         ctx.lineTo(this.size * 0.7, this.size * -0.05);
		         ctx.lineTo(this.size * 0.5, this.size * 0.05);
		         ctx.closePath();
		         ctx.fill();
		 
		         ctx.restore();
		     }
		 }
		 
		 // 鱼类
		 class Fish {
		     constructor() {
		         this.reset();
		     }
		 
		     reset() {
		         // 随机初始位置和方向
		         this.direction =  -1; // 1: 向右, -1: 向左
		         this.x = this.direction === 1 ? -50 : canvasWidth + 50;
		         this.y = canvasHeight * 0.6 + Math.random() * (canvasHeight * 0.9);
		         this.size = 10 + Math.random() * 15;
		         this.speed = (0.5 + Math.random() * 1.5) * this.direction; // 速度包含方向
		         this.angle = 0;
		         this.angleSpeed = 0.15 + Math.random() * 0.15;
		     }
		 
		     update() {
		         // 移动逻辑 - 使用固定方向移动
		         this.x += this.speed;
		         
		         // 超出边界后重置
		         if (this.x < -50 || this.x > canvasWidth + 50) {
		             this.reset();
		         }
		 
		         // 鱼鳍摆动动画
		         this.angle += this.angleSpeed;
		     }
		 
		     draw() {
		         ctx.save();
		         ctx.translate(this.x, this.y);
		         
		         // 根据移动方向翻转
		         if (this.direction === -1) {
		             ctx.scale(-1, 1);
		         }
		 
		         // 绘制鱼身体
		         ctx.fillStyle = 'rgba(255, 165, 0, 0.8)';
		         ctx.beginPath();
		         ctx.ellipse(0, 0, this.size * 0.6, this.size * 0.3, 0, 0, Math.PI * 2);
		         ctx.fill();
		 
		         // 绘制鱼尾
		         ctx.beginPath();
		         ctx.moveTo(this.size * 0.6, 0);
		         ctx.lineTo(this.size * 0.9, this.size * -0.2);
		         ctx.lineTo(this.size * 0.9, this.size * 0.2);
		         ctx.closePath();
		         ctx.fill();
		 
		         // 绘制鱼鳍
		         const finAngle = Math.sin(this.angle) * 0.3;
		         ctx.beginPath();
		         ctx.moveTo(this.size * -0.2, 0);
		         ctx.lineTo(this.size * 0.2, this.size * (finAngle - 0.3));
		         ctx.lineTo(this.size * 0.1, 0);
		         ctx.closePath();
		         ctx.fill();
		 
		         // 绘制眼睛
		         ctx.fillStyle = 'black';
		         ctx.beginPath();
		         ctx.arc(this.size * 0.3, 0, this.size * 0.08, 0, Math.PI * 2);
		         ctx.fill();
		 
		         ctx.restore();
		     }
		 }
		 
		 // 创建多个海鸥和鱼
		 const seagulls = Array(3).fill().map(() => new Seagull());
		 const fishes = Array(4).fill().map(() => new Fish());
		 
		 // 绘制所有元素
		 function drawAll() {
		     ctx.clearRect(0, 0, canvasWidth, canvasHeight);
		 
		     // 绘制海浪
		     waves.forEach(wave => {
		         ctx.beginPath();
		         ctx.moveTo(0, wave.y);
		 
		         for (let x = 0; x < canvasWidth; x++) {
		             const y = wave.y + Math.sin(x * 0.01 + Date.now() * wave.speed) * wave.amplitude;
		             ctx.lineTo(x, y);
		         }
		 
		         ctx.lineTo(canvasWidth, canvasHeight);
		         ctx.lineTo(0, canvasHeight);
		         ctx.closePath();
		         ctx.fillStyle = wave.color;
		         ctx.fill();
		     });
		 
		     // 绘制海鸥
		     seagulls.forEach(seagull => {
		         seagull.update();
		         seagull.draw();
		     });
		 
		     // 绘制鱼
		     fishes.forEach(fish => {
		         fish.update();
		         fish.draw();
		     });
		 
		     requestAnimationFrame(drawAll);
		 }
		 
		 // 启动动画
		 drawAll();
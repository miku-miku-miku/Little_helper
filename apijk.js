var token = "";
var historyRecords = [];
var activeIndex = -1;
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const tabsContainer = document.getElementById('tabsContainer');
const dataPanel = document.getElementById('dataPanel');
const emptyState = document.getElementById('emptyState');
const orderGrid = document.getElementById('orderGrid');
const invoiceTable = document.getElementById('invoiceTable');
let rawJson = document.getElementById('rawJson');
const rawJsonContainer = document.getElementById('rawJsonContainer');
const resultContent = document.getElementById("bwk")
window.onload = async function() {

	await gettoken();
	// 报文显示/隐藏切换
	searchBtn.addEventListener('click', async () => {
		const orderNo = searchInput.value.trim();
		if (!orderNo) return alert('请输入订单号');

		searchBtn.disabled = true;
		searchBtn.textContent = '查询订单中...';

		try {
			const res = await fetchData(orderNo);
			let existingIndex = historyRecords.findIndex(r => r.orderNo === orderNo);

			if (existingIndex !== -1) {
				historyRecords[existingIndex].data = res;
				renderTabs();
				renderData(existingIndex);
			} else {
				historyRecords.push({
					orderNo: orderNo,
					data: res
				});
				renderTabs();
				renderData(historyRecords.length - 1);
			}

			tabsContainer.scrollLeft = tabsContainer.scrollWidth;
		} catch (error) {
			showResult('查询失败: ' + error.message, "e")
		} finally {
			searchBtn.disabled = false;
			searchBtn.textContent = '查询订单';
		}
	});

	searchInput.addEventListener('keypress', (e) => { //查询按钮
		if (e.key === 'Enter') searchBtn.click();
	});
	rawJsonContainer.addEventListener('click', (e) => {
		if (e.target === rawJsonContainer) {
			rawJsonContainer.style.display = 'none';
		}
	});

}

function showResult(content, type) { // 显示结果到富文本框
	rawJson.value = rawJson.value + '\n' + content;
	// 根据类型设置文本颜色（可选）
	if (type == 'e') {
		rawJson.style.color = '#dc3545';
	} else if (type == 's') {
		rawJson.style.color = '#00aa00';
	} else {
		rawJson.style.color = '#212529';
	}
	rawJson.scrollTop = rawJson.scrollHeight;
}

function sendRequest(url, data) {
	return new Promise((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		xhr.open('POST', url, true);
		xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded;charset=utf-8');
		// 将Authorization注入到RequastHeaders中
		if (token != "") {
			xhr.setRequestHeader('Authorization', token);
		}

		xhr.onload = function() {
			if (xhr.status >= 200 && xhr.status < 300) {
				try {
					resolve(JSON.parse(xhr.responseText));
				} catch (e) {
					resolve(xhr.responseText);
				}
			} else {
				reject(new Error(`请求失败，状态码: ${xhr.status}`));
			}
		};
		xhr.onerror = function() {
			reject(new Error("网络请求失败"));
		};

		// 3. 使用 URLSearchParams 构造标准的表单数据体
		const params = new URLSearchParams();
		for (let key in data) {
			if (data[key] !== undefined && data[key] !== null) {
				// 如果值是数组，按逗号连接，例如 cpdm: ['id1','id2'] -> 'id1,id2'
				if (Array.isArray(data[key])) {
					params.append(key, data[key].join(','));
				} else {
					params.append(key, data[key]);
				}
			}
		}

		// 4. 将构造好的表单字符串作为请求体发送
		xhr.send(params);
	});
}


async function gettoken() {
	const data = {
		UserName: "SHWJS",
		Password1: "Aa@12345"
	}
	const user = await sendRequest("https://51dzfp.cn/NEWKP/LOGIN/GetToken", data);
	token = user.ID;
	showResult(user.ID + "token已经获取到", "s");
}

// 获取订单
async function fetchData(orderNo) {
	const data = {
		orderid: orderNo,
		pagesize: 30,
		pageindex: 1
	}
	const ddxx = await sendRequest("https://51dzfp.cn/NEWKP/DSKP/DPDDZTCX", data);
	showResult("订单信息已获取到", "s");
	return ddxx;
}

// ==========================================
// 核心渲染逻辑
// ==========================================
function renderTabs() {
	tabsContainer.innerHTML = '';
	historyRecords.forEach((record, index) => {
		const newTab = document.createElement('div');
		newTab.className = 'tab-btn';
		newTab.textContent = `订单: ${record.orderNo}`;

		if (index === activeIndex) newTab.classList.add('active');

		newTab.addEventListener('click', () => renderData(index));
		tabsContainer.appendChild(newTab);
	});
}

function renderData(index) {
	if (index < 0 || index >= historyRecords.length) return;
	activeIndex = index;
	const record = historyRecords[index];

	// 更新 Tab 高亮
	document.querySelectorAll('.tab-btn').forEach((btn, i) => {
		btn.classList.toggle('active', i === index);
	});

	// 显示面板
	emptyState.style.display = 'none';
	dataPanel.classList.add('active');

	const orderData = record.data.rows[0];
	rawJson.value = JSON.stringify(record.data, null, 2);

	// 渲染订单网格（重点改造区）
	const orderFields = Object.keys(orderData).filter(k => k !== 'FPXX' && k !== 'MESSAGE');
	let gridHtml = '';

	orderFields.forEach(key => {
		const val = orderData[key] === null || orderData[key] === undefined || orderData[key] === '' ? '-' :
			orderData[key];
		gridHtml += `
                    <div class="order-item">
                        <div class="order-key">${ky(key) }</div>
                        <div class="order-val" title="${val}">${val}</div>
                    </div>
                `;
	});

	// 如果普通字段总数不是 4 的倍数，补齐空单元格，保证网格线完整
	const remainder = orderFields.length % 4;
	if (remainder !== 0) {
		for (let i = 0; i < 4 - remainder; i++) {
			gridHtml +=
				`<div class="order-item"><div class="order-key" style="background:#fff;"></div><div class="order-val"></div></div>`;
		}
	}

	// 单独处理 MESSAGE 字段，让它占满整行
	if (orderData.MESSAGE) {
		const msgVal = orderData.MESSAGE === '' ? '-' : orderData.MESSAGE;
		gridHtml += `
                    <div class="order-item message-item">
                        <div class="order-key" style='width:10%'>处理信息</div>
                        <div class="order-val">${msgVal}</div>
                    </div>
                `;
	}

	orderGrid.innerHTML = gridHtml;

	// 渲染发票表格
	const fpData = orderData.FPXX?.rows || [];
	if (fpData.length > 0) {
		let theadHtml = '<tr>';
		Object.keys(fpData[0]).forEach(k => theadHtml += `<th>${kyfp(k)}</th>`);
		theadHtml += '</tr>';

		let tbodyHtml = '';
		fpData.forEach(row => {
			tbodyHtml += '<tr>';
			Object.keys(row).forEach(k => {
				const val = row[k] === null || row[k] === undefined || row[k] === '' ? '-' : row[k];
				const cls = k === 'JSHJ' ? 'highlight-money' : '';
				tbodyHtml += `<td class="${cls}">${val}</td>`;
			});
			tbodyHtml += '</tr>';
		});
		invoiceTable.innerHTML = `<thead>${theadHtml}</thead><tbody>${tbodyHtml}</tbody>`;
	} else {
		invoiceTable.innerHTML =
			`<tbody><tr><td colspan="100" style="text-align:center; color:#999;">暂无发票信息</td></tr></tbody>`;
	}
}

function ky(key) {
	if (key == "QYSH") {
		return "企业税号";
	}
	if (key == "QYMC") {
		return "企业名称";
	}
	if (key == "DPID") {
		return "店铺ID";
	}
	if (key == "DPMC") {
		return "店铺名称";
	}
	if (key == "QYSH") {
		return "企业税号";
	}
	if (key == "DPLX") {
		return "店铺类型";
	}
	if (key == "JLSJ") {
		return "记录时间";
	}
	if (key == "CLBZ") {
		return "处理标志";
	}
	if (key == "CLSJ") {
		return "处理时间";
	}
	if (key == "DDSJ") {
		return "订单时间";
	}
	if (key == "SHSJ") {
		return "收货时间";
	}
	if (key == "ORDERID") {
		return "订单id";
	} else {
		return key;
	}
}

function kyfp(key) {
	if (key == "FPHM") {
		return "发票号码"
	}
	if (key == "KPRQ") {
		return "开票日期"
	}
	if (key == "XTLSH") {
		return "系统流水号"
	}
	if (key == "FPCSBZ") {
		return "序号"
	}
	if (key == "KHMC") {
		return "客户名称"
	}
	if (key == "JSHJ") {
		return "价税合计"
	}
	if (key == "CHFPH") {
		return "对应红票号"
	}
	if (key == "YFPHM") {
		return "对应蓝票号"
	}
}
var token="";
var dps=0;//修改的店铺总数
var dpsuss=0;
var dperror=0;
var newDPtoken="";//输入框里面的token
var nowstatus=0;//0是测试，1是正式
const resultContent=document.getElementById("bwk")
function sendRequest(url, data) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded;charset=utf-8');
        // 将Authorization注入到RequastHeaders中
		if(token!=""){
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

function showResult(content, type) { // 显示结果到富文本框
		resultContent.value = resultContent.value + '\n' + content;
		// 根据类型设置文本颜色（可选）
		if (type == 'e') {
			resultContent.style.color = '#dc3545';
		}else if(type == 's'){
			resultContent.style.color = '#00aa00';
		}else {
			resultContent.style.color = '#212529';
		}
		resultContent.scrollTop = resultContent.scrollHeight;
	}

// --- 日志记录函数 ---
// qysh: 税号, fjh: 分机号, dpmc: 店铺名称, resultMsg: 返回的文本, isSuccess: true/false
function addLogRecord(xh,qysh, fjh, dpmc, resultMsg, isSuccess) {
    const tbody = document.querySelector('#logTable tbody');
    // 如果没有找到表格，说明没渲染出来，直接返回
    if (!tbody) return;
    const tr = document.createElement('tr');
    // 安全处理空值
	 const safexh = xh || '0';
    const safeQysh = qysh || '-';
    const safeFjh = fjh || '-';
    const safeDpmc = dpmc || '-';
    const safeMsg = resultMsg || '无返回信息';
    // 生成图标 HTML
    const iconHtml = isSuccess 
        ? `<span class="status-icon status-success" title="成功">✓</span>` 
        : `<span class="status-icon status-error" title="失败">×</span>`;
    tr.innerHTML = `
	 <td title="${safeQysh}">${safexh}</td>
        <td title="${safeQysh}">${safeQysh}</td>
        <td>${safeFjh}</td>
        <td title="${safeDpmc}">${safeDpmc}</td>
        <td title="${safeMsg}" style="color: ${isSuccess ? '#333' : '#ff4d4f'}">${safeMsg}</td>
        <td style="text-align: center;">${iconHtml}</td>
    `;
    // 将最新记录插入到最上面（insertBefore 第一个子元素）
    tbody.insertBefore(tr, tbody.firstChild);
    // 限制表格最多只显示 50 条记录，防止内存占用过大
    if (tbody.children.length > 50) {
        tbody.removeChild(tbody.lastChild);
    }
}

// 绑定“清空”按钮事件
document.getElementById('clearLogBtn')?.addEventListener('click', function() {
    document.querySelector('#logTable tbody').innerHTML = '';
	document.querySelector('taxInput').textContent = '';
});

async function gettoken(){
	const data={
		UserName:"JIKEYUN",
		Password1:"Aa@12345"
	}
	const user=await sendRequest("https://51dzfp.cn/NEWKP/LOGIN/GetToken",data);
	token=user.ID;
	showResult(user.ID+"token已经获取到","s");
}

async function updateDPToken(objA,dp){//转换查询到的店铺信息用于修改
	    const objB = {};
	    for (let key in objA) {
	        // 如果原本的 key 就是小写 'id'，直接跳过（丢弃 179610... 那个）
	        if (key === 'id') {
	            continue; 
	        }
	        // 大写的 'ID' 会在这里被转为 'id'，并保留下来
	        objB[key.toLowerCase()] = objA[key];
	    }
		objB.dpwy=newDPtoken;
		if(nowstatus==0){
			showResult("6---"+"测试不修改店铺\n");
			addLogRecord(dps,objB.qysh, objB.spid, objB.dpmc,"测试",true)
			return;
		}else{
			const apiUrlV = 'https://51dzfp.cn/NEWKP/DSKP/ZJDP';
			const responseData = await sendRequest(apiUrlV, objB);
			showResult("6---"+objB.dpmc+'店铺token修改结果:' + responseData.Message+"-----------\n", 's');
			if(responseData.Message=="保存成功"){
				addLogRecord(dps,objB.qysh, objB.spid, objB.dpmc, responseData.Message,true)
			}else{
				addLogRecord(dps,objB.qysh, objB.spid, objB.dpmc, responseData.Message,false)
			}
			
		}
		
}



async function selectdp(dplist){
	let jkydp=0;
	for (let dp=0;dp<dplist.length;dp++) {
		if(dplist[dp].DPLX=="JKY"){
			jkydp++;
			dps++;
			showResult("5---"+"已经找到一个吉客云店铺： <!--"+dplist[dp].DPMC+"--!>");
			await updateDPToken(dplist[dp],dp);
		}
		if(jkydp==0&&dp+1==dplist.length){
			showResult("5---"+"该主体下没有找到吉客云店铺");
		}
	}
}

async function updateToken(qyshs) {
    for (const i of qyshs) {
        showResult("2---"+"正在获取 " + i + " 下的分机");
        try {
            // 等待接口返回结果
			const data={
				qysh:i
			}
            const rq = await sendRequest("https://51dzfp.cn/NEWKP//TERM/KPFJLIST",data);
            if (rq && rq.rows && rq.rows.length > 0) {
                // ⚠️ 注意这里：大概率是 rq.rows.length，而不是 rq.rows[0].length
                showResult("3---"+i + " 税号下获取到 " + rq.rows.length + " 个分机, 正在查询分机下的店铺");
                // 在这里可以接着 await 下一个查询分机下店铺的请求
				for (let i2=0;i2<rq.rows.length;i2++) {
					const datacxdp={
						spid:rq.rows[i2].SPID,
						dsdpsz:1,
						pageindex:1,
						pagesize:30
					}
					let dplist = await sendRequest("https://51dzfp.cn/NEWKP/DSKP/DPLIST",datacxdp);
					showResult("4---"+"该分机下获取到"+dplist.rows.length+"个店铺");
					await selectdp(dplist.rows)
				}
				
            } else {
                showResult("3---"+i+" 税号下未查询到分机，请检查当前账号下是否有该公司","e");
            }
        } catch (error) {
            showResult(i+" 请求失败: "+error.message,'s');
        }
		
    }
    showResult("所有税号查询完毕！共计修改店铺 "+dps+" 个","s");
}

async function getqysh(type){
		nowstatus=type;
		if(nowstatus==0){
			showResult("1---当前属于测试状态")
		}else{
			newDPtoken=document.getElementById("tokentext").value
			if(newDPtoken==""){
				showResult("请先输入需要修改的token！","e")
				return;
			}
			showResult("1---当前属于更新状态！请留意返回信息")
		}
		dps=0;
		dpsuss=0;
		dperror=0;
		newDPtoken=document.getElementById('tokentext').value
	    const inputElement = document.getElementById('taxInput');
	    // 防御性判断：如果元素不存在，直接返回空数组
	    if (!inputElement) return [];
	    const rawValue = inputElement.value;
	    // 如果全是空白字符（没填东西），直接返回空数组
	    if (!rawValue.trim()) return [];
	    // 核心逻辑：按 空白字符(\s)、英文逗号(,)、中文逗号(，) 进行拆分
	    // + 号表示连续的多个分隔符（比如连按好几次回车）只当成一个分隔符处理
	    const rawArray = rawValue.split(/[\s,，]+/);
	    // 数据清洗：去除每个税号前后的隐形空格，并过滤掉空项
	    const cleanArray = rawArray
	        .map(item => item.trim()) 
	        .filter(item => item !== '');
		await updateToken(cleanArray)
}
window.onload=async function(){
	await gettoken();
	document.getElementById("nowtoken").textContent=token;
}
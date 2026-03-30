// بيانات النظام (تخزن في ذاكرة المتصفح مؤقتاً)
let packages = JSON.parse(localStorage.getItem('gcmst_data')) || [
    { id: "43219876", sender: "أحمد", receiver: "محمد", dest: "الخرطوم", status: "في انتظار المندوب" }
];

function save() { localStorage.setItem('gcmst_data', JSON.stringify(packages)); }

// وظيفة التنقل
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id + '-screen').classList.add('active');
    if(id === 'courier') renderCourier();
    if(id === 'admin') renderAdmin();
}

// 1. وظيفة الاستقبال (إضافة)
function addNewPackage() {
    const s = document.getElementById('senderName').value;
    const r = document.getElementById('receiverName').value;
    const d = document.getElementById('destCity').value;
    
    if(!s || !r) return alert("يرجى إكمال البيانات");

    const trackId = Math.floor(10000000 + Math.random() * 90000000).toString();
    packages.push({ id: trackId, sender: s, receiver: r, dest: d, status: "تم الاستلام" });
    save();
    alert("تم التسجيل! رقم التتبع: " + trackId);
}

// 2. وظيفة المندوب (تحديث الحالة)
function renderCourier() {
    const list = document.getElementById('courierList');
    list.innerHTML = "";
    packages.forEach(p => {
        list.innerHTML += `
            <div class="courier-item">
                <h4>طرد رقم: ${p.id}</h4>
                <p>إلى: ${p.receiver} (${p.dest})</p>
                <p>الحالة: <b>${p.status}</b></p>
                <button class="btn-status" onclick="updateStatus('${p.id}', 'تم التسليم')">تأكيد التسليم ✅</button>
            </div>
        `;
    });
}

function updateStatus(id, newStatus) {
    let p = packages.find(item => item.id === id);
    if(p) {
        p.status = newStatus;
        save();
        renderCourier();
        alert("تم تحديث حالة الطرد");
    }
}

// 3. وظيفة العميل (تتبع)
function customerTrack() {
    const id = document.getElementById('trackInput').value;
    const p = packages.find(item => item.id === id);
    const res = document.getElementById('customerResult');
    if(p) {
        res.innerHTML = `<div class="container" style="margin-top:20px; border-right:5px solid green">
            <h3>الحالة الحالية: ${p.status}</h3>
            <p>وجهة الشحنة: ${p.dest}</p>
        </div>`;
    } else { alert("رقم غير موجود"); }
}

// 4. وظيفة الإدارة (تقارير)
function renderAdmin() {
    const tbody = document.querySelector('#inventoryTable tbody');
    tbody.innerHTML = "";
    packages.forEach(p => {
        tbody.innerHTML += `<tr><td>${p.id}</td><td>${p.receiver}</td><td>${p.dest}</td><td>${p.status}</td></tr>`;
    });
    document.getElementById('statTotal').innerText = packages.length;
    document.getElementById('statPending').innerText = packages.filter(p => p.status !== "تم التسليم").length;
    document.getElementById('statDone').innerText = packages.filter(p => p.status === "تم التسليم").length;
}
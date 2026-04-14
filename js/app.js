// =============================================
// LOCAL DATABASE (LocalStorage)
// =============================================
const DB = {
    get: (key) => JSON.parse(localStorage.getItem('amanati_' + key) || '[]'),
    set: (key, val) => localStorage.setItem('amanati_' + key, JSON.stringify(val)),
    getCenterInfo: () => JSON.parse(localStorage.getItem('amanati_center') || JSON.stringify({
        name: '', code: '', wilaya: '', headName: '', headTitle: '', examType: '', session: ''
    })),
    setCenterInfo: (val) => localStorage.setItem('amanati_center', JSON.stringify(val))
};

const SubjectPresets = {
    'bac_science': [
        { name: 'اللغة العربية', dayIndex: 1, period: 'صباحاً', startTime: '08:30', endTime: '11:00', duration: '02سا 30د' },
        { name: 'العلوم الإسلامية', dayIndex: 1, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'الرياضيات', dayIndex: 2, period: 'صباحاً', startTime: '08:30', endTime: '12:00', duration: '03سا 30د' },
        { name: 'اللغة الإنجليزية', dayIndex: 2, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'علوم الطبيعة والحياة', dayIndex: 3, period: 'صباحاً', startTime: '08:30', endTime: '13:00', duration: '04سا 30د' },
        { name: 'اللغة الفرنسية', dayIndex: 3, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'العلوم الفيزيائية', dayIndex: 4, period: 'صباحاً', startTime: '08:30', endTime: '12:00', duration: '03سا 30د' },
        { name: 'الفلسفة', dayIndex: 4, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'التاريخ والجغرافيا', dayIndex: 5, period: 'صباحاً', startTime: '08:30', endTime: '12:00', duration: '03سا 30د' }
    ],
    'bac_tech': [
        { name: 'اللغة العربية', dayIndex: 1, period: 'صباحاً', startTime: '08:30', endTime: '11:00', duration: '02سا 30د' },
        { name: 'العلوم الإسلامية', dayIndex: 1, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'الرياضيات', dayIndex: 2, period: 'صباحاً', startTime: '08:30', endTime: '13:00', duration: '04سا 30د' },
        { name: 'اللغة الإنجليزية', dayIndex: 2, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'التكنولوجيا (هندسة)', dayIndex: 3, period: 'صباحاً', startTime: '08:30', endTime: '12:30', duration: '04سا' },
        { name: 'اللغة الفرنسية', dayIndex: 3, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'العلوم الفيزيائية', dayIndex: 4, period: 'صباحاً', startTime: '08:30', endTime: '12:00', duration: '03سا 30د' },
        { name: 'الفلسفة', dayIndex: 4, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'التاريخ والجغرافيا', dayIndex: 5, period: 'صباحاً', startTime: '08:30', endTime: '12:00', duration: '03سا 30د' }
    ],
    'bac_arts': [
        { name: 'اللغة العربية وآدابها', dayIndex: 1, period: 'صباحاً', startTime: '08:30', endTime: '12:30', duration: '04سا' },
        { name: 'العلوم الإسلامية', dayIndex: 1, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'الفلسفة', dayIndex: 2, period: 'صباحاً', startTime: '08:30', endTime: '13:00', duration: '04سا 30د' },
        { name: 'اللغة الإنجليزية', dayIndex: 2, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'التاريخ والجغرافيا', dayIndex: 3, period: 'صباحاً', startTime: '08:30', endTime: '12:30', duration: '04سا' },
        { name: 'اللغة الفرنسية', dayIndex: 3, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'الرياضيات', dayIndex: 4, period: 'صباحاً', startTime: '08:30', endTime: '11:00', duration: '02سا 30د' },
        { name: 'اللغة الأجنبية الثالثة', dayIndex: 4, period: 'مساءً', startTime: '15:00', endTime: '18:00', duration: '03سا' }
    ],
    'bac_mgt': [
        { name: 'اللغة العربية', dayIndex: 1, period: 'صباحاً', startTime: '08:30', endTime: '11:00', duration: '02سا 30د' },
        { name: 'العلوم الإسلامية', dayIndex: 1, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'الرياضيات', dayIndex: 2, period: 'صباحاً', startTime: '08:30', endTime: '11:00', duration: '02سا 30د' },
        { name: 'اللغة الإنجليزية', dayIndex: 2, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'التسيير المحاسبي والمالي', dayIndex: 3, period: 'صباحاً', startTime: '08:30', endTime: '13:00', duration: '04سا 30د' },
        { name: 'اللغة الفرنسية', dayIndex: 3, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'الاقتصاد والمناجمنت', dayIndex: 4, period: 'صباحاً', startTime: '08:30', endTime: '11:30', duration: '03سا' },
        { name: 'الفلسفة', dayIndex: 4, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'القانون', dayIndex: 5, period: 'صباحاً', startTime: '08:30', endTime: '10:30', duration: '02سا' },
        { name: 'التاريخ والجغرافيا', dayIndex: 5, period: 'مساءً', startTime: '15:00', endTime: '18:30', duration: '03سا 30د' }
    ],
    'bac_lang': [
        { name: 'اللغة العربية وآدابها', dayIndex: 1, period: 'صباحاً', startTime: '08:30', endTime: '11:30', duration: '03سا' },
        { name: 'العلوم الإسلامية', dayIndex: 1, period: 'مساءً', startTime: '15:00', endTime: '17:30', duration: '02سا 30د' },
        { name: 'اللغة الأجنبية الثالثة', dayIndex: 2, period: 'صباحاً', startTime: '08:30', endTime: '12:00', duration: '03سا 30د' },
        { name: 'اللغة الإنجليزية', dayIndex: 2, period: 'مساءً', startTime: '15:00', endTime: '18:30', duration: '03سا 30د' },
        { name: 'التاريخ والجغرافيا', dayIndex: 3, period: 'صباحاً', startTime: '08:30', endTime: '12:00', duration: '03سا 30د' },
        { name: 'اللغة الفرنسية', dayIndex: 3, period: 'مساءً', startTime: '15:00', endTime: '18:30', duration: '03سا 30د' },
        { name: 'الرياضيات', dayIndex: 4, period: 'صباحاً', startTime: '08:30', endTime: '10:30', duration: '02سا' },
        { name: 'الفلسفة', dayIndex: 4, period: 'مساءً', startTime: '15:00', endTime: '18:30', duration: '03سا 30د' }
    ],
    'bem': [
        { name: 'اللغة العربية', dayIndex: 1, period: 'صباحاً', startTime: '08:30', endTime: '10:30', duration: '02سا' },
        { name: 'العلوم الفيزيائية', dayIndex: 1, period: 'صباحاً', startTime: '11:00', endTime: '12:30', duration: '01سا 30د' },
        { name: 'التربية الإسلامية', dayIndex: 1, period: 'مساءً', startTime: '14:30', endTime: '16:00', duration: '01سا 30د' },
        { name: 'التربية المدنية', dayIndex: 1, period: 'مساءً', startTime: '16:30', endTime: '18:00', duration: '01سا 30د' },
        { name: 'الرياضيات', dayIndex: 2, period: 'صباحاً', startTime: '08:30', endTime: '10:30', duration: '02سا' },
        { name: 'اللغة الإنجليزية', dayIndex: 2, period: 'صباحاً', startTime: '11:00', endTime: '12:30', duration: '01سا 30د' },
        { name: 'التاريخ والجغرافيا', dayIndex: 2, period: 'مساءً', startTime: '14:30', endTime: '16:00', duration: '01سا 30د' },
        { name: 'علوم الطبيعة والحياة', dayIndex: 3, period: 'صباحاً', startTime: '08:30', endTime: '10:30', duration: '02سا' },
        { name: 'اللغة الفرنسية', dayIndex: 3, period: 'صباحاً', startTime: '11:00', endTime: '12:30', duration: '01سا 30د' }
    ]
};

// Helper: generate next ID
function nextId(arr) {
    return arr.length > 0 ? Math.max(...arr.map(x => x.id || 0)) + 1 : 1;
}

window.appData = {
    center: DB.getCenterInfo(),
    students: DB.get('students'),
    teachers: DB.get('teachers')
};

// =============================================
// ROUTER & NAVIGATION
// =============================================
const routes = {
    'dashboard': renderDashboard,
    'center-data': renderCenterData,
    'accounts-data': renderAccountsData,
    'backup-manager': renderBackupManager,
    'subjects-data': renderSubjectsData,
    'rooms-data': renderRoomsData,
    'students-data': renderStudentsData,
    'teachers-data': renderTeachersData,
    'members-data': renderMembersData,
    'guarding-schedule': renderGuardingSchedule,
    'secretariat-signs': renderSecretariatSigns,
    'absences': renderAbsences,
    'print-candidates': renderPrintCandidates,
    'print-reports': renderPrintReports,
    'print-forms': renderPrintForms,
    'notices': renderNotices,
    'procedures-guide': renderProceduresGuide,
    'profile': function() { window.renderUserProfile(); },
    'incidents': function() { window.renderIncidents(); },
};

window.routes = routes;
window.navigateTo = function(route) {
    const area = document.getElementById('content-area');
    if (!area) return;
    area.innerHTML = '';
    if(routes[route]) {
        routes[route]();
    } else {
        area.innerHTML = `
            <div class="page-container" style="text-align:center; padding:100px;">
                <i class="fa-solid fa-tools" style="font-size:4rem; color:var(--text-muted); margin-bottom:20px;"></i>
                <h2>هذه الواجهة قيد الإنجاز</h2>
                <button class="btn btn-primary" style="margin-top:20px;" onclick="navigateTo('dashboard')">العودة للرئيسية</button>
            </div>`;
    }
};
const navigateTo = window.navigateTo;

window.renderIncidents = function() {
    const incidents = DB.get('incidents') || [];
    const students = DB.get('students') || [];
    const subjects = DB.get('subjects') || [];
    
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <div>
                    <h1><i class="fa-solid fa-triangle-exclamation"></i> تسيير حالات الغش والحالات الخاصة</h1>
                    <p style="color:var(--text-muted);">تسجيل ومتابعة التقارير الانضباطية والصحية للمترشحين</p>
                </div>
                <button class="btn btn-primary" onclick="openIncidentModal()"><i class="fa-solid fa-plus"></i> تسجيل حالة جديدة</button>
            </div>

            <div class="grid-2" style="grid-template-columns: 1fr 1fr 1fr; gap:15px; margin-bottom:25px;">
                <div class="stat-card">
                    <div class="stat-icon" style="background:#ef444420;"><i class="fa-solid fa-skull-crossbones" style="color:#ef4444;"></i></div>
                    <div class="stat-details"><h4>حالات الغش</h4><h2>${incidents.filter(i => i.type === 'غش').length}</h2></div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon" style="background:#3b82f620;"><i class="fa-solid fa-stethoscope" style="color:#3b82f6;"></i></div>
                    <div class="stat-details"><h4>حالات خاصة (صحية)</h4><h2>${incidents.filter(i => i.type === 'حالة خاصة').length}</h2></div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon" style="background:#f59e0b20;"><i class="fa-solid fa-file-contract" style="color:#f59e0b;"></i></div>
                    <div class="stat-details"><h4>إجمالي التقارير</h4><h2>${incidents.length}</h2></div>
                </div>
            </div>

            <div class="glass-card">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>نوع الحالة</th>
                            <th>المترشح</th>
                            <th>المادة / القاعة</th>
                            <th>التاريخ والوقت</th>
                            <th>إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${incidents.map((inc, idx) => {
                            const student = students.find(s => (s.regNum || s.regNumber) == inc.regNum);
                            const subject = subjects.find(s => s.id == inc.subjectId);
                            return `
                                <tr>
                                    <td>${idx + 1}</td>
                                    <td><span class="badge ${inc.type==='غش'?'badge-danger':'badge-warning'}" style="padding:4px 10px;">${inc.type}</span></td>
                                    <td>
                                        <strong>${student ? student.lastName + ' ' + student.firstName : 'غير معروف'}</strong><br>
                                        <small style="color:var(--text-muted);">رقم: ${inc.regNum}</small>
                                    </td>
                                    <td>
                                        ${subject ? subject.name : '---'}<br>
                                        <small>القاعة: ${inc.room || '---'}</small>
                                    </td>
                                    <td>${inc.date} | ${inc.time}</td>
                                    <td>
                                        <button class="btn-icon" title="طباعة المحضر" onclick="printIncidentReport(${inc.id})"><i class="fa-solid fa-print"></i></button>
                                        <button class="btn-icon" style="color:#ef4444" title="حذف" onclick="deleteIncident(${inc.id})"><i class="fa-solid fa-trash"></i></button>
                                    </td>
                                </tr>
                            `;
                        }).join('') || '<tr><td colspan="6" style="text-align:center; padding:50px; color:var(--text-muted);">لا توجد حالات مسجلة حالياً</td></tr>'}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Incident Modal -->
        <div id="incident-modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6); z-index:9999; align-items:center; justify-content:center; padding:20px; backdrop-filter:blur(5px);">
            <div class="glass-card" style="width:100%; max-width:600px; max-height:90vh; overflow-y:auto;">
                <h3 style="margin-bottom:20px;"><i class="fa-solid fa-file-pen"></i> تسجيل حالة (غش / خاصة)</h3>
                <form onsubmit="handleSaveIncident(event)">
                    <div class="form-grid">
                        <div class="form-group" style="grid-column: 1 / -1;">
                            <label>نوع الحالة</label>
                            <select id="inc-type" class="form-control" required>
                                <option value="غش">حالة غش (تقرير انضباطي)</option>
                                <option value="حالة خاصة">حالة خاصة (صحية / استثنائية)</option>
                            </select>
                        </div>
                        <div class="form-group" style="grid-column: 1 / -1;">
                            <label>اختيار المترشح</label>
                            <select id="inc-student" class="form-control" required>
                                <option value="">-- اختر المترشح --</option>
                                ${students.map(s => `<option value="${s.regNum || s.regNumber}">${s.regNum || s.regNumber} - ${s.lastName} ${s.firstName}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>المادة</label>
                            <select id="inc-subject" class="form-control" required>
                                <option value="">-- المادة --</option>
                                ${subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>القاعة</label>
                            <input type="text" id="inc-room" class="form-control" placeholder="رقم القاعة">
                        </div>
                        <div class="form-group" style="grid-column: 1 / -1;">
                            <label>وصف الحالة (التفاصيل والوسيلة المستخدمة)</label>
                            <textarea id="inc-desc" class="form-control" style="height:100px;" placeholder="أكتب التفاصيل هنا..." required></textarea>
                        </div>
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:20px;">
                        <button type="button" class="btn btn-secondary" onclick="closeIncidentModal()">إلغاء</button>
                        <button type="submit" class="btn btn-primary">حفظ الحالة</button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

window.openIncidentModal = function() {
    document.getElementById('incident-modal').style.display = 'flex';
};

window.closeIncidentModal = function() {
    document.getElementById('incident-modal').style.display = 'none';
};

window.handleSaveIncident = function(e) {
    e.preventDefault();
    const incidents = DB.get('incidents') || [];
    const newInc = {
        id: Date.now(),
        type: document.getElementById('inc-type').value,
        regNum: document.getElementById('inc-student').value,
        subjectId: document.getElementById('inc-subject').value,
        room: document.getElementById('inc-room').value,
        description: document.getElementById('inc-desc').value,
        date: new Date().toLocaleDateString('ar-DZ'),
        time: new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' })
    };
    incidents.push(newInc);
    DB.set('incidents', incidents);
    closeIncidentModal();
    renderIncidents();
};

window.deleteIncident = function(id) {
    if (!confirm('هل تريد حذف هذا التقرير نهائياً؟')) return;
    let incidents = DB.get('incidents') || [];
    incidents = incidents.filter(i => i.id !== id);
    DB.set('incidents', incidents);
    renderIncidents();
};

window.printIncidentReport = function(id) {
    const inc = (DB.get('incidents') || []).find(i => i.id === id);
    if (!inc) return;
    const student = DB.get('students').find(s => (s.regNum || s.regNumber) == inc.regNum);
    const subject = DB.get('subjects').find(s => s.id == inc.subjectId);
    const center = DB.getCenterInfo();
    const printArea = document.getElementById('print-area');

    printArea.innerHTML = `
        <div dir="rtl" style="font-family:'Arial', sans-serif; padding:40px; border:2px solid #000; margin:20px;">
            <div style="text-align:center; margin-bottom:20px;">
                <h2 style="margin:5px;">الجمهورية الجزائرية الديمقراطية الشعبية</h2>
                <h3 style="margin:5px;">وزارة التربية الوطنية</h3>
                <h4 style="margin:5px;">${center.name || 'مركز إجراء الامتحان'}</h4>
                <hr style="border:1px solid #000; width:50%; margin:20px auto;">
                <h1 style="text-decoration:underline;">محضر ${inc.type === 'غش' ? 'إثبات حالة غش' : 'حالة خاصة'}</h1>
            </div>

            <div style="line-height:2.5; font-size:18px; margin-top:40px;">
                <p>في يوم: <strong>${inc.date}</strong> على الساعة: <strong>${inc.time}</strong></p>
                <p>أثناء اختبار مادة: <strong>${subject ? subject.name : '........'}</strong></p>
                <p>تم تسجيل حالة ${inc.type} للمترشح(ة): <strong>${student ? student.lastName + ' ' + student.firstName : '........'}</strong></p>
                <p>رقم التسجيل: <strong>${inc.regNum}</strong> القاعة رقم: <strong>${inc.room || '....'}</strong></p>
                
                <div style="border:1px solid #000; padding:15px; margin-top:20px;">
                    <p><strong>وصف الحالة والوقائع:</strong></p>
                    <p>${inc.description}</p>
                </div>
            </div>

            <div style="display:flex; justify-content:space-between; margin-top:50px; text-align:center;">
                <div>
                    <p>إمضاء الحراس</p>
                    <br><br>................
                </div>
                <div>
                    <p>إمضاء المترشح</p>
                    <br><br>................
                </div>
                <div>
                    <p>إمضاء وختم رئيس المركز</p>
                    <br><br>................
                </div>
            </div>
        </div>
    `;
    window.print();
};

// DOM Elements
const contentArea = document.getElementById('content-area');
const navLinks = document.querySelectorAll('.nav-list a');

window.renderStudentsData = renderStudentsData;
window.renderTeachersData = renderTeachersData;
window.renderSecretariatSigns = renderSecretariatSigns;

// =============================================
// AUTHENTICATION SYSTEM
// =============================================
function checkAuth() {
    initAccounts();
    const isLoggedIn = localStorage.getItem('amanati_isLoggedIn');
    const overlay = document.getElementById('login-overlay');
    const appEl = document.getElementById('app');
    
    if (overlay && appEl) {
        if (isLoggedIn === 'true') {
            // Restore session user if missing
            if (!localStorage.getItem('amanati_currentUser')) {
                const adminAccount = DB.get('accounts').find(a => a.id === 1);
                localStorage.setItem('amanati_currentUser', JSON.stringify(adminAccount));
            }
            
            overlay.style.display = 'none';
            appEl.style.display = 'flex';
            initApp(); // Run initialization
        } else {
            overlay.style.display = 'flex';
            overlay.style.opacity = '1';
            appEl.style.display = 'none';
        }
    }
}

function initAccounts() {
    let accounts = DB.get('accounts');
    if (accounts.length === 0) {
        // Create default admin if no accounts exist
        accounts.push({
            id: 1,
            username: 'admin',
            password: 'admin',
            name: 'رئيس المركز',
            role: 'admin',
            createdAt: new Date().toISOString()
        });
        DB.set('accounts', accounts);
    }
}

window.handleLogin = function() {
    const user = document.getElementById('login-user').value.toLowerCase().trim();
    const pass = document.getElementById('login-pass').value.trim();
    const errorEl = document.getElementById('login-error');
    
    initAccounts();
    const accounts = DB.get('accounts');
    const account = accounts.find(a => a.username === user && a.password === pass);

    if (account) {
        localStorage.setItem('amanati_isLoggedIn', 'true');
        localStorage.setItem('amanati_currentUser', JSON.stringify(account));
        
        errorEl.style.display = 'none';
        const overlay = document.getElementById('login-overlay');
        overlay.style.opacity = '0';
        
        // Update profile name
        const profileName = document.querySelector('.user-profile span');
        if (profileName) profileName.textContent = account.name;
        const profileImg = document.querySelector('.user-profile img');
        if (profileImg) profileImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(account.name)}&background=random&color=fff&bold=true`;

        setTimeout(() => {
            overlay.style.display = 'none';
            document.getElementById('app').style.display = 'flex';
            initApp(); // Initialize navigation and listeners
            navigateTo('dashboard'); // Go to dashboard after login
        }, 400);
    } else {
        errorEl.style.display = 'block';
    }
};

window.handleLogout = function() {
    if(confirm('هل أنت متأكد من تسجيل الخروج من النظام؟')) {
        localStorage.removeItem('amanati_isLoggedIn');
        document.getElementById('login-user').value = '';
        document.getElementById('login-pass').value = '';
        document.getElementById('login-error').style.display = 'none';
        
        document.getElementById('app').style.display = 'none';
        const overlay = document.getElementById('login-overlay');
        overlay.style.display = 'flex';
        
        // slight delay to allow display flex to trigger before opacity transition
        setTimeout(() => {
            overlay.style.opacity = '1';
        }, 50);
    }
};

// Check auth when DOM is loaded
document.addEventListener('DOMContentLoaded', checkAuth);

// Initialization
function initApp() {
    // Set default route if none active
    if (!contentArea.innerHTML || contentArea.innerHTML.trim() === '') {
        navigateTo('dashboard');
    }

    // Add click listeners to sidebar
    navLinks.forEach(link => {
        // Remove existing listener to avoid duplicates if initApp is called multiple times
        link.replaceWith(link.cloneNode(true));
    });

    // Re-select navLinks after cloning
    const freshNavLinks = document.querySelectorAll('.nav-list a');
    freshNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const route = link.getAttribute('data-route');
            navigateTo(route);
            
            // Update active state
            freshNavLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Update profile info
    const account = JSON.parse(localStorage.getItem('amanati_currentUser') || '{}');
    if (account.name) {
        const profileName = document.querySelector('.user-profile span');
        if (profileName) profileName.textContent = account.name;
        const profileImg = document.querySelector('.user-profile img');
        if (profileImg) profileImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(account.name)}&background=random&color=fff&bold=true`;
    }
}


// ---- View Renderers ---- //

function renderDashboard() {
    const students = DB.get('students');
    const teachers = DB.get('teachers');
    const rooms = DB.get('rooms');
    const absences = DB.get('absences') || {};
    const center = DB.getCenterInfo();
    const account = JSON.parse(localStorage.getItem('amanati_currentUser') || '{}');

    const sCount = students.length;
    const tCount = teachers.length;
    const rCount = rooms.length;
    const assignedCount = students.filter(s => s.room || s.roomNumber).length;
    const studentAbsCount = (absences.students || []).length;
    
    const assignedPct = sCount > 0 ? Math.round((assignedCount / sCount) * 100) : 0;
    const teacherAbsCount = (absences.teachers || []).length;

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <div>
                    <h1 style="color:var(--primary-color);">مرحباً، ${account.name || 'رئيس المركز'} 👋</h1>
                    <p style="color:var(--text-muted); font-weight:600; margin-top:5px;">مركز: ${center.name || 'لم يتم تحديده'} | آخر تحديث: ${new Date().toLocaleTimeString('ar-DZ')}</p>
                </div>
                <div style="display:flex; gap:10px;">
                    <button class="btn btn-primary" onclick="window.print()"><i class="fa-solid fa-print"></i> التقرير اليومي</button>
                </div>
            </div>

            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon green"><i class="fa-solid fa-user-graduate"></i></div>
                    <div class="stat-details">
                        <h4>إجمالي المترشحين</h4>
                        <h2>${sCount}</h2>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon blue"><i class="fa-solid fa-chalkboard-user"></i></div>
                    <div class="stat-details">
                        <h4>الأساتذة والحراس</h4>
                        <h2>${tCount}</h2>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon orange"><i class="fa-solid fa-door-open"></i></div>
                    <div class="stat-details">
                        <h4>قاعات الإجراء</h4>
                        <h2>${rCount}</h2>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon purple"><i class="fa-solid fa-user-xmark"></i></div>
                    <div class="stat-details">
                        <h4>الغيابات (مترشحين)</h4>
                        <h2>${studentAbsCount}</h2>
                    </div>
                </div>
            </div>

            <div style="display:grid; grid-template-columns: 2fr 1fr; gap:24px;">
                <div class="glass-card">
                    <h3 style="margin-bottom:20px; display:flex; align-items:center; gap:10px;"><i class="fa-solid fa-chart-line" style="color:var(--primary-color)"></i> حالة توزيع المترشحين</h3>
                    <div style="background:#f8fafc; border-radius:12px; height:24px; width:100%; position:relative; overflow:hidden; border:1px solid var(--border-color); margin-bottom:10px;">
                        <div style="width:${assignedPct}%; background:linear-gradient(90deg, var(--primary-color), var(--primary-light)); height:100%; transition: width 1s ease-in-out;"></div>
                    </div>
                    <div style="display:flex; justify-content:space-between; font-weight:700;">
                        <span>تم توزيع ${assignedCount} من أصل ${sCount} مترشح</span>
                        <span style="color:var(--primary-color)">${assignedPct}%</span>
                    </div>
                    
                    <hr style="margin:25px 0; border:0; border-top:1px solid var(--border-color);">
                    
                    <h3 style="margin-bottom:20px; display:flex; align-items:center; gap:10px;"><i class="fa-solid fa-bolt" style="color:var(--accent-color)"></i> اختصارات سريعة</h3>
                    <div class="action-grid">
                        <div class="action-card" onclick="navigateTo('absences')">
                            <i class="fa-solid fa-user-check"></i>
                            <h4>تسجيل غياب</h4>
                        </div>
                        <div class="action-card" onclick="navigateTo('rooms-data')">
                            <i class="fa-solid fa-shuffle"></i>
                            <h4>توزيع القاعات</h4>
                        </div>
                        <div class="action-card" onclick="navigateTo('print-reports')">
                            <i class="fa-solid fa-file-invoice"></i>
                            <h4>استخراج المحاضر</h4>
                        </div>
                        <div class="action-card" onclick="navigateTo('notices')">
                            <i class="fa-solid fa-bullhorn"></i>
                            <h4>الملصقات</h4>
                        </div>
                    </div>
                </div>

                <div class="glass-card" style="display:flex; flex-direction:column; gap:20px;">
                    <h3 style="margin-bottom:5px;"><i class="fa-solid fa-circle-info" style="color:var(--primary-color)"></i> معلومات سريعة</h3>
                    <div style="padding:15px; background:rgba(243, 156, 18, 0.05); border-right:4px solid var(--accent-color); border-radius:8px;">
                        <strong style="display:block; margin-bottom:5px; font-size:14px;">الأساتذة الغائبون</strong>
                        <span style="font-size:20px; font-weight:800; color:var(--accent-color);">${teacherAbsCount} استاذاً</span>
                    </div>
                    <div style="padding:15px; background:rgba(13, 138, 87, 0.05); border-right:4px solid var(--primary-color); border-radius:8px;">
                        <strong style="display:block; margin-bottom:5px; font-size:14px;">تحضير القاعات</strong>
                        <span style="font-size:20px; font-weight:800; color:var(--primary-color);">${rCount > 0 ? 'جاهزة' : 'قيد الإعداد'}</span>
                    </div>
                    <div style="margin-top:auto; padding:15px; text-align:center; background:#f8fafc; border-radius:12px; font-size:12px; color:var(--text-muted);">
                        <img src="assets/logo.png" style="width:50px; opacity:0.3; margin-bottom:10px;">
                        <p>نظام مركز امتحاني 2.0<br>تسيير مركز الإجراء باحترافية</p>
                    </div>
                </div>
            </div>
        </div>`;
}

function renderAccountsData() {
    const accounts = DB.get('accounts');
    const currentUser = JSON.parse(localStorage.getItem('amanati_currentUser') || '{}');
    
    if (currentUser.role !== 'admin') {
        contentArea.innerHTML = `
            <div class="page-container" style="text-align:center; padding:100px 0;">
                <i class="fa-solid fa-lock" style="font-size:4rem; color:#ef4444; margin-bottom:20px;"></i>
                <h2>عذراً، هذه الصفحة مخصصة للمدير فقط</h2>
                <p style="color:var(--text-muted);">لا تملك الصلاحيات الكافية لإدارة حسابات الأمانة.</p>
                <button class="btn btn-primary" style="margin-top:20px;" onclick="navigateTo('dashboard')">العودة للرئيسية</button>
            </div>`;
        return;
    }

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1>تسيير حسابات أعضاء الأمانة</h1>
                <button class="btn btn-primary" onclick="openAccountModal(null)"><i class="fa-solid fa-user-plus"></i> إضافة حساب جديد</button>
            </div>

            <div class="glass-card">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>الاسم الكامل</th>
                            <th>اسم المستخدم</th>
                            <th>الصلاحية</th>
                            <th>كلمة المرور</th>
                            <th>تاريخ الإنشاء</th>
                            <th>إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${accounts.map(a => `
                            <tr>
                                <td><strong>${a.name}</strong></td>
                                <td>${a.username}</td>
                                <td><span class="badge ${a.role==='admin'?'badge-success':'badge-warning'}">${a.role==='admin'?'مدير':'عضو أمانة'}</span></td>
                                <td><code>${a.password}</code></td>
                                <td>${new Date(a.createdAt).toLocaleDateString('ar-DZ')}</td>
                                <td>
                                    <button class="btn-icon" title="تعديل" onclick="openAccountModal(${a.id})"><i class="fa-solid fa-pen-to-square"></i></button>
                                    ${a.id !== 1 ? `<button class="btn-icon" style="color:#ef4444" title="حذف" onclick="deleteAccount(${a.id})"><i class="fa-solid fa-trash"></i></button>` : ''}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div id="account-modal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:1000; align-items:center; justify-content:center; backdrop-filter:blur(4px);">
                <div class="glass-card" style="max-width:500px; width:90%; margin:0 auto; animation: fadeInUp 0.3s ease;">
                    <h3 id="modal-title" style="margin-bottom:20px;">إضافة حساب مستخدم</h3>
                    <form onsubmit="saveAccount(event)">
                        <input type="hidden" id="acc-id">
                        <div class="form-grid">
                            <div class="form-group" style="grid-column: 1 / -1;"><label>الاسم الكامل (يظهر في الترحيب)</label><input type="text" id="acc-name" class="form-control" placeholder="مثال: ذبيحي أمين" required></div>
                            <div class="form-group"><label>اسم المستخدم</label><input type="text" id="acc-username" class="form-control" placeholder="username" required></div>
                            <div class="form-group"><label>كلمة المرور</label><input type="text" id="acc-pass" class="form-control" placeholder="password" required></div>
                            <div class="form-group" style="grid-column: 1 / -1;"><label>الصلاحية</label>
                                <select id="acc-role" class="form-control">
                                    <option value="member">عضو أمانة (عرض وتعديل البيانات)</option>
                                    <option value="admin">مدير (صلاحيات كاملة + تسيير الحسابات)</option>
                                </select>
                            </div>
                        </div>
                        <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:30px;">
                            <button type="button" class="btn btn-secondary" onclick="closeAccountModal()">إلغاء</button>
                            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> حفظ الحساب</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>`;
}

window.openAccountModal = function(id) {
    document.getElementById('account-modal').style.display = 'flex';
    document.getElementById('acc-id').value = '';
    document.getElementById('acc-name').value = '';
    document.getElementById('acc-username').value = '';
    document.getElementById('acc-pass').value = '';
    document.getElementById('acc-role').value = 'member';
    document.getElementById('modal-title').textContent = 'إضافة حساب جديد';

    if (id !== null) {
        const a = DB.get('accounts').find(x => x.id === id);
        if (a) {
            document.getElementById('modal-title').textContent = 'تعديل حساب';
            document.getElementById('acc-id').value = a.id;
            document.getElementById('acc-name').value = a.name;
            document.getElementById('acc-username').value = a.username;
            document.getElementById('acc-pass').value = a.password;
            document.getElementById('acc-role').value = a.role;
        }
    }
}

window.closeAccountModal = function() {
    document.getElementById('account-modal').style.display = 'none';
}

window.saveAccount = function(e) {
    e.preventDefault();
    let accounts = DB.get('accounts');
    const id = document.getElementById('acc-id').value;
    const name = document.getElementById('acc-name').value;
    const username = document.getElementById('acc-username').value.toLowerCase().trim();
    const pass = document.getElementById('acc-pass').value.trim();
    const role = document.getElementById('acc-role').value;

    if (id) {
        const idx = accounts.findIndex(a => a.id === parseInt(id));
        if (idx !== -1) accounts[idx] = { ...accounts[idx], name, username, password: pass, role };
    } else {
        accounts.push({ id: nextId(accounts), name, username, password: pass, role, createdAt: new Date().toISOString() });
    }

    DB.set('accounts', accounts);
    closeAccountModal();
    renderAccountsData();
}

window.deleteAccount = function(id) {
    if (id === 1) return alert('لا يمكن حذف حساب المسؤول الرئيسي');
    if (!confirm('هل أنت متأكد من حذف هذا الحساب؟')) return;
    DB.set('accounts', DB.get('accounts').filter(a => a.id !== id));
    renderAccountsData();
}

function renderBackupManager() {
    const backups = DB.get('backups');
    const currentUser = JSON.parse(localStorage.getItem('amanati_currentUser') || '{}');

    if (currentUser.role !== 'admin') {
        contentArea.innerHTML = `<div class="page-container" style="text-align:center; padding:100px 0;"><i class="fa-solid fa-lock" style="font-size:4rem; color:#ef4444; margin-bottom:20px;"></i><h2>عذراً، هذه الصفحة مخصصة للمدير فقط</h2><button class="btn btn-primary" style="margin-top:20px;" onclick="navigateTo('dashboard')">العودة للرئيسية</button></div>`;
        return;
    }

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <div>
                    <h1><i class="fa-solid fa-clock-rotate-left"></i> مركز النسخ الاحتياطي</h1>
                    <p style="color:var(--text-muted);">إدارة نقاط استعادة النظام وحماية البيانات</p>
                </div>
                <div style="display:flex; gap:10px;">
                    <button class="btn btn-primary" onclick="createNewSnapshot()"><i class="fa-solid fa-plus"></i> إنشاء نقطة استعادة</button>
                    <button class="btn btn-secondary" onclick="importAmanatiFile()"><i class="fa-solid fa-file-import"></i> رفع ملف خارجي</button>
                </div>
            </div>

            <div class="glass-card" style="border-right: 4px solid var(--accent-color); margin-bottom: 25px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:15px;">
                    <div style="flex:1; min-width:300px;">
                        <h3 style="color:var(--accent-color)"><i class="fa-solid fa-flask"></i> منطقة التجربة (نموذج ابتدائي)</h3>
                        <p style="color:var(--text-muted); font-size:0.9rem; margin-top:5px;">يمكنك تحميل 100 مترشح تجريبي مع غيابات ومواد لمعاينة كافة مميزات التطبيق، أو مسح البيانات للبدء من جديد.</p>
                    </div>
                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        <button class="btn btn-primary" style="background:#8b5cf6;" onclick="window.generateDemoData()"><i class="fa-solid fa-wand-magic-sparkles"></i> تحميل 100 مترشح</button>
                        <button class="btn btn-secondary" style="background:#ef4444; color:white; border:none;" onclick="window.clearAllData()"><i class="fa-solid fa-trash-can"></i> مسح نموذج</button>
                    </div>
                </div>
            </div>

            <div class="glass-card">
                <h3 style="margin-bottom:20px;"><i class="fa-solid fa-list-ul"></i> سجل النسخ المتوفرة (داخل المتصفح)</h3>
                <div style="overflow-x:auto;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>اسم النسخة</th>
                                <th>تاريخ الحفظ</th>
                                <th>الحجم التقريبي</th>
                                <th>بواسطة</th>
                                <th>إجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${backups.length ? backups.sort((a,b) => b.id - a.id).map(b => `
                                <tr>
                                    <td><strong>${b.name}</strong></td>
                                    <td>${new Date(b.timestamp).toLocaleString('ar-DZ')}</td>
                                    <td><span class="badge badge-success">${(JSON.stringify(b.data).length / 1024).toFixed(1)} KB</span></td>
                                    <td>${b.createdBy || 'المدير'}</td>
                                    <td style="display:flex; gap:10px;">
                                        <button class="btn btn-icon" style="color:var(--primary-color)" title="استعادة" onclick="restoreSnapshot(${b.id})"><i class="fa-solid fa-undo"></i></button>
                                        <button class="btn btn-icon" style="color:var(--accent-color)" title="تحميل" onclick="downloadSnapshot(${b.id})"><i class="fa-solid fa-download"></i></button>
                                        <button class="btn btn-icon" style="color:#ef4444" title="حذف" onclick="deleteSnapshot(${b.id})"><i class="fa-solid fa-trash"></i></button>
                                    </td>
                                </tr>
                            `).join('') : '<tr><td colspan="5" style="text-align:center; padding:40px; color:var(--text-muted);">لم يتم إنشاء أي نقاط استعادة بعد.</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="glass-card" style="border-right: 4px solid var(--accent-color);">
                <h3><i class="fa-solid fa-triangle-exclamation" style="color:var(--accent-color)"></i> ملاحظات هامة</h3>
                <ul style="margin-top:15px; display:flex; flex-direction:column; gap:10px; color:var(--text-main); font-weight:600;">
                    <li>1. النسخ التي يتم إنشاؤها هنا تُخزن محلياً في ذاكرة المتصفح.</li>
                    <li>2. يُنصح دائماً بتحميل نسخة (Download) وحفظها في "البريد الإلكتروني" أو "Google Drive" لضمان الوصول إليها في حال تعطل المتصفح.</li>
                    <li>3. استعادة أي نسخة سيقوم بمسح البيانات الحالية وتعويضها بالكامل.</li>
                </ul>
            </div>
        </div>
    `;
}

window.createNewSnapshot = function() {
    const name = prompt("أدخل اسماً لهذه النسخة (مثلاً: قبل توزيع القاعات):");
    if (!name) return;

    const snapshot = {
        id: Date.now(),
        name: name,
        timestamp: new Date().toISOString(),
        createdBy: JSON.parse(localStorage.getItem('amanati_currentUser') || '{}').name || 'المدير',
        data: {
            center: DB.getCenterInfo(),
            students: DB.get('students'),
            teachers: DB.get('teachers'),
            rooms: DB.get('rooms'),
            subjects: DB.get('subjects'),
            absences: DB.get('absences'),
            accounts: DB.get('accounts')
        }
    };

    let backups = DB.get('backups') || [];
    backups.push(snapshot);
    DB.set('backups', backups);
    renderBackupManager();
    alert("تم إنشاء نقطة الاستعادة بنجاح!");
};

window.restoreSnapshot = function(id) {
    const backups = DB.get('backups');
    const snap = backups.find(b => b.id === id);
    if (!snap) return;

    if (!confirm(`هل أنت متأكد من استعادة النسخة "${snap.name}"؟\nسيتم مسح جميع البيانات الحالية وتعويضها.`)) return;

    // Perform restoration
    if (snap.data.center) DB.setCenterInfo(snap.data.center);
    if (snap.data.students) DB.set('students', snap.data.students);
    if (snap.data.teachers) DB.set('teachers', snap.data.teachers);
    if (snap.data.rooms) DB.set('rooms', snap.data.rooms);
    if (snap.data.subjects) DB.set('subjects', snap.data.subjects);
    if (snap.data.absences) DB.set('absences', snap.data.absences);
    if (snap.data.accounts) DB.set('accounts', snap.data.accounts);

    alert("تمت استعادة البيانات بنجاح. سيتم الآن تحديث التطبيق.");
    location.reload(); // Hard refresh to apply all data changes
};

window.deleteSnapshot = function(id) {
    if (!confirm("هل أنت متأكد من حذف هذه النسخة؟ لا يمكن الرجوع عن هذا الإجراء.")) return;
    let backups = DB.get('backups');
    DB.set('backups', backups.filter(b => b.id !== id));
    renderBackupManager();
};

window.downloadSnapshot = function(id) {
    const backups = DB.get('backups');
    const snap = backups.find(b => b.id === id);
    if (!snap) return;

    const blob = new Blob([JSON.stringify(snap)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Amanati_Full_Backup_${snap.name}_${new Date().toISOString().slice(0,10)}.amanati`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

window.importAmanatiFile = function() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.amanati, .json';
    input.onchange = e => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = event => {
            try {
                const snap = JSON.parse(event.target.result);
                if (!snap.data || !snap.name) throw new Error("ملف غير صالح");
                
                if (confirm(`تم التعرف على ملف نسخة: ${snap.name}\nهل تريد استيرادها الآن؟`)) {
                    let backups = DB.get('backups') || [];
                    snap.id = Date.now(); // New ID for uniqueness
                    backups.push(snap);
                    DB.set('backups', backups);
                    renderBackupManager();
                    alert("تم استيراد الملف إلى سجل النسخ بنجاح. يمكنك الآن الضغط على زر الاستعادة (Undo) لتفعيلها.");
                }
            } catch (err) {
                alert("خطأ: الملف المختار غير صالح أو تالف.");
            }
        };
        reader.readAsText(file);
    };
    input.click();
};

function renderCenterData() {
    const sCount = DB.get('students').length;
    const tCount = DB.get('teachers').length;
    const rCount = new Set(DB.get('students').filter(s => s.room).map(s => s.room)).size;

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1>لوحة التحكم وبيانات المركز</h1>
                <div style="display:flex;gap:10px;">
                    <button class="btn" style="background-color: #06b6d4; color: white;" onclick="if(window.DataFetcher) window.DataFetcher.exportBackup(); else alert('الوظيفة غير متوفرة.')"><i class="fa-solid fa-file-export"></i> تصدير إلى Excel</button>
                    <button class="btn" style="background-color: #10b981; color: white;" onclick="if(window.DataFetcher) window.DataFetcher.importExcel(); else alert('ملف جلب البيانات غير متوفر.')"><i class="fa-solid fa-file-import"></i> استيراد من Excel</button>
                    <button class="btn btn-primary" onclick="saveCenterData()"><i class="fa-solid fa-floppy-disk"></i> حفظ التعديلات</button>
                </div>
            </div>
            
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon green"><i class="fa-solid fa-users"></i></div>
                    <div class="stat-details">
                        <h4>المترشحين</h4>
                        <h2>${sCount}</h2>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon blue"><i class="fa-solid fa-chalkboard-user"></i></div>
                    <div class="stat-details">
                        <h4>الأساتذة وأعضاء المركز</h4>
                        <h2>${tCount}</h2>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon orange"><i class="fa-solid fa-door-open"></i></div>
                    <div class="stat-details">
                        <h4>قاعات الامتحان</h4>
                        <h2>${rCount || 12}</h2>
                    </div>
                </div>
            </div>

            <div class="glass-card">
                <h3 style="margin-bottom: 20px;">البيانات الأساسية للمركز</h3>
                <div class="form-grid">
                    <div class="form-group">
                        <label>اسم المركز (المؤسسة)</label>
                        <input type="text" id="c-name" class="form-control" value="${appData.center.name || ''}" placeholder="أدخل اسم المركز">
                    </div>
                    <div class="form-group">
                        <label>رقم المركز</label>
                        <input type="text" id="c-code" class="form-control" value="${appData.center.code || ''}" placeholder="رمز المركز">
                    </div>
                    <div class="form-group">
                        <label>الولاية</label>
                        <input type="text" id="c-wilaya" class="form-control" value="${appData.center.wilaya || ''}" placeholder="اسم الولاية">
                    </div>
                    <div class="form-group">
                        <label>اسم رئيس المركز</label>
                        <input type="text" id="c-head" class="form-control" value="${appData.center.headName || 'السيد(ة) المدير'}" placeholder="اسم ولقب رئيس المركز">
                    </div>
                </div>
            </div>
        </div>
    `;
}

window.saveCenterData = function() {
    const center = {
        name: document.getElementById('c-name').value,
        code: document.getElementById('c-code').value,
        wilaya: document.getElementById('c-wilaya').value,
        headName: document.getElementById('c-head').value
    };
    appData.center = center;
    DB.setCenterInfo(center);
    
    // إظهار رسالة تأكيد للعميل (أو يمكن استخدام toast إذا توفر)
    const btn = document.querySelector('button[onclick="saveCenterData()"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> تم الحفظ!';
    btn.style.background = '#10b981';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
};

function renderSubjectsData() {
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1>مواد الامتحان</h1>
                <button class="btn btn-primary"><i class="fa-solid fa-plus"></i> إضافة مادة</button>
            </div>
            <div class="glass-card">
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>المادة</th>
                                <th>اليوم</th>
                                <th>الفترة (صباحي/مسائي)</th>
                                <th>المدة</th>
                                <th>إجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>اللغة العربية</td>
                                <td>اليوم الأول</td>
                                <td>صباحاً</td>
                                <td>ساعتان ونصف</td>
                                <td>
                                    <button class="btn-icon"><i class="fa-solid fa-pen-to-square"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>الرياضيات</td>
                                <td>اليوم الثاني</td>
                                <td>صباحاً</td>
                                <td>ساعتان</td>
                                <td>
                                    <button class="btn-icon"><i class="fa-solid fa-pen-to-square"></i></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

// =============================================
// STUDENTS DATA - إدخال بيانات المترشحين
// =============================================
function renderStudentsData() {
    const students = DB.get('students');
    const searchTerm = window._studentSearch || '';
    const filtered = students.filter(s =>
        !searchTerm ||
        (s.lastName || '').includes(searchTerm) ||
        (s.firstName || '').includes(searchTerm) ||
        (s.regNum || '').includes(searchTerm) ||
        (s.room || '').includes(searchTerm)
    );

    const rows = filtered.map((s, idx) => `
        <tr>
            <td>${idx + 1}</td>
            <td><strong>${s.room || '-'}</strong></td>
            <td>${s.committee || '-'}</td>
            <td>${s.regNum || '-'}</td>
            <td>${s.lastName || ''} ${s.firstName || ''}</td>
            <td>${s.dob || '-'}</td>
            <td>${s.pob || '-'}</td>
            <td><span class="badge ${s.gender === 'ذكر' ? 'badge-info' : 'badge-warning'}">${s.gender || '-'}</span></td>
            <td>${s.branch || '-'}</td>
            <td style="white-space:nowrap;">
                <button class="btn-icon" title="تعديل" onclick="editStudent(${s.id})"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn-icon" title="حذف" style="color:#ef4444;" onclick="deleteStudent(${s.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="10" style="text-align:center;padding:30px;color:var(--text-muted);">لا توجد بيانات. أضف أول مترشح</td></tr>';

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1><i class="fa-solid fa-users"></i> بيانات المترشحين</h1>
                <div style="display:flex;gap:10px;">
                    <span class="badge badge-success" style="font-size:1rem;padding:8px 16px;">${students.length} مترشح</span>
                    <button class="btn btn-primary" onclick="openStudentModal(null)"><i class="fa-solid fa-plus"></i> إضافة مترشح</button>
                </div>
            </div>

            <div class="glass-card" style="margin-bottom:15px; display:flex; gap:15px; align-items:center; flex-wrap:wrap;">
                <div style="flex:1; min-width:220px;">
                    <input type="text" class="form-control" id="student-search" placeholder="🔍 بحث بالاسم أو رقم التسجيل أو القاعة..." value="${searchTerm}" oninput="window._studentSearch=this.value; renderStudentsData();">
                </div>
                <button class="btn btn-secondary" onclick="window._studentSearch=''; renderStudentsData();"><i class="fa-solid fa-xmark"></i> مسح</button>
                <button class="btn" style="background:var(--glass-border);" onclick="exportStudentsCSV()"><i class="fa-solid fa-download"></i> تصدير CSV</button>
                <button class="btn" style="background:#ef444420;color:#ef4444;" onclick="if(confirm('هل تريد حذف جميع بيانات المترشحين؟')){DB.set(\'students\',[]);window._studentSearch=\'\';renderStudentsData();}"><i class="fa-solid fa-trash"></i> حذف الكل</button>
            </div>

            <div class="glass-card" style="overflow-x:auto;">
                <div class="table-container">
                    <table class="data-table" id="students-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>رقم القاعة</th>
                                <th>رقم اللجنة</th>
                                <th>رقم التسجيل</th>
                                <th>اللقب والاسم</th>
                                <th>تاريخ الميلاد</th>
                                <th>مكان الميلاد</th>
                                <th>الجنس</th>
                                <th>المادة/الشعبة</th>
                                <th>إجراءات</th>
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Student Modal -->
        <div id="student-modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6); z-index:9999; align-items:center; justify-content:center; padding:20px;">
            <div style="background:var(--sidebar-bg); border:1px solid var(--glass-border); border-radius:16px; padding:30px; width:100%; max-width:700px; max-height:90vh; overflow-y:auto; position:relative;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                    <h2 id="modal-student-title">إضافة مترشح جديد</h2>
                    <button onclick="closeStudentModal()" style="background:none;border:none;color:var(--text-muted);font-size:1.5rem;cursor:pointer;"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <form id="student-form" onsubmit="saveStudent(event)">
                    <input type="hidden" id="s-id">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>رقم القاعة <span style="color:#ef4444;">*</span></label>
                            <input type="number" class="form-control" id="s-room" placeholder="مثال: 1" min="1" required>
                        </div>
                        <div class="form-group">
                            <label>رقم اللجنة</label>
                            <input type="text" class="form-control" id="s-committee" placeholder="رقم اللجنة">
                        </div>
                        <div class="form-group">
                            <label>رقم التسجيل <span style="color:#ef4444;">*</span></label>
                            <input type="text" class="form-control" id="s-regnum" placeholder="رقم التسجيل الرسمي" required>
                        </div>
                        <div class="form-group">
                            <label>اللقب (بالعربية) <span style="color:#ef4444;">*</span></label>
                            <input type="text" class="form-control" id="s-lastname" placeholder="اللقب" required>
                        </div>
                        <div class="form-group">
                            <label>الاسم (بالعربية) <span style="color:#ef4444;">*</span></label>
                            <input type="text" class="form-control" id="s-firstname" placeholder="الاسم" required>
                        </div>
                        <div class="form-group">
                            <label>تاريخ الميلاد</label>
                            <input type="date" class="form-control" id="s-dob">
                        </div>
                        <div class="form-group">
                            <label>مكان الميلاد</label>
                            <input type="text" class="form-control" id="s-pob" placeholder="ولاية / بلدية الميلاد">
                        </div>
                        <div class="form-group">
                            <label>الجنس</label>
                            <select class="form-control" id="s-gender">
                                <option value="">-- اختر --</option>
                                <option value="ذكر">ذكر</option>
                                <option value="أنثى">أنثى</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>المادة / الشعبة</label>
                            <input type="text" class="form-control" id="s-branch" placeholder="مثال: علوم / آداب / رياضيات">
                        </div>
                    </div>
                    <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:20px;">
                        <button type="button" class="btn btn-secondary" onclick="closeStudentModal()">إلغاء</button>
                        <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> حفظ</button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

window.openStudentModal = function(id) {
    const modal = document.getElementById('student-modal');
    modal.style.display = 'flex';
    document.getElementById('s-id').value = '';
    document.getElementById('s-room').value = '';
    document.getElementById('s-committee').value = '';
    document.getElementById('s-regnum').value = '';
    document.getElementById('s-lastname').value = '';
    document.getElementById('s-firstname').value = '';
    document.getElementById('s-dob').value = '';
    document.getElementById('s-pob').value = '';
    document.getElementById('s-gender').value = '';
    document.getElementById('s-branch').value = '';
    document.getElementById('modal-student-title').textContent = 'إضافة مترشح جديد';

    if (id !== null) {
        const students = DB.get('students');
        const s = students.find(x => x.id === id);
        if (s) {
            document.getElementById('modal-student-title').textContent = 'تعديل بيانات المترشح';
            document.getElementById('s-id').value = s.id;
            document.getElementById('s-room').value = s.room || '';
            document.getElementById('s-committee').value = s.committee || '';
            document.getElementById('s-regnum').value = s.regNum || '';
            document.getElementById('s-lastname').value = s.lastName || '';
            document.getElementById('s-firstname').value = s.firstName || '';
            document.getElementById('s-dob').value = s.dob || '';
            document.getElementById('s-pob').value = s.pob || '';
            document.getElementById('s-gender').value = s.gender || '';
            document.getElementById('s-branch').value = s.branch || '';
        }
    }
};

window.closeStudentModal = function() {
    document.getElementById('student-modal').style.display = 'none';
};

window.saveStudent = function(e) {
    e.preventDefault();
    const students = DB.get('students');
    const id = document.getElementById('s-id').value;
    const record = {
        id: id ? parseInt(id) : nextId(students),
        room: document.getElementById('s-room').value,
        committee: document.getElementById('s-committee').value,
        regNum: document.getElementById('s-regnum').value,
        lastName: document.getElementById('s-lastname').value,
        firstName: document.getElementById('s-firstname').value,
        dob: document.getElementById('s-dob').value,
        pob: document.getElementById('s-pob').value,
        gender: document.getElementById('s-gender').value,
        branch: document.getElementById('s-branch').value
    };

    if (id) {
        const idx = students.findIndex(x => x.id === parseInt(id));
        if (idx !== -1) students[idx] = record;
    } else {
        students.push(record);
    }
    DB.set('students', students);
    closeStudentModal();
    renderStudentsData();
};

window.editStudent = function(id) { openStudentModal(id); };

window.deleteStudent = function(id) {
    if (!confirm('هل تريد حذف هذا المترشح؟')) return;
    let students = DB.get('students');
    students = students.filter(s => s.id !== id);
    DB.set('students', students);
    renderStudentsData();
};

window.exportStudentsCSV = function() {
    const students = DB.get('students');
    if (!students.length) { alert('لا توجد بيانات للتصدير'); return; }
    const headers = ['رقم القاعة','رقم اللجنة','رقم التسجيل','اللقب','الاسم','تاريخ الميلاد','مكان الميلاد','الجنس','المادة/الشعبة'];
    const rows = students.map(s => [s.room,s.committee,s.regNum,s.lastName,s.firstName,s.dob,s.pob,s.gender,s.branch].join(','));
    const csv = '\uFEFF' + headers.join(',') + '\n' + rows.join('\n');
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'المترشحون.csv';
    a.click();
};


// =============================================
// TEACHERS/MEMBERS DATA - بيانات الأساتذة وأعضاء المركز
// =============================================
function renderTeachersData() {
    const teachers = DB.get('teachers');
    const searchTerm = window._teacherSearch || '';
    const filtered = teachers.filter(t =>
        !searchTerm ||
        (t.lastName || '').includes(searchTerm) ||
        (t.firstName || '').includes(searchTerm) ||
        (t.institution || '').includes(searchTerm) ||
        (t.speciality || '').includes(searchTerm)
    );

    const rows = filtered.map((t, idx) => `
        <tr>
            <td>${idx + 1}</td>
            <td>${t.fileNum || '-'}</td>
            <td><strong>${t.lastName || ''} ${t.firstName || ''}</strong></td>
            <td dir="ltr" style="text-align:right;">${t.nameFr || '-'}</td>
            <td>${t.rank || '-'}</td>
            <td>${t.category || '-'}</td>
            <td>${t.speciality || '-'}</td>
            <td>${t.institution || '-'}</td>
            <td>${t.dob || '-'}</td>
            <td>${t.ccp || '-'}</td>
            <td style="white-space:nowrap;">
                <button class="btn-icon" title="تعديل" onclick="editTeacher(${t.id})"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn-icon" title="حذف" style="color:#ef4444;" onclick="deleteTeacher(${t.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="11" style="text-align:center;padding:30px;color:var(--text-muted);">لا توجد بيانات. أضف أول عضو</td></tr>';

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1><i class="fa-solid fa-chalkboard-user"></i> بيانات الأساتذة وأعضاء المركز</h1>
                <div style="display:flex;gap:10px;">
                    <span class="badge badge-success" style="font-size:1rem;padding:8px 16px;">${teachers.length} عضو</span>
                    <button class="btn btn-primary" onclick="openTeacherModal(null)"><i class="fa-solid fa-plus"></i> إضافة عضو</button>
                </div>
            </div>

            <div class="glass-card" style="margin-bottom:15px; display:flex; gap:15px; align-items:center; flex-wrap:wrap;">
                <div style="flex:1; min-width:220px;">
                    <input type="text" class="form-control" placeholder="🔍 بحث بالاسم أو المؤسسة أو التخصص..." value="${searchTerm}" oninput="window._teacherSearch=this.value; renderTeachersData();">
                </div>
                <button class="btn btn-secondary" onclick="window._teacherSearch=''; renderTeachersData();"><i class="fa-solid fa-xmark"></i> مسح</button>
                <button class="btn" style="background:var(--glass-border);" onclick="exportTeachersCSV()"><i class="fa-solid fa-download"></i> تصدير CSV</button>
                <button class="btn" style="background:#ef444420;color:#ef4444;" onclick="if(confirm('حذف جميع البيانات؟')){DB.set(\'teachers\',[]);window._teacherSearch=\'\';renderTeachersData();}"><i class="fa-solid fa-trash"></i> حذف الكل</button>
            </div>

            <div class="glass-card" style="overflow-x:auto;">
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>رقم الملف</th>
                                <th>اللقب والاسم (عربي)</th>
                                <th>الاسم بالفرنسية</th>
                                <th>الرتبة</th>
                                <th>الصنف</th>
                                <th>التخصص</th>
                                <th>المؤسسة</th>
                                <th>تاريخ الميلاد</th>
                                <th>ح.بريدي CCP</th>
                                <th>إجراءات</th>
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Teacher Modal -->
        <div id="teacher-modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6); z-index:9999; align-items:center; justify-content:center; padding:20px;">
            <div style="background:var(--sidebar-bg); border:1px solid var(--glass-border); border-radius:16px; padding:30px; width:100%; max-width:800px; max-height:90vh; overflow-y:auto; position:relative;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                    <h2 id="modal-teacher-title">إضافة عضو جديد</h2>
                    <button onclick="closeTeacherModal()" style="background:none;border:none;color:var(--text-muted);font-size:1.5rem;cursor:pointer;"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <form id="teacher-form" onsubmit="saveTeacher(event)">
                    <input type="hidden" id="t-id">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>رقم الملف <span style="color:#ef4444;">*</span></label>
                            <input type="text" class="form-control" id="t-filenum" placeholder="رقم الملف الوظيفي" required>
                        </div>
                        <div class="form-group">
                            <label>اللقب (بالعربية) <span style="color:#ef4444;">*</span></label>
                            <input type="text" class="form-control" id="t-lastname" placeholder="اللقب" required>
                        </div>
                        <div class="form-group">
                            <label>الاسم (بالعربية) <span style="color:#ef4444;">*</span></label>
                            <input type="text" class="form-control" id="t-firstname" placeholder="الاسم" required>
                        </div>
                        <div class="form-group">
                            <label>الاسم واللقب بالفرنسية</label>
                            <input type="text" class="form-control" id="t-namefr" placeholder="Nom et prénom" dir="ltr">
                        </div>
                        <div class="form-group">
                            <label>تاريخ الميلاد</label>
                            <input type="date" class="form-control" id="t-dob">
                        </div>
                        <div class="form-group">
                            <label>مكان الميلاد</label>
                            <input type="text" class="form-control" id="t-pob" placeholder="ولاية / بلدية الميلاد">
                        </div>
                        <div class="form-group">
                            <label>الرتبة</label>
                            <select class="form-control" id="t-rank">
                                <option value="">-- اختر --</option>
                                <option>أستاذ متوسط</option>
                                <option>أستاذ ثانوي</option>
                                <option>أستاذ رئيسي</option>
                                <option>أستاذ مكون</option>
                                <option>مفتش تعليم متوسط</option>
                                <option>مفتش تعليم ثانوي</option>
                                <option>مدير مؤسسة</option>
                                <option>موظف إداري</option>
                                <option>أخرى</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>الصنف</label>
                            <select class="form-control" id="t-category">
                                <option value="">-- اختر --</option>
                                <option>11</option><option>12</option><option>13</option>
                                <option>14</option><option>15</option><option>16</option>
                                <option>17</option><option>18</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>التخصص</label>
                            <input type="text" class="form-control" id="t-speciality" placeholder="اللغة العربية / الرياضيات / ...">
                        </div>
                        <div class="form-group">
                            <label>المؤسسة <span style="color:#ef4444;">*</span></label>
                            <input type="text" class="form-control" id="t-institution" placeholder="اسم المؤسسة" required>
                        </div>
                        <div class="form-group">
                            <label>الحساب البريدي CCP</label>
                            <input type="text" class="form-control" id="t-ccp" placeholder="CCP / RIB" dir="ltr">
                        </div>
                        <div class="form-group">
                            <label>المفتاح (CLE)</label>
                            <input type="text" class="form-control" id="t-cle" placeholder="CLE" dir="ltr">
                        </div>
                    </div>
                    <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:20px;">
                        <button type="button" class="btn btn-secondary" onclick="closeTeacherModal()">إلغاء</button>
                        <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> حفظ</button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

window.openTeacherModal = function(id) {
    const modal = document.getElementById('teacher-modal');
    modal.style.display = 'flex';
    const fields = ['t-id','t-filenum','t-lastname','t-firstname','t-namefr','t-dob','t-pob','t-rank','t-category','t-speciality','t-institution','t-ccp','t-cle'];
    fields.forEach(f => { const el = document.getElementById(f); if(el) el.value = ''; });
    document.getElementById('modal-teacher-title').textContent = 'إضافة عضو جديد';

    if (id !== null) {
        const teachers = DB.get('teachers');
        const t = teachers.find(x => x.id === id);
        if (t) {
            document.getElementById('modal-teacher-title').textContent = 'تعديل بيانات العضو';
            document.getElementById('t-id').value = t.id;
            document.getElementById('t-filenum').value = t.fileNum || '';
            document.getElementById('t-lastname').value = t.lastName || '';
            document.getElementById('t-firstname').value = t.firstName || '';
            document.getElementById('t-namefr').value = t.nameFr || '';
            document.getElementById('t-dob').value = t.dob || '';
            document.getElementById('t-pob').value = t.pob || '';
            document.getElementById('t-rank').value = t.rank || '';
            document.getElementById('t-category').value = t.category || '';
            document.getElementById('t-speciality').value = t.speciality || '';
            document.getElementById('t-institution').value = t.institution || '';
            document.getElementById('t-ccp').value = t.ccp || '';
            document.getElementById('t-cle').value = t.cle || '';
        }
    }
};

window.closeTeacherModal = function() {
    document.getElementById('teacher-modal').style.display = 'none';
};

window.saveTeacher = function(e) {
    e.preventDefault();
    const teachers = DB.get('teachers');
    const id = document.getElementById('t-id').value;
    const record = {
        id: id ? parseInt(id) : nextId(teachers),
        fileNum: document.getElementById('t-filenum').value,
        lastName: document.getElementById('t-lastname').value,
        firstName: document.getElementById('t-firstname').value,
        nameFr: document.getElementById('t-namefr').value,
        dob: document.getElementById('t-dob').value,
        pob: document.getElementById('t-pob').value,
        rank: document.getElementById('t-rank').value,
        category: document.getElementById('t-category').value,
        speciality: document.getElementById('t-speciality').value,
        institution: document.getElementById('t-institution').value,
        ccp: document.getElementById('t-ccp').value,
        cle: document.getElementById('t-cle').value
    };

    if (id) {
        const idx = teachers.findIndex(x => x.id === parseInt(id));
        if (idx !== -1) teachers[idx] = record;
    } else {
        teachers.push(record);
    }
    DB.set('teachers', teachers);
    closeTeacherModal();
    renderTeachersData();
};

window.editTeacher = function(id) { openTeacherModal(id); };

window.deleteTeacher = function(id) {
    if (!confirm('هل تريد حذف هذا العضو؟')) return;
    let teachers = DB.get('teachers');
    teachers = teachers.filter(t => t.id !== id);
    DB.set('teachers', teachers);
    renderTeachersData();
};

window.exportTeachersCSV = function() {
    const teachers = DB.get('teachers');
    if (!teachers.length) { alert('لا توجد بيانات للتصدير'); return; }
    const headers = ['رقم الملف','اللقب','الاسم','الاسم بالفرنسية','تاريخ الميلاد','مكان الميلاد','الرتبة','الصنف','التخصص','المؤسسة','CCP','CLE'];
    const rows = teachers.map(t => [t.fileNum,t.lastName,t.firstName,t.nameFr,t.dob,t.pob,t.rank,t.category,t.speciality,t.institution,t.ccp,t.cle].join(','));
    const csv = '\uFEFF' + headers.join(',') + '\n' + rows.join('\n');
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'الأساتذة.csv';
    a.click();
};

// النسخة الجديدة المعاد برمجتها لقسم الغيابات
function renderAbsences() {
    // 1. جلب البيانات الأساسية
    const subjects = DB.get('subjects') || [];
    const students = DB.get('students') || [];
    const teachers = DB.get('teachers') || [];
    
    const currentUser = JSON.parse(localStorage.getItem('amanati_currentUser') || '{}');
    
    // 2. إدارة المادة الحالية
    if (!window._currentSubjId && subjects.length > 0) {
        window._currentSubjId = subjects[0].id;
    }
    const currentSubj = subjects.find(s => s.id == window._currentSubjId);

    // 3. جلب بيانات الغياب بطريقة آمنة جداً
    let rawAbs = window._currentSubjId ? DB.get(`absences_${window._currentSubjId}`) : null;
    let absData = { students: [], teachers: [] };
    if (rawAbs && typeof rawAbs === 'object' && !Array.isArray(rawAbs)) {
        absData = rawAbs;
    }
    if (!absData.students) absData.students = [];
    if (!absData.teachers) absData.teachers = [];

    // 4. بناء الواجهة
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <div>
                    <h1><i class="fa-solid fa-user-check"></i> وحدة تسجيل الحضور والغياب</h1>
                    <p style="color:var(--text-muted);">إدارة غيابات المترشحين والحراس لمادة: ${currentSubj ? currentSubj.name : '---'}</p>
                </div>
                <div style="background:white; padding:10px; border-radius:12px; box-shadow:var(--shadow-sm); display:flex; gap:10px; align-items:center;">
                    <label style="font-weight:bold; color:var(--primary-color);">اختر مادة الامتحان:</label>
                    <select class="form-control" style="width:250px; border-color:var(--primary-color);" onchange="window._currentSubjId=this.value; renderAbsences();">
                        ${subjects.map(s => `<option value="${s.id}" ${s.id == window._currentSubjId ? 'selected' : ''}>${s.name} (دورة 2026)</option>`).join('')}
                    </select>
                </div>
            </div>

            <div class="glass-card" style="background:rgba(59, 130, 246, 0.05); border-right: 4px solid #3b82f6; margin-bottom:20px; padding:15px;">
                <div style="display:flex; align-items:center; gap:12px;">
                    <i class="fa-solid fa-info-circle" style="color:#3b82f6; font-size:1.2rem;"></i>
                    <p style="font-size:0.85rem; color:var(--text-main);">
                        تنبيه: يتم اعتبار جميع المترشحين كـ <strong>حاضرين</strong> افتراضياً. يرجى الضغط فقط على الأشخاص <strong>الغائبين</strong> لتسجيل غيابهم.
                    </p>
                </div>
            </div>

            ${!currentSubj ? `
                <div class="glass-card" style="text-align:center; padding:50px;">
                    <i class="fa-solid fa-triangle-exclamation" style="font-size:3rem; color:#f59e0b; margin-bottom:15px;"></i>
                    <h3>لم يتم العثور على مواد امتحان</h3>
                    <p>يرجى إضافة جدول المواد أولاً لتتمكن من تسجيل الغيابات.</p>
                </div>
            ` : `
                <div class="grid-2" style="grid-template-columns: 2fr 1fr; gap:25px;">
                    <!-- قائمة المترشحين حسب القاعة -->
                    <div class="glass-card" style="border-top: 5px solid var(--primary-color);">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                            <div>
                                <h3 style="margin:0;"><i class="fa-solid fa-users"></i> قائمة المترشحين حسب القاعة</h3>
                                <p style="font-size:0.8rem; color:var(--text-muted);">اختر القاعة لتحديث الغيابات</p>
                            </div>
                            <select class="form-control" style="width:180px; font-weight:bold;" onchange="window._absRoom=this.value; renderAbsences();">
                                <option value="">-- اختر القاعة --</option>
                                ${[...new Set(students.map(s => s.room || s.roomNumber))].filter(r => r).sort((a,b)=>a-b).map(r => `<option value="${r}" ${window._absRoom == r ? 'selected' : ''}>القاعة رقم ${r}</option>`).join('')}
                            </select>
                        </div>

                        ${window._absRoom ? `
                            <div style="max-height:600px; overflow-y:auto;">
                                <table class="data-table">
                                    <thead style="position:sticky; top:0; background:white; z-index:5;">
                                        <tr>
                                            <th>#</th>
                                            <th>رقم التسجيل</th>
                                            <th>اللقب والاسم</th>
                                            <th style="text-align:center;">إجراء</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${students.filter(s => (s.room || s.roomNumber) == window._absRoom).map((s, idx) => {
                                            const reg = s.regNum || s.regNumber;
                                            const isAbsent = absData.students.includes(reg);
                                            return `
                                                <tr style="background:${isAbsent ? '#fff1f2' : 'transparent'};">
                                                    <td>${idx + 1}</td>
                                                    <td style="font-weight:700;">${reg}</td>
                                                    <td>${s.lastName} ${s.firstName}</td>
                                                    <td style="text-align:center;">
                                                        <button onclick="window.newToggleAbsence('${reg}')" 
                                                                style="cursor:pointer; padding:6px 15px; border-radius:8px; border:none; color:white; font-weight:bold; transition:0.2s;
                                                                       background:${isAbsent ? '#ef4444' : '#10b981'}; min-width:90px;">
                                                            ${isAbsent ? 'غائب' : 'حاضر'}
                                                        </button>
                                                    </td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        ` : `
                            <div style="text-align:center; padding:50px; background:#f9fafb; border:2px dashed #e5e7eb; border-radius:12px;">
                                <p style="color:#6b7280;">يرجى اختيار رقم القاعة لعرض المترشحين</p>
                            </div>
                        `}
                    </div>

                    <div style="display:flex; flex-direction:column; gap:25px;">
                        <!-- غياب المؤطرين -->
                        <div class="glass-card" style="border-top: 5px solid #3b82f6;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                                <h3><i class="fa-solid fa-user-tie"></i> غياب الحراس</h3>
                            </div>
                            <table class="data-table">
                                <thead><tr><th>اللقب والاسم</th><th>إجراء</th></tr></thead>
                                <tbody>
                                    ${teachers.slice(0, 10).map(t => {
                                        const isAbsent = absData.teachers.includes(t.id);
                                        return `<tr>
                                            <td>${t.lastName} ${t.firstName}</td>
                                            <td style="text-align:center;">
                                                <button onclick="window.newToggleTeacherAbsence(${t.id})" 
                                                        style="cursor:pointer; border:1px solid ${isAbsent ? '#ef4444' : '#3b82f6'}; 
                                                               background:${isAbsent ? '#ef4444' : 'transparent'}; color:${isAbsent ? 'white' : '#3b82f6'}; padding:4px 10px; border-radius:6px; font-size:0.8rem;">
                                                    ${isAbsent ? 'غائب' : 'حاضر'}
                                                </button>
                                            </td>
                                        </tr>`;
                                    }).join('')}
                                </tbody>
                            </table>
                            <button class="btn btn-secondary" style="width:100%; margin-top:10px;" onclick="window.printAbsenceReport('teachers')">طباعة محضر غياب الحراس</button>
                        </div>

                        <!-- إحصائيات سريعة -->
                        <div class="glass-card" style="background:var(--primary-color); color:white;">
                            <h3>إحصائيات المادة</h3>
                            <div style="margin-top:15px;">
                                <div style="display:flex; justify-content:space-between; margin-bottom:5px;"><span>المترشحين الغائبين:</span><strong>${absData.students.length}</strong></div>
                                <div style="display:flex; justify-content:space-between;"><span>الحراس الغائبين:</span><strong>${absData.teachers.length}</strong></div>
                            </div>
                            <button class="btn btn-primary" style="background:white; color:var(--primary-color); width:100%; margin-top:20px;" onclick="window.printAbsenceReport('students')">طباعة كشف غيابات المترشحين</button>
                        </div>
                    </div>
                </div>
            `}
        </div>
    `;
}

// دالة التغيير للمترشحين
window.newToggleAbsence = function(regNum) {
    if (!window._currentSubjId) return;
    let data = DB.get(`absences_${window._currentSubjId}`);
    if (!data || Array.isArray(data)) data = { students: [], teachers: [] };
    if (!data.students) data.students = [];
    
    const idx = data.students.indexOf(regNum);
    if (idx > -1) data.students.splice(idx, 1);
    else data.students.push(regNum);
    
    DB.set(`absences_${window._currentSubjId}`, data);
    renderAbsences();
}

// دالة التغيير للأساتذة
window.newToggleTeacherAbsence = function(id) {
    if (!window._currentSubjId) return;
    let data = DB.get(`absences_${window._currentSubjId}`);
    if (!data || Array.isArray(data)) data = { students: [], teachers: [] };
    if (!data.teachers) data.teachers = [];
    
    const idx = data.teachers.indexOf(id);
    if (idx > -1) data.teachers.splice(idx, 1);
    else data.teachers.push(id);
    
    DB.set(`absences_${window._currentSubjId}`, data);
    renderAbsences();
}

// توفير الأسماء القديمة للتوافق إذا تم استدعاؤها من مكان آخر
window.toggleStudentAbsence = window.newToggleAbsence;
window.toggleTeacherAbsence = window.newToggleTeacherAbsence;
window.addStudentAbsence = function() {
    const reg = document.getElementById('abs-reg') ? document.getElementById('abs-reg').value.trim() : null;
    if(reg) window.newToggleAbsence(reg);
};
window.removeStudentAbsence = window.newToggleAbsence;

function renderMembersData() {
    renderSecretariatSigns();
}

// =============================================
// SECRETARIAT & SIGNATURES - إمضاءات الأمانة والاتصال
// =============================================

const CENTER_ROLES = [
    { value: 'حارس', label: 'حارس', color: '#10b981' },
    { value: 'أمانة', label: 'أمانة', color: '#8b5cf6' },
    { value: 'اتصال', label: 'اتصال', color: '#3b82f6' },
    { value: 'رئيس المركز', label: 'رئيس المركز', color: '#ef4444' },
    { value: 'نائب الرئيس الأول', label: 'نائب أول', color: '#f59e0b' },
    { value: 'نائب الرئيس الثاني', label: 'نائب ثاني', color: '#f59e0b' },
    { value: 'نائب الرئيس الثالث', label: 'نائب ثالث', color: '#f59e0b' },
    { value: 'ملاحظ', label: 'ملاحظ', color: '#06b6d4' },
    { value: 'طاقم طبي', label: 'طاقم طبي', color: '#e11d48' },
    { value: 'أمن', label: 'أمن', color: '#64748b' },
    { value: 'حماية مدنية', label: 'حماية مدنية', color: '#dc2626' },
];

function getRoleColor(role) {
    const r = CENTER_ROLES.find(x => x.value === role);
    return r ? r.color : '#64748b';
}

window.updateTeacherRole = function(id, role) {
    const teachers = DB.get('teachers');
    const idx = teachers.findIndex(t => t.id === id);
    if (idx !== -1) {
        teachers[idx].centerRole = role;
        DB.set('teachers', teachers);
        // Update badge in DOM without full re-render
        const badge = document.getElementById(`role-badge-${id}`);
        if (badge) {
            const color = getRoleColor(role);
            badge.textContent = role;
            badge.style.background = color + '20';
            badge.style.color = color;
        }
    }
};

function renderSecretariatSigns() {
    const teachers = DB.get('teachers');
    const center = DB.getCenterInfo();
    const today = new Date().toLocaleDateString('ar-DZ');

    // Group by role
    const secretariat = teachers.filter(t => t.centerRole === 'أمانة');
    const communication = teachers.filter(t => t.centerRole === 'اتصال');
    const secComm = [...secretariat, ...communication];

    const roleOptions = CENTER_ROLES.map(r =>
        `<option value="${r.value}">${r.label}</option>`
    ).join('');

    const assignRows = teachers.length > 0 ? teachers.map((t, idx) => {
        const role = t.centerRole || 'حارس';
        const color = getRoleColor(role);
        return `<tr>
            <td>${idx + 1}</td>
            <td><strong>${t.lastName || ''} ${t.firstName || ''}</strong></td>
            <td>${t.rank || '-'}</td>
            <td>${t.speciality || '-'}</td>
            <td>${t.institution || '-'}</td>
            <td>
                <span id="role-badge-${t.id}" style="display:inline-block;background:${color}20;color:${color};padding:2px 8px;border-radius:20px;font-size:12px;margin-bottom:4px;">${role}</span><br>
                <select class="form-control" style="min-width:130px;font-size:12px;"
                    onchange="updateTeacherRole(${t.id}, this.value)">
                    ${CENTER_ROLES.map(r => `<option value="${r.value}" ${role===r.value?'selected':''}>${r.label}</option>`).join('')}
                </select>
            </td>
        </tr>`;
    }).join('') : '<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--text-muted);">أدخل بيانات الأساتذة أولاً من قسم "بيانات الأساتذة"</td></tr>';

    // Summary counters
    const counts = {};
    CENTER_ROLES.forEach(r => { counts[r.value] = teachers.filter(t => (t.centerRole || 'حارس') === r.value).length; });

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1><i class="fa-solid fa-file-signature"></i> إمضاءات الأمانة والاتصال</h1>
            </div>

            <!-- Counters -->
            <div class="stats-grid" style="margin-bottom:15px;">
                <div class="stat-card">
                    <div class="stat-icon" style="background:#8b5cf620;"><i class="fa-solid fa-file-signature" style="color:#8b5cf6;"></i></div>
                    <div class="stat-details"><h4>الأمانة</h4><h2>${secretariat.length}</h2></div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon" style="background:#3b82f620;"><i class="fa-solid fa-phone" style="color:#3b82f6;"></i></div>
                    <div class="stat-details"><h4>الاتصال</h4><h2>${communication.length}</h2></div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon" style="background:#10b98120;"><i class="fa-solid fa-chalkboard-user" style="color:#10b981;"></i></div>
                    <div class="stat-details"><h4>الحراس</h4><h2>${counts['حارس']||0}</h2></div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon" style="background:#ef444420;"><i class="fa-solid fa-crown" style="color:#ef4444;"></i></div>
                    <div class="stat-details"><h4>هيئة المركز</h4><h2>${(counts['رئيس المركز']||0)+(counts['نائب الرئيس الأول']||0)+(counts['نائب الرئيس الثاني']||0)+(counts['نائب الرئيس الثالث']||0)}</h2></div>
                </div>
            </div>

            <!-- Role Assignment Table -->
            <div class="glass-card" style="margin-bottom:15px;">
                <h3 style="margin-bottom:15px;display:flex;align-items:center;gap:8px;"><i class="fa-solid fa-tags"></i> تعيين الوظائف في المركز</h3>
                <p style="color:var(--text-muted);font-size:13px;margin-bottom:15px;">حدّد وظيفة كل عضو — البيانات تُحفظ تلقائياً وتُستخدم لتوليد جميع الوثائق الرسمية.</p>
                <div style="overflow-x:auto;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>اللقب والاسم</th>
                                <th>الرتبة / الإطار</th>
                                <th>التخصص</th>
                                <th>مؤسسة العمل</th>
                                <th>الوظيفة في المركز</th>
                            </tr>
                        </thead>
                        <tbody>${assignRows}</tbody>
                    </table>
                </div>
            </div>

            <!-- Print Buttons -->
            <div class="glass-card">
                <h3 style="margin-bottom:15px;display:flex;align-items:center;gap:8px;"><i class="fa-solid fa-print"></i> طباعة وثائق الأمانة — الإجراء 10</h3>
                <div class="form-grid">
                    <div class="glass-card" style="text-align:center;padding:20px;display:flex;flex-direction:column;gap:10px;align-items:center;border-right:4px solid #8b5cf6;">
                        <i class="fa-solid fa-clipboard-list" style="font-size:2rem;color:#8b5cf6;"></i>
                        <strong>جدول حضور أعضاء الأمانة والاتصال</strong>
                        <small style="color:var(--text-muted);">إجراء 10 — ${secComm.length} عضو</small>
                        <button class="btn btn-primary" onclick="printSecretariatAttendance()"><i class="fa-solid fa-print"></i> طباعة</button>
                    </div>
                    <div class="glass-card" style="text-align:center;padding:20px;display:flex;flex-direction:column;gap:10px;align-items:center;border-right:4px solid #10b981;">
                        <i class="fa-solid fa-users" style="font-size:2rem;color:#10b981;"></i>
                        <strong>جدول إجمالي للحاضرين في مركز الإجراء</strong>
                        <small style="color:var(--text-muted);">${teachers.length} عضو في المركز</small>
                        <button class="btn btn-primary" onclick="printAllPresent()"><i class="fa-solid fa-print"></i> طباعة</button>
                    </div>
                    <div class="glass-card" style="text-align:center;padding:20px;display:flex;flex-direction:column;gap:10px;align-items:center;border-right:4px solid #f59e0b;">
                        <i class="fa-solid fa-id-card" style="font-size:2rem;color:#f59e0b;"></i>
                        <strong>إستمارة المعلومات الفردية</strong>
                        <small style="color:var(--text-muted);">طبع إستمارة لكل عضو على حدة</small>
                        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;">
                            ${teachers.map(t => `
                                <button class="btn" style="font-size:11px;padding:4px 8px;background:var(--glass-border);" onclick="printMemberInfo(${t.id})">
                                    ${t.lastName||''} ${t.firstName||''}
                                </button>
                            `).join('') || '<span style="color:var(--text-muted);font-size:13px;">لا يوجد أعضاء</span>'}
                        </div>
                        ${teachers.length > 0 ? `<button class="btn btn-primary" onclick="printAllMembersInfo()"><i class="fa-solid fa-print"></i> طباعة الكل دفعة واحدة</button>` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// =============================================
// SECRETARIAT PRINT FUNCTIONS
// =============================================
window.printSecretariatAttendance = function() {
    const teachers = DB.get('teachers');
    const center = DB.getCenterInfo();
    const today = new Date().toLocaleDateString('ar-DZ');
    const printArea = document.getElementById('print-area');

    const secComm = teachers.filter(t => t.centerRole === 'أمانة' || t.centerRole === 'اتصال');

    const logo = `<img src="./assets/logo.png" onerror="this.style.display='none'" style="width:70px;height:70px;object-fit:contain;">`;

    let rows = secComm.map((t, idx) => `
        <tr>
            <td style="border:1px solid #000;padding:5px;text-align:center;">${String(idx+1).padStart(2,'0')}</td>
            <td style="border:1px solid #000;padding:5px;">${t.lastName||''} ${t.firstName||''}</td>
            <td style="border:1px solid #000;padding:5px;">${t.rank||''}</td>
            <td style="border:1px solid #000;padding:5px;">${t.institution||''}</td>
            <td style="border:1px solid #000;padding:5px;">${t.centerRole||''}</td>
            <td style="border:1px solid #000;height:35px;"></td>
        </tr>`).join('');

    // Add empty rows
    for (let i = secComm.length; i < Math.max(10, secComm.length + 3); i++) {
        rows += `<tr><td style="border:1px solid #000;height:30px;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>`;
    }

    const html = `<div dir="rtl" style="font-family:'Arial',sans-serif;padding:20px;font-size:12px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <div style="width: 80px; text-align: center;">
                <img src="./assets/logo.png" style="width: 60px; height: 60px; object-fit: contain;" onerror="this.style.display='none'">
            </div>
            <div style="text-align: center; flex: 1;">
                <div style="font-size:14px; font-weight:bold;">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                <div style="font-size:13px; font-weight:bold;">وزارة التربية الوطنية</div>
            </div>
            <div style="width: 80px;"></div>
        </div>
        <div style="text-align:left;font-size:11px;margin-bottom:6px;">الديوان الوطني للامتحانات و المسابقات</div>
        <div style="text-align:center;margin:12px 0;"><h2 style="display:inline-block;border:2px solid #000;padding:6px 25px;font-size:16px;">جدول حضور أعضاء الأمانة و الاتصال</h2></div>

        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
            <span>مركز الإجراء: <strong>${center.name||'...............'}</strong></span>
            <span>رمز المركز: <strong style="border:1px solid #000;padding:2px 10px;">${center.code||'......'}</strong></span>
            <span>الولاية: <strong>${center.wilaya||'.......'}</strong></span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
            <span>شهادة: <strong>${center.examType||'..........'}</strong></span>
            <span>دورة: <strong>${center.session||'..........'}</strong></span>
        </div>
        <div style="font-size:12px;margin-bottom:12px;">التاريخ: <strong>${today}</strong></div>

        <table style="width:100%;border-collapse:collapse;text-align:center;">
            <thead><tr style="background:#f3f4f6;">
                <th style="border:1px solid #000;padding:6px;">الرقم</th>
                <th style="border:1px solid #000;padding:6px;">اللقب و الإسم</th>
                <th style="border:1px solid #000;padding:6px;">الإطار</th>
                <th style="border:1px solid #000;padding:6px;">مؤسسة العمل</th>
                <th style="border:1px solid #000;padding:6px;">الوظيفة في المركز</th>
                <th style="border:1px solid #000;padding:6px;">الإمضاء</th>
            </tr></thead>
            <tbody>${rows}</tbody>
        </table>

        <div style="margin-top:15px;font-size:11px;display:flex;justify-content:space-between;align-items:flex-end;">
            <div>
                <div>يحدد في الملاحظة الطابق المكلف به كل عضو اتصال</div>
                <div style="margin-top:8px;">حرر بـ <strong>${center.wilaya||'........'}</strong> في <strong>${today}</strong></div>
                <div style="margin-top:5px;font-weight:bold;">رئيس (ة) المركز</div>
            </div>
            <div style="font-size:20px;font-weight:bold;border:2px solid #000;padding:5px 15px;">اجـراء 10</div>
        </div>
    </div>`;

    printArea.innerHTML = html;
    window.print();
};

window.printAllPresent = function() {
    const teachers = DB.get('teachers');
    const center = DB.getCenterInfo();
    const printArea = document.getElementById('print-area');
    const logo = `<img src="./assets/logo.png" onerror="this.style.display='none'" style="width:70px;height:70px;object-fit:contain;">`;

    const rows = teachers.map((t, idx) => {
        const role = t.centerRole || 'حارس';
        return `<tr>
            <td style="border:1px solid #000;padding:4px;text-align:center;">${String(idx+1).padStart(2,'0')}</td>
            <td style="border:1px solid #000;padding:4px;">${t.lastName||''} ${t.firstName||''}</td>
            <td style="border:1px solid #000;padding:4px;">${t.institution||'-'}</td>
            <td style="border:1px solid #000;padding:4px;">${t.rank||'-'}</td>
            <td style="border:1px solid #000;padding:4px;">${t.speciality||'-'}</td>
            <td style="border:1px solid #000;padding:4px;text-align:center;"><strong>${role}</strong></td>
        </tr>`;
    }).join('');

    const html = `<div dir="rtl" style="font-family:'Arial',sans-serif;padding:20px;font-size:11px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <div style="width:70px;">${logo}</div>
            <div style="text-align:center;flex:1;">
                <div style="font-size:13px;font-weight:bold;">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                <div style="font-size:12px;">وزارة التربية الوطنية</div>
            </div>
            <div style="width:70px;"></div>
        </div>
        <div style="text-align:left;font-size:11px;margin-bottom:6px;">الديوان الوطني للامتحانات و المسابقات</div>
        <div style="text-align:center;margin:10px 0;"><h2 style="display:inline-block;border:2px solid #000;padding:5px 20px;font-size:15px;">جدول إجمالي للحاضرين في مركز الإجراء</h2></div>

        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;">
            <span>مركز الإجراء: <strong>${center.name||'..............'}</strong></span>
            <span>رمز المركز: <strong style="border:1px solid #000;padding:1px 8px;">${center.code||'......'}</strong></span>
            <span>الولاية: <strong>${center.wilaya||'.......'}</strong></span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:10px;">
            <span>شهادة: <strong>${center.examType||'..........'}</strong></span>
            <span>الدورة: <strong>${center.session||'..........'}</strong></span>
        </div>

        <table style="width:100%;border-collapse:collapse;text-align:center;font-size:11px;">
            <thead><tr style="background:#f3f4f6;">
                <th style="border:1px solid #000;padding:5px;">الرقم</th>
                <th style="border:1px solid #000;padding:5px;">اللقب و الاسم</th>
                <th style="border:1px solid #000;padding:5px;">مؤسسة العمل</th>
                <th style="border:1px solid #000;padding:5px;">الإطار</th>
                <th style="border:1px solid #000;padding:5px;">التخصص</th>
                <th style="border:1px solid #000;padding:5px;">الوظيفة بالمركز (*)</th>
            </tr></thead>
            <tbody>${rows || '<tr><td colspan="6" style="padding:15px;border:1px solid #000;">لا توجد بيانات</td></tr>'}</tbody>
        </table>

        <div style="margin-top:10px;font-size:10px;color:#555;">(*) حارس: أستاذ حارس — أمانة: عضو خلية الأمانة — اتصال: عضو خلية الاتصال — رئيس: رئيس المركز — نائب: نائب الرئيس</div>
    </div>`;

    printArea.innerHTML = html;
    window.print();
};

window.printMemberInfo = function(id) {
    const teachers = DB.get('teachers');
    const t = teachers.find(x => x.id === id);
    if (!t) return;
    const center = DB.getCenterInfo();
    const today = new Date().toLocaleDateString('ar-DZ');
    const printArea = document.getElementById('print-area');
    const logo = `<img src="./assets/logo.png" onerror="this.style.display='none'" style="width:70px;height:70px;object-fit:contain;">`;

    const html = `<div dir="rtl" style="font-family:'Arial',sans-serif;padding:25px;font-size:13px;max-width:700px;margin:0 auto;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <div style="width: 80px; text-align: center;">
                <img src="./assets/logo.png" style="width: 60px; height: 60px; object-fit: contain;" onerror="this.style.display='none'">
            </div>
            <div style="text-align: center; flex: 1;">
                <div style="font-size:14px; font-weight:bold;">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                <div style="font-size:13px; font-weight:bold;">وزارة التربية الوطنية</div>
            </div>
            <div style="width: 80px;"></div>
        </div>
        <div style="text-align:left;font-size:11px;margin-bottom:4px;">الديوان الوطني للامتحانات والمسابقات / فرع ${center.wilaya||'......'}</div>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
            <span>مركز الاجراء: <strong>${center.name||'...............'}</strong></span>
            <span>رمز المركز: <strong style="border:1px solid #000;padding:1px 8px;">${center.code||'......'}</strong></span>
            <span>الولاية: <strong>${center.wilaya||'........'}</strong></span>
        </div>
        <div style="font-size:12px;margin-bottom:15px;">
            امتحان <strong>${center.examType||'شهادة البكالوريا'}</strong> دورة: <strong>${center.session||'..........'}</strong>
        </div>

        <div style="text-align:center;margin:15px 0;"><strong style="border:1px solid #000;padding:6px 25px;font-size:15px;">إستمارة معلومات</strong></div>

        <div style="margin:12px 0;line-height:2.2;">
            <div><strong>اللقب :</strong> ${t.lastName||'...........'}</div>
            <div><strong>الاسم :</strong> ${t.firstName||'...........'}</div>
            <div style="display:flex;align-items:center;gap:10px;">
                <strong>NOM et PRENOM :</strong>
                <span dir="ltr" style="font-size:13px;">${(t.nameFr||'').toUpperCase() || '.......................'}</span>
                <span style="font-size:11px;color:#555;">(حسب الصك البريدي)</span>
            </div>
            <div style="display:flex;gap:30px;">
                <span><strong>تاريخ ومكان الميلاد :</strong> ${t.dob||'...........'}</span>
                <span><strong>بـ :</strong> ${t.pob||'...........'}</span>
            </div>
            <div><strong>الرتبة :</strong> ${t.rank||'...........'}</div>
            <div><strong>مؤسسة العمل :</strong> ${t.institution||'...........'}</div>
            <div style="display:flex;gap:30px;">
                <span><strong>الوظيفة بالمركز :</strong> ${t.centerRole||'حارس'}</span>
                <span><strong>المادة :</strong> ${t.speciality||'...........'}</span>
            </div>
            <div style="display:flex;gap:30px;">
                <span><strong>رقم الحساب البريدي الجاري :</strong> ${t.ccp||'...........'}</span>
                <span><strong>المفتاح :</strong> ${t.cle||'...........'}</span>
            </div>
        </div>

        <div style="margin-top:25px;font-size:13px;font-weight:bold;text-align:center;">
            أنا المُمضي(ة) أسفله أصرح بشرفي أن المعلومات المقدمة أعلاه صحيحة
        </div>
        <div style="margin-top:20px;display:flex;justify-content:space-between;font-size:12px;">
            <div>حرر بـ : <strong>${center.wilaya||'..........'}</strong></div>
            <div>في : <strong>${today}</strong></div>
        </div>
        <div style="margin-top:5px;font-size:12px;">الإمضاء:<br><br><br></div>
    </div>`;

    printArea.innerHTML = html;
    window.print();
};

window.printAllMembersInfo = function() {
    const teachers = DB.get('teachers');
    const center = DB.getCenterInfo();
    const today = new Date().toLocaleDateString('ar-DZ');
    const printArea = document.getElementById('print-area');
    const logo = `<img src="./assets/logo.png" onerror="this.style.display='none'" style="width:70px;height:70px;object-fit:contain;">`;

    const pages = teachers.map(t => `
        <div style="page-break-after:always;font-family:'Arial',sans-serif;padding:25px;font-size:13px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                <div style="width:70px;">${logo}</div>
                <div style="text-align:center;flex:1;">
                    <div style="font-size:12px;font-weight:bold;">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                    <div style="font-size:11px;">وزارة التربية الوطنية</div>
                </div>
                <div style="width:70px;"></div>
            </div>
            <div style="text-align:left;font-size:10px;margin-bottom:3px;">الديوان الوطني للامتحانات والمسابقات / فرع ${center.wilaya||'......'}</div>
            <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
                <span>مركز الاجراء: <strong>${center.name||''}</strong></span>
                <span>رمز المركز: <strong style="border:1px solid #000;padding:1px 6px;">${center.code||''}</strong></span>
                <span>الولاية: <strong>${center.wilaya||''}</strong></span>
            </div>
            <div style="font-size:11px;margin-bottom:12px;">امتحان <strong>${center.examType||'شهادة البكالوريا'}</strong> دورة: <strong>${center.session||''}</strong></div>
            <div style="text-align:center;margin:12px 0;"><strong style="border:1px solid #000;padding:5px 20px;font-size:14px;">إستمارة معلومات</strong></div>
            <div style="line-height:2;">
                <div><strong>اللقب :</strong> ${t.lastName||''}</div>
                <div><strong>الاسم :</strong> ${t.firstName||''}</div>
                <div><strong>NOM et PRENOM :</strong> <span dir="ltr">${(t.nameFr||'').toUpperCase()}</span> <span style="font-size:10px;">(حسب الصك البريدي)</span></div>
                <div style="display:flex;gap:25px;"><span><strong>تاريخ الميلاد :</strong> ${t.dob||''}</span><span><strong>بـ :</strong> ${t.pob||''}</span></div>
                <div><strong>الرتبة :</strong> ${t.rank||''}</div>
                <div><strong>مؤسسة العمل :</strong> ${t.institution||''}</div>
                <div style="display:flex;gap:25px;"><span><strong>الوظيفة بالمركز :</strong> ${t.centerRole||'حارس'}</span><span><strong>المادة :</strong> ${t.speciality||''}</span></div>
                <div style="display:flex;gap:25px;"><span><strong>رقم الحساب البريدي الجاري :</strong> ${t.ccp||''}</span><span><strong>المفتاح :</strong> ${t.cle||''}</span></div>
            </div>
            <div style="margin-top:20px;font-size:12px;font-weight:bold;text-align:center;">أنا المُمضي(ة) أسفله أصرح بشرفي أن المعلومات المقدمة أعلاه صحيحة</div>
            <div style="margin-top:15px;display:flex;justify-content:space-between;font-size:11px;">
                <div>حرر بـ: <strong>${center.wilaya||''}</strong></div>
                <div>في: <strong>${today}</strong></div>
            </div>
            <div style="font-size:11px;margin-top:5px;">الإمضاء:<br><br></div>
        </div>
    `).join('');

    printArea.innerHTML = `<div dir="rtl">${pages}</div>`;
    window.print();
};


// =============================================
// HELPER: Schedule Settings & Assignments
// =============================================
function getSchedSettings() {
    return JSON.parse(localStorage.getItem('amanati_sched') || JSON.stringify({
        numRooms: 3, guardsPerRoom: 3, startDate: '', endDate: '', startTime: '8:30'
    }));
}
window.saveSchedSettings = function() {
    const s = {
        numRooms: parseInt(document.getElementById('sched-rooms').value) || 3,
        guardsPerRoom: parseInt(document.getElementById('sched-gpr').value) || 3,
        startDate: document.getElementById('sched-start').value,
        endDate: document.getElementById('sched-end').value,
        startTime: document.getElementById('sched-time').value || '8:30'
    };
    localStorage.setItem('amanati_sched', JSON.stringify(s));
    renderGuardingSchedule();
};
window.updateAssignment = function(teacherId, value, key) {
    const all = JSON.parse(localStorage.getItem('amanati_sched_assign') || '{}');
    if (!all[key]) all[key] = {};
    if (value === 'احتياط' || value === 'غائب') {
        all[key][teacherId] = { type: value };
    } else {
        all[key][teacherId] = { type: 'قاعة', roomNum: parseInt(value.split('_')[1]) };
    }
    localStorage.setItem('amanati_sched_assign', JSON.stringify(all));
    // Update general schedule cell without re-rendering
    const cell = document.getElementById(`gen_${teacherId}`);
    if (cell) {
        const a = all[key][teacherId];
        cell.textContent = a.type === 'قاعة' ? `قاعة(${a.roomNum})` : a.type;
        cell.style.color = a.type === 'غائب' ? '#ef4444' : a.type === 'قاعة' ? 'var(--primary-color)' : '';
    }
};

function getSchedAssign(key) {
    const all = JSON.parse(localStorage.getItem('amanati_sched_assign') || '{}');
    return all[key] || {};
}

function getRoomTeachers(teachers, dayAssign, numRooms) {
    const rooms = {};
    for (let r = 1; r <= numRooms; r++) rooms[r] = [];
    const reserves = [], absents = [];
    teachers.forEach(t => {
        const a = dayAssign[t.id] || { type: 'احتياط' };
        if (a.type === 'قاعة') {
            if (!rooms[a.roomNum]) rooms[a.roomNum] = [];
            rooms[a.roomNum].push(t);
        } else if (a.type === 'غائب') absents.push(t);
        else reserves.push(t);
    });
    return { rooms, reserves, absents };
}

function getExamDates(start, end) {
    if (!start || !end) return [];
    const dates = [];
    let cur = new Date(start);
    const last = new Date(end);
    while (cur <= last) {
        dates.push(cur.toISOString().split('T')[0]);
        cur.setDate(cur.getDate() + 1);
    }
    return dates;
}

// =============================================
// GUARDING SCHEDULE MAIN PAGE
// =============================================
function renderGuardingSchedule() {
    const teachers = DB.get('teachers');
    const settings = getSchedSettings();
    const center = DB.getCenterInfo();
    const currentDay = window._schedDay || settings.startDate || '';
    const currentSession = window._schedSession || 'صباحا';
    const numRooms = settings.numRooms || 3;
    const key = `${currentDay}_${currentSession}`;
    const dayAssign = getSchedAssign(key);
    const examDates = getExamDates(settings.startDate, settings.endDate);

    // Build assignment table rows
    const assignRows = teachers.length > 0 ? teachers.map(t => {
        const a = dayAssign[t.id] || { type: 'احتياط' };
        let selectedVal = a.type === 'قاعة' ? `قاعة_${a.roomNum}` : a.type;
        const roomOpts = Array.from({length: numRooms}, (_, i) =>
            `<option value="قاعة_${i+1}" ${selectedVal===`قاعة_${i+1}`?'selected':''}>قاعة ${i+1}</option>`
        ).join('');
        const bgColor = a.type === 'غائب' ? '#ef444415' : a.type === 'قاعة' ? 'var(--primary-color)15' : '';
        return `<tr style="background:${bgColor};">
            <td><strong>${t.lastName || ''} ${t.firstName || ''}</strong></td>
            <td>${t.rank || '-'}</td>
            <td>${t.speciality || '-'}</td>
            <td>${t.institution || '-'}</td>
            <td>
                <select class="form-control" style="min-width:115px;font-size:12px;"
                    onchange="updateAssignment(${t.id}, this.value, '${key}'); this.closest('tr').style.background=this.value==='غائب'?'#ef444415':this.value.startsWith('قاعة')?'var(--primary-color)15':'';">
                    <option value="احتياط" ${selectedVal==='احتياط'?'selected':''}>🔄 احتياط</option>
                    ${roomOpts}
                    <option value="غائب" ${selectedVal==='غائب'?'selected':''}>❌ غائب</option>
                </select>
            </td>
            <td id="gen_${t.id}" style="color:${a.type==='غائب'?'#ef4444':a.type==='قاعة'?'var(--primary-color)':''};font-weight:bold;font-size:12px;">
                ${a.type==='قاعة'?`قاعة(${a.roomNum})`:a.type}
            </td>
        </tr>`;
    }).join('') : '<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--text-muted);">أدخل بيانات الأساتذة أولاً من قسم "بيانات الأساتذة"</td></tr>';

    // General schedule matrix (all days × sessions)
    const sessions = ['صباحا','مساء'];
    let genHeaders = '<th>الأستاذ</th>';
    examDates.forEach(d => sessions.forEach(s => {
        genHeaders += `<th style="font-size:10px;writing-mode:vertical-rl;min-width:28px;padding:4px 2px;">${d.slice(5)}<br>${s==='صباحا'?'ص':'م'}</th>`;
    }));
    genHeaders += '<th>المجموع</th>';

    const genRows = teachers.map(t => {
        let total = 0;
        let cells = `<td><strong>${t.lastName||''} ${t.firstName||''}</strong></td>`;
        examDates.forEach(d => sessions.forEach(s => {
            const da = getSchedAssign(`${d}_${s}`);
            const a = da[t.id] || { type: 'احتياط' };
            const val = a.type === 'قاعة' ? `قاعة(${a.roomNum})` : a.type;
            const color = a.type === 'غائب' ? '#ef4444' : a.type === 'قاعة' ? '#10b981' : '';
            if (a.type !== 'غائب') total++;
            cells += `<td style="font-size:10px;text-align:center;color:${color};padding:3px;">${val}</td>`;
        }));
        cells += `<td style="text-align:center;font-weight:bold;background:var(--primary-color)15;">${total}</td>`;
        return `<tr>${cells}</tr>`;
    }).join('') || '<tr><td colspan="20" style="text-align:center;padding:20px;color:var(--text-muted);">لا توجد بيانات أساتذة</td></tr>';

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1><i class="fa-solid fa-calendar-check"></i> جدول الحراسة</h1>
            </div>

            <!-- Settings -->
            <div class="glass-card" style="margin-bottom:15px;">
                <h3 style="margin-bottom:15px;display:flex;align-items:center;gap:8px;"><i class="fa-solid fa-gear"></i> إعدادات جدول الحراسة</h3>
                <div class="form-grid">
                    <div class="form-group">
                        <label>تاريخ بداية الامتحان</label>
                        <input type="date" class="form-control" id="sched-start" value="${settings.startDate}">
                    </div>
                    <div class="form-group">
                        <label>تاريخ نهاية الامتحان</label>
                        <input type="date" class="form-control" id="sched-end" value="${settings.endDate}">
                    </div>
                    <div class="form-group">
                        <label>عدد قاعات الامتحان</label>
                        <input type="number" class="form-control" id="sched-rooms" value="${settings.numRooms}" min="1" max="20">
                    </div>
                    <div class="form-group">
                        <label>حراس لكل قاعة</label>
                        <input type="number" class="form-control" id="sched-gpr" value="${settings.guardsPerRoom}" min="1" max="5">
                    </div>
                    <div class="form-group">
                        <label>توقيت الجلسة (من:)</label>
                        <input type="text" class="form-control" id="sched-time" value="${settings.startTime}" placeholder="8:30">
                    </div>
                    <div class="form-group" style="align-self:flex-end;">
                        <button class="btn btn-primary" onclick="saveSchedSettings()"><i class="fa-solid fa-floppy-disk"></i> حفظ الإعدادات</button>
                    </div>
                </div>
            </div>

            <!-- Day/Session Selector -->
            <div class="glass-card" style="margin-bottom:15px;">
                <h3 style="margin-bottom:15px;display:flex;align-items:center;gap:8px;"><i class="fa-solid fa-calendar-day"></i> تعيين الحراسة اليومية</h3>
                <div style="display:flex;gap:15px;align-items:flex-end;flex-wrap:wrap;margin-bottom:20px;">
                    <div class="form-group" style="margin:0;min-width:160px;">
                        <label>اليوم</label>
                        <input type="date" class="form-control" id="sched-day" value="${currentDay}"
                            onchange="window._schedDay=this.value; renderGuardingSchedule();">
                    </div>
                    <div class="form-group" style="margin:0;min-width:130px;">
                        <label>الفترة</label>
                        <select class="form-control" id="sched-session"
                            onchange="window._schedSession=this.value; renderGuardingSchedule();">
                            <option value="صباحا" ${currentSession==='صباحا'?'selected':''}>☀️ صباحاً</option>
                            <option value="مساء" ${currentSession==='مساء'?'selected':''}>🌙 مساءً</option>
                        </select>
                    </div>
                    ${examDates.length > 0 ? `
                    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                        <span style="color:var(--text-muted);font-size:12px;">انتقال سريع:</span>
                        ${examDates.map(d => `
                            <button class="btn" style="${currentDay===d?'background:var(--primary-color);color:#fff;':''} padding:4px 10px;font-size:12px;"
                                onclick="window._schedDay='${d}'; document.getElementById('sched-day').value='${d}'; renderGuardingSchedule();">${d.slice(5)}</button>
                        `).join('')}
                    </div>
                    ` : ''}
                </div>

                ${currentDay ? `
                <div style="background:var(--primary-color)15;border:1px solid var(--primary-color)40;border-radius:10px;padding:10px 15px;margin-bottom:15px;display:flex;gap:20px;font-size:13px;">
                    <span>📅 <strong>${currentDay}</strong></span>
                    <span>⏰ الفترة: <strong>${currentSession}</strong></span>
                    <span>🚪 القاعات: <strong>${numRooms}</strong></span>
                    <span>👨‍🏫 الحراس المتاحون: <strong>${teachers.length}</strong></span>
                </div>

                <div style="overflow-x:auto;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>اللقب والاسم</th>
                                <th>الرتبة/الإطار</th>
                                <th>التخصص</th>
                                <th>مؤسسة العمل</th>
                                <th>التعيين</th>
                                <th>الحالة</th>
                            </tr>
                        </thead>
                        <tbody>${assignRows}</tbody>
                    </table>
                </div>
                ` : '<div style="text-align:center;padding:30px;color:var(--text-muted);">اختر يوماً من الأعلى لبدء التعيين</div>'}
            </div>

            <!-- General Schedule Matrix -->
            ${examDates.length > 0 ? `
            <div class="glass-card" style="margin-bottom:15px;overflow-x:auto;">
                <h3 style="margin-bottom:15px;display:flex;align-items:center;gap:8px;"><i class="fa-solid fa-table"></i> جدول الحراسة العام</h3>
                <table class="data-table" style="font-size:11px;">
                    <thead><tr>${genHeaders}</tr></thead>
                    <tbody>${genRows}</tbody>
                </table>
            </div>
            ` : ''}

            <!-- Print Buttons -->
            <div class="glass-card" style="margin-top:15px;">
                <h3 style="margin-bottom:15px;display:flex;align-items:center;gap:8px;"><i class="fa-solid fa-print"></i> طباعة وثائق الحراسة</h3>
                ${!currentDay ? '<p style="color:var(--text-muted);">اختر يوماً وفترة أولاً لتفعيل الطباعة اليومية</p>' : ''}
                <div class="form-grid">
                    <div class="glass-card" style="text-align:center;padding:15px;display:flex;flex-direction:column;gap:10px;align-items:center;">
                        <i class="fa-solid fa-clipboard-check" style="font-size:2rem;color:var(--primary-color);"></i>
                        <strong>جدول حضور الحراس</strong>
                        <button class="btn btn-primary" ${!currentDay?'disabled':''} onclick="printGuardDoc('attendance')"><i class="fa-solid fa-print"></i> طباعة</button>
                    </div>
                    <div class="glass-card" style="text-align:center;padding:15px;display:flex;flex-direction:column;gap:10px;align-items:center;">
                        <i class="fa-solid fa-user-xmark" style="font-size:2rem;color:#ef4444;"></i>
                        <strong>جدول غياب الحراس</strong>
                        <button class="btn btn-primary" ${!currentDay?'disabled':''} onclick="printGuardDoc('absence')"><i class="fa-solid fa-print"></i> طباعة</button>
                    </div>
                    <div class="glass-card" style="text-align:center;padding:15px;display:flex;flex-direction:column;gap:10px;align-items:center;">
                        <i class="fa-solid fa-calendar-week" style="font-size:2rem;color:var(--primary-color);"></i>
                        <strong>جدول الحراسة (الجلسة)</strong>
                        <button class="btn btn-primary" ${!currentDay?'disabled':''} onclick="printGuardDoc('session')"><i class="fa-solid fa-print"></i> طباعة</button>
                    </div>
                    <div class="glass-card" style="text-align:center;padding:15px;display:flex;flex-direction:column;gap:10px;align-items:center;">
                        <i class="fa-solid fa-handshake" style="font-size:2rem;color:var(--primary-color);"></i>
                        <strong>جدول استلام الأوراق</strong>
                        <button class="btn btn-primary" ${!currentDay?'disabled':''} onclick="printGuardDoc('receipt')"><i class="fa-solid fa-print"></i> طباعة</button>
                    </div>
                    <div class="glass-card" style="text-align:center;padding:15px;display:flex;flex-direction:column;gap:10px;align-items:center;">
                        <i class="fa-solid fa-table" style="font-size:2rem;color:#f59e0b;"></i>
                        <strong>جدول الحراسة العام</strong>
                        <button class="btn btn-primary" ${examDates.length===0?'disabled':''} onclick="printGuardDoc('general')"><i class="fa-solid fa-print"></i> طباعة</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// =============================================
// PRINT GUARD DOCUMENTS
// =============================================
window.printGuardDoc = function(type) {
    const day = window._schedDay || '';
    const session = window._schedSession || 'صباحا';
    const settings = getSchedSettings();
    const center = DB.getCenterInfo();
    const teachers = DB.get('teachers');
    const numRooms = settings.numRooms || 3;
    const key = `${day}_${session}`;
    const dayAssign = getSchedAssign(key);
    const { rooms, reserves, absents } = getRoomTeachers(teachers, dayAssign, numRooms);
    const examDates = getExamDates(settings.startDate, settings.endDate);
    const printArea = document.getElementById('print-area');

    const logo = `<img src="./assets/logo.png" onerror="this.style.display='none'" style="width:70px;height:70px;object-fit:contain;">`;
    const headerHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <div style="width:80px;">${logo}</div>
            <div style="text-align:center;flex:1;">
                <div style="font-size:13px;font-weight:bold;">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                <div style="font-size:12px;">وزارة التربية الوطنية</div>
                <div style="font-size:11px;margin-top:4px;">الديوان الوطني للامتحانات و المسابقات</div>
            </div>
            <div style="width:80px;"></div>
        </div>`;

    const infoBar = `
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>مركز الإجراء: <strong>${center.name || '...............'}</strong></span>
            <span>رمز المركز: <strong style="border:1px solid #000;padding:2px 10px;">${center.code || '......'}</strong></span>
            <span>الولاية: <strong>${center.wilaya || '.......'}</strong></span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>شهادة: <strong>${center.examType || 'شهادة البكالوريا'}</strong></span>
            <span>${center.session || ''}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:10px;">
            <span>يوم: <strong>${day}</strong></span>
            <span>الفترة: <strong style="border:1px solid #000;padding:2px 10px;">${session}</strong></span>
        </div>`;

    let html = `<div dir="rtl" style="font-family: 'Arial', sans-serif; padding:18px; font-size:12px; position:relative; min-height:95vh;">`;
    html += headerHtml;

    if (type === 'attendance') {
        // جدول حضور الحراس
        html += `<div style="text-align:center;margin:12px 0;"><h2 style="display:inline-block;border:3px solid #000;padding:6px 30px;font-size:16px;">جدول حضور الحراس</h2></div>`;
        html += infoBar;
        html += `<table style="width:100%;border-collapse:collapse;text-align:center;">
            <thead><tr style="background:#e5e7eb;">
                <th style="border:1px solid #000;padding:6px;">القاعة</th>
                <th style="border:1px solid #000;padding:6px;">اللقب و الاسم</th>
                <th style="border:1px solid #000;padding:6px;">الإطار</th>
                <th style="border:1px solid #000;padding:6px;">التخصص</th>
                <th style="border:1px solid #000;padding:6px;">مؤسسة العمل</th>
                <th style="border:1px solid #000;padding:6px;">الإمضاء</th>
            </tr></thead><tbody>`;
        for (let r = 1; r <= numRooms; r++) {
            const rTeachers = rooms[r] || [];
            if (rTeachers.length === 0) {
                html += `<tr><td style="border:1px solid #000;padding:5px;">${r}</td><td colspan="5" style="border:1px solid #000;height:28px;"></td></tr>`;
            } else {
                rTeachers.forEach((t, idx) => {
                    html += `<tr>
                        ${idx===0 ? `<td style="border:1px solid #000;text-align:center;font-weight:bold;" rowspan="${rTeachers.length}">${r}</td>` : ''}
                        <td style="border:1px solid #000;padding:5px;">${t.lastName||''} ${t.firstName||''}</td>
                        <td style="border:1px solid #000;padding:5px;">${t.rank||''}</td>
                        <td style="border:1px solid #000;padding:5px;">${t.speciality||''}</td>
                        <td style="border:1px solid #000;padding:5px;">${t.institution||''}</td>
                        <td style="border:1px solid #000;padding:5px;"></td>
                    </tr>`;
                });
            }
        }
        if (reserves.length > 0) {
            html += `<tr><td colspan="6" style="border:1px solid #000;padding:4px;background:#f3f4f6;font-weight:bold;text-align:right;padding-right:10px;">الاحتياط:</td></tr>`;
            reserves.forEach(t => {
                html += `<tr><td style="border:1px solid #000;padding:5px;text-align:center;">احتياط</td>
                    <td style="border:1px solid #000;padding:5px;">${t.lastName||''} ${t.firstName||''}</td>
                    <td style="border:1px solid #000;padding:5px;">${t.rank||''}</td>
                    <td style="border:1px solid #000;padding:5px;">${t.speciality||''}</td>
                    <td style="border:1px solid #000;padding:5px;">${t.institution||''}</td>
                    <td style="border:1px solid #000;"></td></tr>`;
            });
        }
        html += `</tbody></table>`;
        html += `<div style="margin-top:20px;display:flex;justify-content:space-between;font-size:12px;">
            <div>حرر بـ .............. في: ${day}<br><br><strong>لقب و اسم رئيس(ة) المركز</strong><br><br><strong>الختم و الإمضاء</strong><br><br>${center.headName||''}</div>
        </div>`;

    } else if (type === 'absence') {
        // جدول غياب الحراس
        html += `<div style="text-align:center;margin:12px 0;"><h2 style="display:inline-block;border:3px solid #000;padding:6px 30px;font-size:16px;">جدول غياب الحراس</h2></div>`;
        html += infoBar;
        html += `<table style="width:100%;border-collapse:collapse;text-align:center;">
            <thead><tr style="background:#e5e7eb;">
                <th style="border:1px solid #000;padding:6px;">الرقم</th>
                <th style="border:1px solid #000;padding:6px;">اللقب والاسم</th>
                <th style="border:1px solid #000;padding:6px;">الإطار</th>
                <th style="border:1px solid #000;padding:6px;">التخصص</th>
                <th style="border:1px solid #000;padding:6px;">مؤسسة العمل</th>
                <th style="border:1px solid #000;padding:6px;">الإمضاء</th>
            </tr></thead><tbody>`;
        if (absents.length === 0) {
            html += `<tr><td colspan="6" style="border:1px solid #000;height:35px;text-align:center;color:#888;">لا يوجد غياب</td></tr>`;
        }
        absents.forEach((t, idx) => {
            html += `<tr>
                <td style="border:1px solid #000;padding:5px;">${String(idx+1).padStart(2,'0')}</td>
                <td style="border:1px solid #000;padding:5px;">${t.lastName||''} ${t.firstName||''}</td>
                <td style="border:1px solid #000;padding:5px;">${t.rank||''}</td>
                <td style="border:1px solid #000;padding:5px;">${t.speciality||''}</td>
                <td style="border:1px solid #000;padding:5px;">${t.institution||''}</td>
                <td style="border:1px solid #000;padding:5px;"></td>
            </tr>`;
        });
        // empty rows
        for (let i = absents.length; i < Math.max(5, absents.length + 2); i++) {
            html += `<tr><td style="border:1px solid #000;height:28px;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>`;
        }
        html += `</tbody></table>`;
        html += `<div style="margin-top:20px;font-size:12px;display:flex;justify-content:space-between;">
            <div>حرر بـ .............. في: ${day}<br><br><strong>لقب و اسم رئيس(ة) المركز</strong><br><br><strong>الختم و الإمضاء</strong></div>
        </div>`;

    } else if (type === 'session') {
        // جدول الحراسة (per session - 3 guards per room in columns)
        html += `<div style="text-align:center;margin:12px 0;"><h2 style="display:inline-block;border:3px solid #000;padding:6px 30px;font-size:16px;">جدول الحراسة</h2></div>`;
        html += infoBar;
        html += `<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;background:#f3f4f6;padding:6px 12px;border-radius:6px;">
            <span>يوم: <strong>${day}</strong></span>
            <span>الفترة: <strong>${session}</strong></span>
            <span>من: <strong>${settings.startTime||'8:30'}</strong></span>
        </div>`;

        const maxGuards = settings.guardsPerRoom || 3;
        let colHeaders = '<th style="border:1px solid #000;padding:6px;">القاعة</th>';
        const guardTitles = ['الحارس الرئيسي', 'الحارس الثاني', 'الحارس الثالث'];
        for (let g = 0; g < maxGuards; g++) {
            const title = guardTitles[g] || `الحارس ${g+1}`;
            colHeaders += `<th colspan="2" style="border:1px solid #000;padding:5px;">${title}</th>`;
        }
        html += `<table style="width:100%;border-collapse:collapse;text-align:center;">
            <thead>
                <tr style="background:#e5e7eb;">${colHeaders}</tr>
                <tr style="background:#f9fafb;">
                    <th style="border:1px solid #000;padding:4px;"></th>`;
        for (let g = 0; g < maxGuards; g++) {
            html += `<th style="border:1px solid #000;padding:4px;font-size:11px;">اللقب و الاسم</th>
                     <th style="border:1px solid #000;padding:4px;font-size:11px;">المادة</th>`;
        }
        html += `</tr></thead><tbody>`;
        for (let r = 1; r <= numRooms; r++) {
            html += `<tr><td style="border:1px solid #000;text-align:center;font-weight:bold;padding:6px;">${r}</td>`;
            const rTeachers = rooms[r] || [];
            for (let g = 0; g < maxGuards; g++) {
                const t = rTeachers[g];
                html += `<td style="border:1px solid #000;padding:5px;">${t ? `${t.lastName||''} ${t.firstName||''}` : ''}</td>
                         <td style="border:1px solid #000;padding:5px;">${t ? (t.speciality||'') : ''}</td>`;
            }
            html += `</tr>`;
        }
        html += `</tbody></table>`;
        html += `<div style="margin-top:20px;font-size:12px;"><strong>لقب و اسم رئيس (ة) المركز</strong><br><br>${center.headName||''}</div>`;

    } else if (type === 'receipt') {
        // جدول استلام أوراق الامتحان بين الأمانة والحراس
        html += `<div style="text-align:center;margin:12px 0;"><h2 style="display:inline-block;border:2px solid #000;padding:6px 20px;font-size:15px;">جدول استلام أوراق الامتحان بين الأمانة و الحراس</h2></div>`;
        html += infoBar;
        html += `<table style="width:100%;border-collapse:collapse;text-align:center;">
            <thead><tr style="background:#e5e7eb;">
                <th style="border:1px solid #000;padding:6px;">مسؤول القاعة</th>
                <th style="border:1px solid #000;padding:6px;">القاعة</th>
                <th style="border:1px solid #000;padding:6px;">عدد أوراق الإجابة</th>
                <th style="border:1px solid #000;padding:6px;">المادة</th>
                <th style="border:1px solid #000;padding:6px;">الإمضاء</th>
            </tr></thead><tbody>`;
        for (let r = 1; r <= numRooms; r++) {
            const mainGuard = (rooms[r] || [])[0];
            html += `<tr>
                <td style="border:1px solid #000;padding:6px;height:32px;">${mainGuard ? `${mainGuard.lastName||''} ${mainGuard.firstName||''}` : ''}</td>
                <td style="border:1px solid #000;padding:6px;font-weight:bold;">${r}</td>
                <td style="border:1px solid #000;"></td>
                <td style="border:1px solid #000;"></td>
                <td style="border:1px solid #000;"></td>
            </tr>`;
        }
        html += `</tbody></table>`;
        html += `<div style="margin-top:20px;font-size:12px;display:flex;justify-content:space-between;">
            <div>حرر بـ <strong>${center.wilaya||'............'}</strong> في <strong>${day}</strong><br><br>
            <strong>لقب و اسم رئيس(ة) المركز</strong><br><br>${center.headName||''}</div>
        </div>`;

    } else if (type === 'general') {
        // جدول الحراسة العام
        html += `<style>@media print { @page { size: A4 landscape; } }</style>`;
        html += `<div style="text-align:center;margin:10px 0;"><h2 style="display:inline-block;border:3px solid #000;padding:5px 25px;font-size:15px;">جدول الحراسة العام</h2></div>`;
        html += `<div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:8px;">
            <span>مركز الإجراء: <strong>${center.name||''}</strong></span>
            <span>رمز المركز: <strong style="border:1px solid #000;padding:1px 8px;">${center.code||''}</strong></span>
            <span>الولاية: <strong>${center.wilaya||''}</strong></span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:8px;">
            <span>شهادة: <strong>${center.examType||'شهادة البكالوريا'}</strong></span>
            <span>${center.session||''}</span>
        </div>`;

        const sessions2 = ['صباحا','مساء'];
        let thRow = `<th style="border:1px solid #000;padding:4px;min-width:90px;">الأستاذ</th>`;
        examDates.forEach(d => {
            thRow += `<th colspan="2" style="border:1px solid #000;padding:3px;font-size:10px;text-align:center;">${d.slice(5)}</th>`;
        });
        thRow += `<th style="border:1px solid #000;padding:4px;">مجموع الأيام</th>`;

        let th2Row = `<th style="border:1px solid #000;"></th>`;
        examDates.forEach(() => {
            sessions2.forEach(s => {
                th2Row += `<th style="border:1px solid #000;padding:2px;font-size:10px;writing-mode:vertical-rl;">${s==='صباحا'?'ص':'م'}</th>`;
            });
        });
        th2Row += `<th style="border:1px solid #000;"></th>`;

        html += `<table style="width:100%;border-collapse:collapse;text-align:center;font-size:10px;">
            <thead>
                <tr style="background:#e5e7eb;">${thRow}</tr>
                <tr style="background:#f9fafb;">${th2Row}</tr>
            </thead><tbody>`;

        teachers.forEach((t, idx) => {
            let total = 0;
            let tRow = `<td style="border:1px solid #000;padding:3px;text-align:right;padding-right:6px;">${idx+1}. ${t.lastName||''} ${t.firstName||''}</td>`;
            examDates.forEach(d => {
                sessions2.forEach(s => {
                    const da = getSchedAssign(`${d}_${s}`);
                    const a = da[t.id] || { type: 'احتياط' };
                    const val = a.type === 'قاعة' ? `قاعة(${a.roomNum})` : a.type;
                    const color = a.type === 'غائب' ? '#ef4444' : a.type === 'قاعة' ? '#10b981' : '#6b7280';
                    if (a.type !== 'غائب') total++;
                    tRow += `<td style="border:1px solid #000;padding:2px;color:${color};font-size:10px;">${val}</td>`;
                });
            });
            tRow += `<td style="border:1px solid #000;padding:3px;font-weight:bold;background:#f0fdf4;">${total}</td>`;
            html += `<tr>${tRow}</tr>`;
        });
        html += `</tbody></table>`;
    }

    html += `</div>`;
    printArea.innerHTML = html;
    window.print();
};

function renderStats() {
    renderPlaceholder('إحصائيات شاملة (رسوم بيانية)');
}

function renderPrintCandidates() {
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1>طباعة قوائم المترشحين</h1>
            </div>
            <div class="form-grid">
                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-list-ol" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>قائمة المترشحين</h3>
                    <span class="badge badge-success">إجراء 01</span>
                    <p style="font-size: 0.9rem; color: var(--text-muted);">تعلق على باب كل قاعة - 20 مترشح في صفحة</p>
                    <div class="form-group" style="width: 100%;">
                        <label>رقم القاعة</label>
                        <input type="number" class="form-control" id="room-num" value="1" min="1">
                    </div>
                    <button class="btn btn-primary" onclick="printTemplate('candidatesList')">
                        <i class="fa-solid fa-print"></i> معاينة وطباعة
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderPrintReports() {
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1>محاضر السير واستلام الوثائق</h1>
            </div>
            <div class="form-grid">
                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-file-pen" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>محضر سير الاختبارات الكتابية</h3>
                    <span class="badge badge-success">إجراء 02</span>
                    <button class="btn btn-primary" onclick="printTemplate('examProceedingsMinutes')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-box-open" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>جدول استلام المواضيع</h3>
                    <span class="badge badge-success">إجراء 03</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">بكالوريا / متوسط</span>
                    <button class="btn btn-primary" onclick="printTemplate('subjectsReceiptBac')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-box-open" style="font-size:3rem; color: #9333ea;"></i>
                    <h3>جدول استلام المواضيع</h3>
                    <span class="badge" style="background:#f3e8ff;color:#9333ea;">إجراء 04</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">خاص بالتعليم الابتدائي</span>
                    <button class="btn btn-primary" onclick="printTemplate('subjectsReceiptPrimary')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-table" style="font-size:3rem; color: var(--accent-color);"></i>
                    <h3>جدول متابعة حضور المترشحين</h3>
                    <span class="badge" style="background:#fef9c3; color:#854d0e;">إجراء 08</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">طباعة أفقية (Landscape)</span>
                    <button class="btn btn-primary" onclick="printTemplate('candidatesFollowup')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-stamp" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>محضر فك الأختام</h3>
                    <span class="badge badge-success">إجراء 05</span>
                    <button class="btn btn-primary" onclick="printTemplate('sealBreak')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-file-contract" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>تصريح شرفي (نسختان)</h3>
                    <span class="badge badge-success">إجراء 06</span>
                    <button class="btn btn-primary" onclick="printTemplate('honorDeclaration')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-file-export" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>جدول إرسال وثائق الاختبارات</h3>
                    <span class="badge badge-warning">إجراء 12</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">بكالوريا / متوسط</span>
                    <button class="btn btn-primary" onclick="printTemplate('dispatchSchedule')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-file-export" style="font-size:3rem; color: #ea580c;"></i>
                    <h3>جدول إرسال وثائق مع مركز التجميع</h3>
                    <span class="badge" style="background:#ffedd5; color:#ea580c;">إجراء 13</span>
                    <button class="btn btn-primary" onclick="printTemplate('dispatchWithCenter')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-file-export" style="font-size:3rem; color: #9333ea;"></i>
                    <h3>جدول إرسال وثائق الاختبارات</h3>
                    <span class="badge" style="background:#f3e8ff;color:#9333ea;">إجراء 14</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">خاص بالتعليم الابتدائي</span>
                    <button class="btn btn-primary" onclick="printTemplate('dispatchPrimary')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>
                
                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-users" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>جدول حضور أعضاء الأمانة والاتصال</h3>
                    <span class="badge badge-warning">إجراء 10</span>
                    <button class="btn btn-primary" onclick="printTemplate('secretariatAttendance')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-handshake" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>جدول استلام أوراق الامتحان</h3>
                    <span class="badge badge-warning">إجراء 11</span>
                    <button class="btn btn-primary" onclick="printTemplate('papersReceipt')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>

                <div class="glass-card" style="text-align:center; display:flex; flex-direction:column; gap:15px; align-items:center;">
                    <i class="fa-solid fa-user-shield" style="font-size:3rem; color: var(--primary-color);"></i>
                    <h3>جدول حضور الحراس</h3>
                    <span class="badge badge-warning">إجراء 09</span>
                    <button class="btn btn-primary" onclick="printTemplate('guardsAttendance')"><i class="fa-solid fa-print"></i> طباعة النموذج</button>
                </div>
            </div>
        </div>
    `;
}

function renderPrintForms() {
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1>نماذج المطبوعات الرسمية الأخرى</h1>
            </div>
            <ul style="list-style: none; padding: 0; display:flex; flex-direction:column; gap:10px;">
                <li class="glass-card" style="padding:15px; display:flex; justify-content:space-between; align-items:center;">
                    <span>تصريح شرفي بعدم وجود قريب</span>
                    <button class="btn btn-primary" onclick="printTemplate('honorDec')">طباعة</button>
                </li>
                <li class="glass-card" style="padding:15px; display:flex; justify-content:space-between; align-items:center;">
                    <span>تقرير عن حالة غش</span>
                    <button class="btn btn-primary" onclick="printTemplate('cheatReport')">طباعة</button>
                </li>
            </ul>
        </div>
    `;
}

function renderPlaceholder(title) {
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1>${title}</h1>
            </div>
            <div class="glass-card" style="text-align:center; padding: 50px;">
                <i class="fa-solid fa-person-digging" style="font-size: 4rem; color: #cbd5e1; margin-bottom: 20px;"></i>
                <h2 style="color: var(--text-muted);">هذه الواجهة قيد الإنجاز</h2>
            </div>
        </div>
    `;
}

// ---- Print Logic ---- //

window.printTemplate = function(templateType) {
    const printArea = document.getElementById('print-area');
    
    // We can define HTML templates here to match actual ONEC printed forms
    let html = '';
    const logoSrc = './assets/logo.png';
    const ministryHeader = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 15px;">
            <div style="width: 80px; text-align: center;">
                <img src="${logoSrc}" style="width: 70px; height: 70px; object-fit: contain;" onerror="this.style.display='none'">
            </div>
            <div style="text-align: center; flex: 1;">
                <h3 style="margin:0; font-size:15px; font-weight: bold;">الجمهورية الجزائرية الديمقراطية الشعبية</h3>
                <h3 style="margin:5px 0; font-size:14px; font-weight: bold;">وزارة التربية الوطنية</h3>
                <p style="margin:0; font-size:12px;">الديوان الوطني للامتحانات والمسابقات</p>
            </div>
            <div style="width: 80px;"></div>
        </div>
    `;

    const generateEmptyRows = (count, tdContent) => {
        let rows = '';
        for(let i = 0; i < count; i++) {
            rows += `<tr>${tdContent}</tr>`;
        }
        return rows;
    };

    if (templateType === 'dispatchSchedule') {
        const tdContent = `
            <td style="border: 1px solid #000; height: 30px;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
        `;
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 14px;">
                ${ministryHeader}
                <div style="text-align: center; margin: 20px 0;">
                    <h3 style="display: inline-block; border: 2px solid #000; padding: 10px 20px; margin: 0;">جدول إرسال وثائق الاختبارات</h3>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <div>رمز المركز: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>مركز الإجراء: ..............................................................</div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <div>الولاية: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>امتحان شهادة: ........................................... الدورة: ...................</div>
                </div>
                <div style="margin-bottom: 10px;">لقب و اسم رئيس(ة) المركز: .............................................................. الإطار: ...................................</div>
                <div style="margin-bottom: 15px;">يوم: ........................................ <span style="border: 1px solid #000; padding: 2px 15px; margin-right: 10px;">صباحا</span> <span style="border: 1px solid #000; padding: 2px 15px; margin-right: 5px;">مساء</span></div>
                
                <table style="width: 100%; border-collapse: collapse; text-align: center; margin-bottom: 20px;">
                    <thead>
                        <tr>
                            <th rowspan="2" style="border: 1px solid #000; padding: 5px; width: 8%;">الشعبة (*)</th>
                            <th rowspan="2" style="border: 1px solid #000; padding: 5px; width: 15%;">المادة</th>
                            <th rowspan="2" style="border: 1px solid #000; padding: 5px; width: 8%;">رقم لجنة<br>التلميذ</th>
                            <th rowspan="2" style="border: 1px solid #000; padding: 5px; width: 8%;">عدد<br>الحافظات</th>
                            <th colspan="3" style="border: 1px solid #000; padding: 5px;">عدد المترشحين</th>
                            <th rowspan="2" style="border: 1px solid #000; padding: 5px; width: 8%;">عدد<br>الوثائق</th>
                            <th rowspan="2" style="border: 1px solid #000; padding: 5px; width: 15%;">الملاحظات</th>
                        </tr>
                        <tr>
                            <th style="border: 1px solid #000; padding: 5px; width: 8%;">المسجلين</th>
                            <th style="border: 1px solid #000; padding: 5px; width: 8%;">الحاضرين</th>
                            <th style="border: 1px solid #000; padding: 5px; width: 8%;">الغائبين</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${generateEmptyRows(12, tdContent)}
                    </tbody>
                </table>
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; font-size:12px;">
                    <div style="width: 48%; line-height:1.6;">
                        <strong>هام جدا:</strong> يملأ هذا الجدول في نسختين و يرفق بـ :<br>
                        - محضر فك الأختام<br>
                        - محاضر سير الاختبارات الكتابية (داخل أظرفة أوراق الإجابات)<br>
                        - حافظة المواضيع
                    </div>
                    <div style="width: 48%; text-align: left;">
                        بـ: ........................ في: ..............<br><br>
                        <strong>ختم وتوقيع رئيس(ة) المركز الإجراء</strong>
                    </div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-top: 30px; font-size:12px;">
                    <div style="width: 48%; line-height:1.6;">
                        أنا الممضي أسفله السيد(ة): ........................................<br>
                        أشهد أنني استلمت من السيد (ة): ...................................<br>
                        ما هو مسجل أعلاه يوم: .............................................<br>
                        (*) : خاص بامتحان البكالوريا
                    </div>
                    <div style="width: 48%;">
                        المكلف من طرف مديرية التربية: .......................................<br>
                        الوظيفة: .............................................................<br><br>
                        <strong>ختم وتوقيع المكلف من طرف مديرية التربية</strong>
                    </div>
                </div>
                <div style="position: absolute; bottom: 30px; left: 30px; border: 2px solid #000; padding: 5px 20px; font-weight: bold; font-size: 16px;">
                    إجراء 12
                </div>
            </div>`;
    } else if (templateType === 'secretariatAttendance') {
        const tdContent = `
            <td style="border: 1px solid #000; height: 35px;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
        `;
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 14px;">
                ${ministryHeader}
                <div style="text-align: center; margin: 30px 0;">
                    <h3 style="display: inline-block; border: 2px solid #000; padding: 10px 20px; margin: 0;">جدول حضور أعضاء الأمانة والاتصال</h3>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <div>رمز المركز: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>مركز الإجراء: ..............................................................</div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
                    <div>الولاية: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>امتحان شهادة: ........................................... الدورة: ...................</div>
                </div>
                <div style="margin-bottom: 20px;">التاريخ: ..................................................... الفترة: .......................................................</div>
                
                <table style="width: 100%; border-collapse: collapse; text-align: center; margin-bottom: 20px;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid #000; padding: 10px; width: 5%;">الرقم</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 25%;">اللقب و الاسم</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 15%;">الإطار</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 15%;">مكان العمل</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 15%;">الوظيفة في المركز</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 10%;">التوقيع</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 15%;">الملاحظة (*)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${generateEmptyRows(14, tdContent)}
                    </tbody>
                </table>
                <div style="display: flex; justify-content: space-between; margin-top: 40px; font-size:12px;">
                    <div style="width: 48%;">
                        (*) يحدد في الملاحظة الطابق المكلف به كل عضو اتصال
                    </div>
                    <div style="width: 48%; text-align: left;">
                        بـ: ........................ يوم : ........................<br><br>
                        <strong>لقب و اسم رئيس(ة) المركز</strong><br><br>
                        <strong>الختم والتوقيع</strong>
                    </div>
                </div>
                <div style="position: absolute; bottom: 30px; left: 30px; border: 2px solid #000; padding: 5px 20px; font-weight: bold; font-size: 16px;">
                    إجراء 10
                </div>
            </div>`;
    } else if (templateType === 'papersReceipt') {
        const tdContent = `
            <td style="border: 1px solid #000; height: 35px;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
        `;
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 14px;">
                ${ministryHeader}
                <div style="text-align: center; margin: 30px 0;">
                    <h3 style="display: inline-block; border: 2px solid #000; padding: 10px 20px; margin: 0;">جدول استلام أوراق الامتحان بين الأمانة و الحراس</h3>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <div>رمز المركز: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>مركز الإجراء: ..............................................................</div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
                    <div>الولاية: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>امتحان شهادة: ........................................... الدورة: ...................</div>
                </div>
                <div style="margin-bottom: 20px;">يوم: ..................................................... </div>
                
                <table style="width: 100%; border-collapse: collapse; text-align: center; margin-bottom: 20px;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid #000; padding: 10px; width: 20%;">المادة</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 15%;">رقم القاعة</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 15%;">التوقيت</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 15%;">عدد أوراق الإجابات</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 25%;">مسؤول القاعة</th>
                            <th style="border: 1px solid #000; padding: 10px; width: 10%;">الإمضاء</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${generateEmptyRows(14, tdContent)}
                    </tbody>
                </table>
                <div style="display: flex; justify-content: flex-end; margin-top: 40px; font-size:12px;">
                    <div style="width: 48%; text-align: left;">
                        <strong>لقب و اسم رئيس(ة) المركز</strong><br><br>
                        <strong>الختم والتوقيع</strong>
                    </div>
                </div>
                <div style="position: absolute; bottom: 30px; left: 30px; border: 2px solid #000; padding: 5px 20px; font-weight: bold; font-size: 16px;">
                    إجراء 11
                </div>
            </div>`;
    } else if (templateType === 'guardsAttendance') {
        // إجراء 09 - جدول حضور الحراس
        // Generate numbered rows from 01 to 20 as in the original form
        const generateNumberedRows = (count) => {
            let rows = '';
            for(let i = 1; i <= count; i++) {
                const num = String(i).padStart(2, '0');
                rows += `<tr>
                    <td style="border: 1px solid #000; height: 32px; text-align:center; font-size: 12px;">${num}</td>
                    <td style="border: 1px solid #000;"></td>
                    <td style="border: 1px solid #000;"></td>
                    <td style="border: 1px solid #000;"></td>
                    <td style="border: 1px solid #000;"></td>
                    <td style="border: 1px solid #000;"></td>
                    <td style="border: 1px solid #000;"></td>
                    <td style="border: 1px solid #000;"></td>
                </tr>`;
            }
            return rows;
        };
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 13px; position: relative; min-height: 95vh;">
                ${ministryHeader}
                <div style="text-align: center; margin: 20px 0;">
                    <h3 style="display: inline-block; border: 2px solid #000; padding: 8px 20px; margin: 0;">جدول حضور الحراس</h3>
                </div>

                <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                    <div>رمز المركز: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>مركز الإجراء: ..............................................................</div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                    <div>الولاية: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>امتحان شهادة: ........................................... الدورة: ...................</div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                    <div>التاريخ: .......................................................</div>
                    <div>الفترة: .......................................................</div>
                </div>

                <table style="width: 100%; border-collapse: collapse; text-align: center; margin-bottom: 20px;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid #000; padding: 8px; width: 5%;">الرقم</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 22%;">اللقب والاسم</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 12%;">الإطار</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 12%;">التخصص</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 20%;">مؤسسة العمل</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 10%;">الإمضاء</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 9%;">رقم القاعة</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 10%;">ملاحظات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${generateNumberedRows(20)}
                    </tbody>
                </table>

                <div style="display: flex; justify-content: space-between; margin-top: 30px; font-size: 12px;">
                    <div style="width: 50%;">
                        <strong>لقب و اسم رئيس(ة) المركز</strong><br><br>
                        <strong>الختم والإمضاء</strong>
                    </div>
                </div>

                <div style="position: absolute; bottom: 20px; left: 20px; border: 2px solid #000; padding: 5px 20px; font-weight: bold; font-size: 16px;">
                    إجراء 09
                </div>
            </div>`;
    } else if (templateType === 'candidatesList') {
        // إجراء 01 - قائمة المترشحين
        const roomNum = document.getElementById('room-num') ? document.getElementById('room-num').value : '1';
        let candidateRows = '';
        for(let i = 1; i <= 20; i++) {
            const num = String(i).padStart(2, '0');
            candidateRows += `<tr>
                <td style="border: 1px solid #000; height: 30px; text-align: center; font-size: 12px;">${num}</td>
                <td style="border: 1px solid #000;"></td>
                <td style="border: 1px solid #000;"></td>
                <td style="border: 1px solid #000;"></td>
            </tr>`;
        }
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 13px; position: relative; min-height: 95vh;">
                ${ministryHeader}
                <div style="text-align: center; margin: 15px 0;">
                    <h3 style="display: inline-block; border: 2px solid #000; padding: 8px 20px; margin: 0;">قائمة المترشحين</h3>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <div>رمز المركز: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>مركز الإجراء: ..............................................................</div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <div>امتحان شهادة: ............................................. الشعبة (*): .......................... </div>
                    <div>الدورة: ................</div>
                </div>
                <div style="margin-bottom: 15px;">رقم القاعة: <strong>${roomNum}</strong></div>

                <table style="width: 100%; border-collapse: collapse; text-align: center; margin-bottom: 15px;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid #000; padding: 8px; width: 8%;">الترتيب</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 22%;">رقم التسجيل</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 45%;">اللقب والاسم</th>
                            <th style="border: 1px solid #000; padding: 8px; width: 25%;">ملاحظات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${candidateRows}
                    </tbody>
                </table>

                <div style="font-size: 11px; margin-bottom: 20px;">(*) خاص بامتحان البكالوريا</div>

                <div style="display: flex; justify-content: space-between; margin-top: 20px; font-size: 12px;">
                    <div style="width: 50%;">
                        <strong>لقب واسم رئيس(ة) المركز</strong><br><br>
                        <strong>الختم والإمضاء</strong>
                    </div>
                </div>

                <div style="position: absolute; bottom: 20px; left: 20px; border: 2px solid #000; padding: 5px 20px; font-weight: bold; font-size: 16px;">
                    إجراء 01
                </div>
            </div>`;

    } else if (templateType === 'sealBreak') {
        // إجراء 05 - محضر فك الأختام
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 13px; position: relative; min-height: 95vh; line-height: 1.8;">
                ${ministryHeader}
                <div style="text-align: center; margin: 15px 0;">
                    <h3 style="display: inline-block; border: 2px solid #000; padding: 8px 20px; margin: 0;">محضرك فك الأختام لمواضيع امتحان شهادة .......................................</h3>
                </div>

                <p>نحن الموقعين أسفله:</p>
                <p>رئيس (1) مركز الإجراء رقم المركز: ......... بـلاية ........... مرتشح (2) (1) مركز (زوج - زوجة - بن - بنت - أخ - أخت): ......... و رقم التسجيل: .......</p>
                <p>-  مرتشح (2) (1) مركز (زوج - زوجة - بن - بنت - أخ - أخت): ......... و رقم التسجيل: .......</p>
                <p>-  مرتشح (3) (1) مركز (زوج - زوجة - بن - بنت - أخ - أخت): ......... و رقم التسجيل: .......</p>
                <p>بمركز الإجراء: ........................................................</p>
                <p>القرية: ................... ولاية: ..................... من السبيات والمحارس بالمركز:</p>
                <p>أستاذ (ة) 1 م(ة) بمؤسسة ........... صفحة بتاريخ ......... ولاية ........</p>
                <p>بـ أو ر نم ....................................................................................:</p>
                <p>أستاذ (ة) 2 م(ة) بمؤسسة ........... صفحة بتاريخ ......... ولاية ........</p>
                <p>بـ أو ر نم ....................................................................................:</p>
                <p>أستاذ (ة) 3 م(ة) بمؤسسة ........... صفحة بتاريخ ......... ولاية ........</p>
                <p>بـ أو ر نم ....................................................................................:</p>
                <p>أستاذ (ة) 4 م(ة) بمؤسسة ........... صفحة بتاريخ ......... ولاية ........</p>
                <p>بـ أو ر نم ....................................................................................:</p>

                <p>قدمنا وثبتنا فتح الأختام للمرة الأولى على الساعة: ........ من يوم ........ و
                الخرجنا منها موضوعات الامتحان عددها: ........</p>

                <table style="width: 50%; border-collapse: collapse; margin: 15px 0;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid #000; padding: 6px;">كانت سليمة</th>
                            <th style="border: 1px solid #000; padding: 6px;">الشيع(ة)</th>
                            <th style="border: 1px solid #000; padding: 6px;">رئيس المركز</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border: 1px solid #000; height: 35px;"></td>
                            <td style="border: 1px solid #000;">1.</td>
                            <td rowspan="2" style="border: 1px solid #000;"></td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; height: 35px;"></td>
                            <td style="border: 1px solid #000;">2.</td>
                        </tr>
                    </tbody>
                </table>

                <div style="font-size: 11px; background: #f5f5f5; border: 1px solid #ccc; padding: 10px; margin-top: 15px;">
                    <p style="margin-bottom: 5px;"><strong>هام جدا:</strong> (1) يدون هذا المحضر بعد إعطاء التعليمات وعدم إرساله في الوقت المحدد.</p>
                    <p style="margin-bottom: 5px;">- يرفق هذا المحضر بالوثائق التالية (داخل ظرفة أوراق الإجابات):</p>
                    <p>- الأوراق المثبتة لمستوى المترشحين في القاعة والأوراق المتعلقة بالكتابة.</p>
                    <p>- يرسل هذا المحضر مع الأوراق إلى رئيس لجنة التصحيح بمجرد الانتهاء من الاختبار.</p>
                    <p>(*) خاص بامتحان البكالوريا</p>
                </div>

                <div style="position: absolute; bottom: 20px; left: 20px; border: 2px solid #000; padding: 5px 20px; font-weight: bold; font-size: 16px;">
                    إجراء 05
                </div>
            </div>`;

    } else if (templateType === 'honorDeclaration') {
        // إجراء 06 - تصريح شرفي (نسختان في صفحة)
        const oneCopy = `
            <div dir="rtl" style="font-family: Arial, sans-serif; font-size: 13px; padding: 15px; border: 1px solid #ccc; line-height: 1.9;">
                <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 5px;">
                    <span>الديوان الوطني للامتحانات والمسابقات فرع: ............. ولاية: ...........</span>
                    <span>رمز المركز: <span style="display:inline-block; width: 80px; border: 1px solid #000; height: 18px; vertical-align: middle;"></span></span>
                </div>
                <div style="font-size: 12px; margin-bottom: 5px;">مركز الإجراء: ................... امتحان: ................... الدورة: .................</div>
                <div style="text-align: center; margin: 12px 0;">
                    <h3 style="display: inline-block; border: 2px solid #000; border-radius: 30px; padding: 5px 30px;">تصريح شرفي</h3>
                </div>
                <p>أنا الممضي أسفله السيد(ة): ..............................................</p>
                <p>الوظيفة بالمركز: ................................................................................................................................................................</p>
                <p>الإطار (قبيل الإطار): ......................................................................................................:</p>
                <p>أن القريب (زوج - بن - بنت - أخ - أخت): ليس لدي قريب (زوج - زوجة - بن - بنت - أخ - أخت) مرتشح (ة) في امتحان:</p>
                <p>1- ليس لي أي أبن أو أي بنت مرتشح (ة) في امتحان بالمركز: ...........</p>
                <p>2- ليس لي أي أخ (أخت) مرتشح (ة) في امتحان بالمركز</p>
                <div style="display: flex; justify-content: space-between; margin-top: 15px; font-size: 12px;">
                    <div>بـ: ............. في: .............</div>
                    <div><strong>رئيس المركز</strong></div>
                </div>
                <div style="font-size: 11px; margin-top: 10px;">الختم والتوقيع</div>
            </div>`;
        html = `
            <div style="font-family: Arial, sans-serif; padding: 15px;">
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 15px;">
                    <div style="width: 60px;"><img src="${logoSrc}" style="width: 50px; height: 50px; object-fit: contain;"></div>
                    <div style="text-align: center; flex: 1;">
                        <p style="font-size: 13px; font-weight: bold; margin: 0;">الجمهورية الجزائرية الديمقراطية الشعبية</p>
                        <p style="font-size: 12px; font-weight: bold; margin: 3px 0;">وزارة التربية الوطنية</p>
                    </div>
                    <div style="width: 60px;"></div>
                </div>
                ${oneCopy}
                <div style="text-align: center; margin: 10px 0; border-bottom: 2px dashed #000;"><span style="background:#fff; padding: 0 10px; font-size: 11px;">اقطع من هنا ✂</span></div>
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 15px;">
                    <div style="width: 60px;"><img src="${logoSrc}" style="width: 50px; height: 50px; object-fit: contain;"></div>
                    <div style="text-align: center; flex: 1;">
                        <p style="font-size: 13px; font-weight: bold; margin: 0;">الجمهورية الجزائرية الديمقراطية الشعبية</p>
                        <p style="font-size: 12px; font-weight: bold; margin: 3px 0;">وزارة التربية الوطنية</p>
                    </div>
                    <div style="width: 60px;"></div>
                </div>
                ${oneCopy}
                <div style="position: fixed; bottom: 20px; left: 20px; border: 2px solid #000; padding: 5px 20px; font-weight: bold; font-size: 16px;">إجراء 06</div>
            </div>`;

    } else if (templateType === 'dispatchPrimary') {
        // إجراء 14 - جدول إرسال وثائق خاص بالتعليم الابتدائي
        const tdContent14 = `
            <td style="border: 1px solid #000; height: 30px;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
            <td style="border: 1px solid #000;"></td>
        `;
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 13px; position: relative; min-height: 95vh;">
                ${ministryHeader}
                <div style="text-align: center; margin: 15px 0;">
                    <h3 style="display: inline-block; border: 2px solid #000; padding: 8px 20px; margin: 0;">جدول إرسال وثائق الاختبارات</h3>
                </div>
                <div style="text-align: center; font-size: 12px; margin-bottom: 15px;">امتحان شهادة نهاية مرحلة التعليم الابتدائي</div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <div>رمز المركز: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>مركز الإجراء: ..............................................................</div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <div>الولاية: <span style="display:inline-block; width: 100px; border: 1px solid #000; height: 20px;"></span></div>
                    <div>الدورة: ..........................................</div>
                </div>
                <div style="margin-bottom: 10px;">لقب و اسم رئيس(ة) المركز: .............................................................. الإطار: ................................</div>
                <div style="margin-bottom: 15px;">يوم: ........................................ <span style="border: 1px solid #000; padding: 2px 15px; margin-right: 10px;">صباحا</span> <span style="border: 1px solid #000; padding: 2px 15px; margin-right: 5px;">مساء</span></div>

                <table style="width: 100%; border-collapse: collapse; text-align: center; margin-bottom: 20px;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid #000; padding: 5px; width: 15%;">المادة</th>
                            <th style="border: 1px solid #000; padding: 5px; width: 8%;">عدد الحافظات</th>
                            <th style="border: 1px solid #000; padding: 5px; width: 8%;">الحاضرين</th>
                            <th style="border: 1px solid #000; padding: 5px; width: 8%;">الغائبين</th>
                            <th style="border: 1px solid #000; padding: 5px; width: 8%;">عدد الوثائق</th>
                            <th style="border: 1px solid #000; padding: 5px; width: 10%;">عدد الواقي</th>
                            <th style="border: 1px solid #000; padding: 5px; width: 28%;">الملاحظات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${generateEmptyRows(10, `<td style="border: 1px solid #000; height: 30px;"></td><td style="border: 1px solid #000;"></td><td style="border: 1px solid #000;"></td><td style="border: 1px solid #000;"></td><td style="border: 1px solid #000;"></td><td style="border: 1px solid #000;"></td><td style="border: 1px solid #000;"></td>`)}
                    </tbody>
                </table>

                <div style="font-size: 11px; margin-bottom: 15px; line-height: 1.6;">
                    <strong>هام جدا:</strong> يملأ هذا الجدول في نسختين و يرفق بـ:<br>
                    - محضر سير الاختبارات الكتابية (داخل أظرفة أوراق الإجابات)
                </div>

                <div style="display: flex; justify-content: space-between; margin-top: 20px; font-size: 12px;">
                    <div style="width: 48%; line-height: 1.8;">
                        رئيس(ة) بـ: ........................<br>
                        الشهد (ة): ....................................<br>
                        ما هو مسجل أعلاه يوم: ...............<br>
                        <strong>ختم وتوقيع رئيس(ة) مركز الإجراء</strong>
                    </div>
                    <div style="width: 48%; line-height: 1.8;">
                        الوظيفة: .............................................................<br>
                        <strong>ختم وتوقيع رئيس(ة) مركز التجميع للإطفال</strong>
                    </div>
                </div>

                <div style="position: absolute; bottom: 20px; left: 20px; border: 2px solid #000; padding: 5px 20px; font-weight: bold; font-size: 16px;">
                    إجراء 14
                </div>
            </div>`;
    } else if (templateType === 'examProceedingsMinutes') {
        // إجراء 02 - محضر سير الاختبارات الكتابية
        let absentRows = '';
        for(let i = 1; i <= 10; i++) {
            const n = String(i).padStart(2,'0');
            const n2 = String(i+10).padStart(2,'0');
            absentRows += `<tr>
                <td style="border:1px solid #000; height:28px; text-align:center; font-size:12px;">${n}</td>
                <td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td>
                <td style="border:1px solid #000;"></td>
                <td style="border:1px solid #000; width:8px; background:#f0f0f0;"></td>
                <td style="border:1px solid #000; text-align:center; font-size:12px;">${n2}</td>
                <td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td>
                <td style="border:1px solid #000;"></td>
            </tr>`;
        }
        let guardRows = '';
        for(let i = 1; i <= 4; i++) {
            guardRows += `<tr><td style="border:1px solid #000;height:28px;text-align:center;">${String(i).padStart(2,'0')}</td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>`;
        }
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 12px; position: relative;">
                ${ministryHeader}
                <div style="text-align:center; margin: 12px 0;">
                    <h3 style="display:inline-block; border:2px solid #000; padding:6px 20px; margin:0;">محضر سير الاختبارات الكتابية</h3>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                    <div>رمز المركز: <span style="display:inline-block;width:90px;border:1px solid #000;height:18px;"></span></div>
                    <div>مركز الإجراء: ..................................................</div>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                    <div>الولاية: <span style="display:inline-block;width:90px;border:1px solid #000;height:18px;"></span></div>
                    <div>امتحان: .................. الشعبة (*): .............. من: ....... إلى: ....... الدورة: ......</div>
                </div>

                <table style="width:100%; border-collapse:collapse; text-align:center; margin-bottom:12px;">
                    <thead>
                        <tr>
                            <th style="border:1px solid #000;padding:5px;">رقم اللجنة</th>
                            <th style="border:1px solid #000;padding:5px;">المادة</th>
                            <th style="border:1px solid #000;padding:5px;">القاعة</th>
                            <th style="border:1px solid #000;padding:5px;">المسجلون</th>
                            <th style="border:1px solid #000;padding:5px;">الحاضرون</th>
                            <th style="border:1px solid #000;padding:5px;">الغائبون</th>
                        </tr>
                    </thead>
                    <tbody><tr><td style="border:1px solid #000;height:30px;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr></tbody>
                </table>

                <p style="font-weight:bold; margin-bottom:6px;">قائمة المترشحين الغائبين:</p>
                <table style="width:100%; border-collapse:collapse; text-align:center; margin-bottom:10px;">
                    <thead>
                        <tr style="background:#f5f5f5;">
                            <th style="border:1px solid #000;padding:4px;width:5%;">الترتيب</th>
                            <th style="border:1px solid #000;padding:4px;">اللقب و الاسم</th>
                            <th style="border:1px solid #000;padding:4px;">رقم التسجيل</th>
                            <th style="border:1px solid #000;padding:4px;width:15%;">الملاحظة</th>
                            <th style="border:1px solid #000;padding:4px;width:3%;background:#e0e0e0;"></th>
                            <th style="border:1px solid #000;padding:4px;width:5%;">الترتيب</th>
                            <th style="border:1px solid #000;padding:4px;">اللقب و الاسم</th>
                            <th style="border:1px solid #000;padding:4px;">رقم التسجيل</th>
                            <th style="border:1px solid #000;padding:4px;width:15%;">الملاحظة</th>
                        </tr>
                    </thead>
                    <tbody>${absentRows}</tbody>
                </table>

                <div style="margin-bottom:8px;">ملاحظة على سير الاختبار: .......................................................................................</div>

                <p style="font-weight:bold; margin-bottom:4px;">الحراس:</p>
                <table style="width:70%; border-collapse:collapse; text-align:center; margin-bottom:10px;">
                    <thead><tr>
                        <th style="border:1px solid #000;padding:4px;">الرقم</th>
                        <th style="border:1px solid #000;padding:4px;">اللقب والاسم</th>
                        <th style="border:1px solid #000;padding:4px;">الإطار</th>
                        <th style="border:1px solid #000;padding:4px;">المادة</th>
                        <th style="border:1px solid #000;padding:4px;">المؤسسة</th>
                        <th style="border:1px solid #000;padding:4px;">الإمضاء</th>
                    </tr></thead>
                    <tbody>${guardRows}</tbody>
                </table>

                <div style="font-size:11px; background:#f5f5f5; border:1px solid #ccc; padding:8px; margin-bottom:10px;">
                    ملاحظة: يوضع هذا المحضر داخل الظرف مع أوراق الإجابات
                </div>

                <div style="display:flex; justify-content:space-between; font-size:12px;">
                    <div><strong>لقب واسم رئيس(ة) المركز</strong><br><br><strong>الختم والإمضاء</strong></div>
                </div>

                <div style="position:absolute; bottom:15px; left:15px; border:2px solid #000; padding:4px 18px; font-weight:bold; font-size:15px;">إجراء 02</div>
            </div>`;

    } else if (templateType === 'subjectsReceiptBac') {
        // إجراء 03 - جدول استلام المواضيع (بكالوريا/متوسط)
        let subjectRows = '';
        for(let i = 0; i < 9; i++) {
            subjectRows += `<tr>
                <td style="border:1px solid #000;height:30px;"></td>
                <td style="border:1px solid #000;"></td>
                <td style="border:1px solid #000; text-align:center;">01</td>
                <td style="border:1px solid #000;"></td>
                <td style="border:1px solid #000;"></td>
                <td style="border:1px solid #000;"></td>
            </tr>`;
        }
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 13px; position: relative; min-height: 95vh;">
                ${ministryHeader}
                <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                    <div>امتحان شهادة: ........................................... دورة: .................</div>
                </div>
                <div style="text-align:center; margin:12px 0;">
                    <h3 style="display:inline-block; border:2px solid #000; padding:6px 20px; margin:0;">جدول استلام المواضيع</h3>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:12px;">
                    <div>الولاية: <span style="display:inline-block;width:90px;border:1px solid #000;height:18px;"></span></div>
                    <div>مركز الإجراء: ................................</div>
                    <div>رمز المركز: <span style="display:inline-block;width:80px;border:1px solid #000;height:18px;"></span></div>
                </div>
                <div style="margin-bottom:8px; font-size:12px;">رئيس (1) المركز: ................................................................ الشعبة (*): ......................</div>

                <table style="width:100%; border-collapse:collapse; text-align:center; margin-bottom:15px;">
                    <thead>
                        <tr style="background:#f5f5f5;">
                            <th style="border:1px solid #000;padding:6px;width:20%;">المادة</th>
                            <th style="border:1px solid #000;padding:6px;width:15%;">اليوم</th>
                            <th style="border:1px solid #000;padding:6px;width:10%;">عدد المواضيع</th>
                            <th style="border:1px solid #000;padding:6px;width:15%;">عدد الحافظات</th>
                            <th style="border:1px solid #000;padding:6px;width:20%;">تاريخ الاستلام</th>
                            <th style="border:1px solid #000;padding:6px;width:20%;">الإمضاء</th>
                        </tr>
                    </thead>
                    <tbody>${subjectRows}</tbody>
                </table>

                <div style="display:flex; justify-content:space-between; font-size:11px; margin-top:15px;">
                    <div>يحرر في نسختين</div>
                    <div>(*) خاص بامتحان البكالوريا</div>
                </div>

                <div style="display:flex; justify-content:space-between; margin-top:20px; font-size:12px;">
                    <div style="width:50%;"><strong>لقب واسم رئيس(ة) المركز</strong><br><br><strong>الختم والإمضاء</strong></div>
                </div>

                <div style="position:absolute; bottom:20px; left:20px; border:2px solid #000; padding:5px 20px; font-weight:bold; font-size:16px;">إجراء 03</div>
            </div>`;

    } else if (templateType === 'subjectsReceiptPrimary') {
        // إجراء 04 - جدول استلام المواضيع (تعليم ابتدائي)
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 13px; position: relative; min-height: 95vh;">
                ${ministryHeader}
                <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                    <div>امتحان شهادة: ........................................... دورة: .................</div>
                </div>
                <div style="text-align:center; margin:12px 0;">
                    <h3 style="display:inline-block; border:2px solid #000; padding:6px 20px; margin:0;">جدول استلام المواضيع</h3>
                </div>
                <div style="font-size:12px; margin-bottom:8px;">امتحان شهادة نهاية مرحلة التعليم الابتدائي</div>
                <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:12px;">
                    <div>الولاية: <span style="display:inline-block;width:90px;border:1px solid #000;height:18px;"></span></div>
                    <div>مركز الإجراء: ................................</div>
                    <div>رمز المركز: <span style="display:inline-block;width:80px;border:1px solid #000;height:18px;"></span></div>
                </div>
                <div style="margin-bottom:15px; font-size:12px;">رئيس (1) المركز: ................................................................</div>

                <table style="width:100%; border-collapse:collapse; text-align:center; margin-bottom:15px;">
                    <thead>
                        <tr style="background:#f5f5f5;">
                            <th style="border:1px solid #000;padding:6px;width:25%;">المادة</th>
                            <th style="border:1px solid #000;padding:6px;width:20%;">اليوم</th>
                            <th style="border:1px solid #000;padding:6px;width:12%;">عدد المواضيع</th>
                            <th style="border:1px solid #000;padding:6px;width:18%;">عدد الحافظات</th>
                            <th style="border:1px solid #000;padding:6px;width:25%;">تاريخ الاستلام</th>
                            <th style="border:1px solid #000;padding:6px;إمضاء"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="border:1px solid #000;height:35px;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000; text-align:center;">01</td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>
                        <tr><td style="border:1px solid #000;height:35px;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000; text-align:center;">01</td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>
                        <tr><td style="border:1px solid #000;height:35px;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000; text-align:center;">01</td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>
                    </tbody>
                </table>

                <div style="font-size:11px; margin-bottom:20px;">يحرر في نسختين</div>

                <div style="display:flex; justify-content:space-between; margin-top:20px; font-size:12px;">
                    <div style="width:50%;"><strong>اسم ولقب رئيس(ة) المركز</strong><br><br><strong>الختم والإمضاء</strong></div>
                </div>

                <div style="position:absolute; bottom:20px; left:20px; border:2px solid #000; padding:5px 20px; font-weight:bold; font-size:16px;">إجراء 04</div>
            </div>`;

    } else if (templateType === 'candidatesFollowup') {
        // إجراء 08 - جدول متابعة حضور المترشحين (أفقي - Landscape)
        const subCols = `
            <th style="border:1px solid #000;padding:3px;font-size:10px;writing-mode:vertical-rl;min-width:22px;">مسجلون</th>
            <th style="border:1px solid #000;padding:3px;font-size:10px;writing-mode:vertical-rl;min-width:22px;">حاضرون</th>
            <th style="border:1px solid #000;padding:3px;font-size:10px;writing-mode:vertical-rl;min-width:22px;">غائبون</th>`;
        let followRows = '';
        for(let i = 0; i < 12; i++) {
            followRows += `<tr><td style="border:1px solid #000;height:30px;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>`;
        }
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 15px; font-size: 12px; position: relative;">
                <style>@media print { @page { size: A4 landscape; } }</style>
                ${ministryHeader}
                <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                    <div>امتحان: ........................................... دورة: .................</div>
                </div>
                <div style="text-align:center; margin:10px 0;">
                    <h3 style="display:inline-block; border:2px solid #000; padding:5px 18px; margin:0;">جدول متابعة حضور المترشحين في امتحان</h3>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:11px;">
                    <div>مركز الإجراء: .........................</div>
                    <div>رمز المركز: <span style="display:inline-block;width:70px;border:1px solid #000;height:16px;"></span></div>
                    <div>الولاية: <span style="display:inline-block;width:70px;border:1px solid #000;height:16px;"></span></div>
                </div>

                <table style="width:100%; border-collapse:collapse; text-align:center;">
                    <thead>
                        <tr>
                            <th rowspan="3" style="border:1px solid #000;padding:4px;width:12%;">اللجنة/القاعة</th>
                            <th colspan="6" style="border:1px solid #000;padding:4px;">اليوم الأول</th>
                            <th colspan="6" style="border:1px solid #000;padding:4px;">اليوم الثاني</th>
                            <th colspan="6" style="border:1px solid #000;padding:4px;">اليوم الثالث</th>
                            <th colspan="6" style="border:1px solid #000;padding:4px;">اليوم الرابع</th>
                        </tr>
                        <tr>
                            <th colspan="3" style="border:1px solid #000;padding:3px;font-size:11px;">صباحاً</th>
                            <th colspan="3" style="border:1px solid #000;padding:3px;font-size:11px;">مساءً</th>
                            <th colspan="3" style="border:1px solid #000;padding:3px;font-size:11px;">صباحاً</th>
                            <th colspan="3" style="border:1px solid #000;padding:3px;font-size:11px;">مساءً</th>
                            <th colspan="3" style="border:1px solid #000;padding:3px;font-size:11px;">صباحاً</th>
                            <th colspan="3" style="border:1px solid #000;padding:3px;font-size:11px;">مساءً</th>
                            <th colspan="3" style="border:1px solid #000;padding:3px;font-size:11px;">صباحاً</th>
                            <th colspan="3" style="border:1px solid #000;padding:3px;font-size:11px;">مساءً</th>
                        </tr>
                        <tr>${subCols}${subCols}${subCols}${subCols}${subCols}${subCols}${subCols}${subCols}</tr>
                    </thead>
                    <tbody>${followRows}</tbody>
                </table>

                <div style="position:absolute; bottom:15px; left:15px; border:2px solid #000; padding:4px 18px; font-weight:bold; font-size:15px;">إجراء 08</div>
            </div>`;

    } else if (templateType === 'dispatchWithCenter') {
        // إجراء 13 - جدول إرسال وثائق مع مركز التجميع
        const tdContent13 = `
            <td style="border:1px solid #000;height:30px;"></td>
            <td style="border:1px solid #000;"></td>
            <td style="border:1px solid #000;"></td>
            <td style="border:1px solid #000;"></td>
            <td style="border:1px solid #000;"></td>
            <td style="border:1px solid #000;"></td>
            <td style="border:1px solid #000;"></td>
            <td style="border:1px solid #000;"></td>
            <td style="border:1px solid #000;"></td>`;
        html = `
            <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; font-size: 13px; position: relative; min-height: 95vh;">
                ${ministryHeader}
                <div style="text-align:center; margin:12px 0;">
                    <h3 style="display:inline-block; border:2px solid #000; padding:6px 20px; margin:0;">جدول إرسال وثائق الاختبارات</h3>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:12px;">
                    <div>رمز المركز: <span style="display:inline-block;width:90px;border:1px solid #000;height:18px;"></span></div>
                    <div>مركز الإجراء: ............................................</div>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:12px;">
                    <div>الولاية: <span style="display:inline-block;width:90px;border:1px solid #000;height:18px;"></span></div>
                    <div>امتحان شهادة: ........................................... الدورة: .................</div>
                </div>
                <div style="margin-bottom:8px; font-size:12px;">لقب و اسم رئيس(ة) المركز: .............................................................. الإطار: .........................</div>
                <div style="margin-bottom:15px; font-size:12px;">يوم: ........................................ <span style="border:1px solid #000;padding:2px 12px;margin-right:8px;">صباحا</span> <span style="border:1px solid #000;padding:2px 12px;">مساء</span></div>

                <table style="width:100%; border-collapse:collapse; text-align:center; margin-bottom:15px;">
                    <thead>
                        <tr>
                            <th rowspan="2" style="border:1px solid #000;padding:5px;width:10%;">الشعبة</th>
                            <th rowspan="2" style="border:1px solid #000;padding:5px;width:15%;">المادة</th>
                            <th rowspan="2" style="border:1px solid #000;padding:5px;width:8%;">عدد الحافظات</th>
                            <th colspan="3" style="border:1px solid #000;padding:5px;">عدد المترشحين</th>
                            <th rowspan="2" style="border:1px solid #000;padding:5px;width:8%;">عدد الوثائق</th>
                            <th rowspan="2" style="border:1px solid #000;padding:5px;width:8%;">عدد الواقي</th>
                            <th rowspan="2" style="border:1px solid #000;padding:5px;width:14%;">الملاحظات</th>
                        </tr>
                        <tr>
                            <th style="border:1px solid #000;padding:4px;">المسجلين</th>
                            <th style="border:1px solid #000;padding:4px;">الحاضرين</th>
                            <th style="border:1px solid #000;padding:4px;">الغائبين</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${generateEmptyRows(10, tdContent13)}
                    </tbody>
                </table>

                <div style="font-size:11px; margin-bottom:10px; line-height:1.6;">
                    <strong>هام جدا:</strong> يملأ هذا الجدول في نسختين ويرفق بـ: محضر سير الاختبارات الكتابية (داخل أظرفة أوراق الإجابات)
                </div>

                <div style="display:flex; justify-content:space-between; margin-top:20px; font-size:12px;">
                    <div style="width:48%; line-height:1.8;">
                        بـ: ........................ في: ..............<br><br>
                        <strong>ختم وتوقيع رئيس(ة) مركز الإجراء</strong>
                    </div>
                    <div style="width:48%; line-height:1.8;">
                        رئيس(ة) مركز التجميع: .......................................<br>
                        الوظيفة: .............................................................<br><br>
                        <strong>ختم وتوقيع رئيس(ة) مركز التجميع</strong>
                    </div>
                </div>

                <div style="position:absolute; bottom:20px; left:20px; border:2px solid #000; padding:5px 20px; font-weight:bold; font-size:16px;">إجراء 13</div>
            </div>`;
    }

    printArea.innerHTML = html;
    window.print();
};


// Start the app
document.addEventListener('DOMContentLoaded', initApp);

// =============================================
// PROCEDURES GUIDE - دليل مركز الإجراء
// =============================================
const GUIDE_SECTIONS = [
    {
        id: 'head',
        icon: 'fa-flag',
        color: '#10b981',
        title: 'رئيس مركز الإجراء — التعيين والمهام',
        badge: 'رئيس المركز',
        content: [
            { type: 'title', text: '✅ تعيين رئيس المركز' },
            { type: 'sub', text: '📌 امتحان شهادة البكالوريا:', bold: true },
            { type: 'text', text: 'يعين رئيس مركز الإجراء من بين مديري الثانويات أو مديري المتوسطات أو مفتشي التربية الوطنية أو مفتشي التعليم الثانوي أو مفتشي التعليم المتوسط أو مفتشي التعليم الابتدائي بمقرر من طرف مدير(ة) التربية للولاية.' },
            { type: 'sub', text: '📌 امتحان شهادة التعليم المتوسط:', bold: true },
            { type: 'text', text: 'يعين رئيس مركز الإجراء من بين مديري الثانويات أو مديري المتوسطات أو مفتشي التعليم المتوسط أو مفتشي التعليم الثانوي أو مفتشي التعليم الابتدائي بمقرر من طرف مدير(ة) التربية.' },
            { type: 'warning', text: 'يجب ألا يعين رئيس المركز في مقاطعة عمله ومقر إقامته في الامتحانين.' },
            { type: 'info', text: 'يلتحق بالمركز يومين (02) على الأقل قبل انطلاق الامتحان لتحضير المركز.' },
            { type: 'title', text: '🔴 مهام رئيس مركز الإجراء' },
            { type: 'text', text: 'رئيس المركز هو المسؤول الأول والوحيد داخل المركز، ويسهر على حسن سيره من جميع جوانبه المادية والبشرية والتنظيمية، وذلك تحت المسؤولية المباشرة لمدير التربية للولاية.' },
            { type: 'list', items: [
                'تحضير المركز من الجانب الأمني والوقائي والصحي.',
                'التحضير المادي للمركز.',
                'إعداد الطاقم البشري المساعد له في إجراء الامتحان وتوزيع المهام على كل فرد منهم.',
                'يلتزم باستعمال الوثائق الرسمية الملحقة بهذا الدليل دون غيرها.',
                'حافظات المواضيع من لحظة استلامها إلى غاية فتحها وتوزيع المواضيع على المترشحين.',
                'غلق وختم أظرفة أوراق إجابات المترشحين ووضعها في الخزانة المحصنة حتى يسلمها (إجراء 12 و13).',
                'تطبيق التعليمات الخاصة بالحراسة بكل صرامة.',
                'منع دخول أي شخص غير مكلف بمهمة إلى المركز مهما كانت صفته.',
                'تحضير ملف التعويضات طبقاً للتعليمات الرسمية.',
                'تسليم بطاقات الهوية الخاصة بكل عضو من أعضاء الطاقم المستدعى.',
                'عقد اجتماع يومين قبل انطلاق الاختبارات لدراسة دليل الأستاذ الحارس وتسليم نسخة لكل حارس.',
            ]},
            { type: 'danger', text: 'يمنع منعاً باتاً إحضار واستعمال الهاتف النقال بمراكز الإجراء من طرف جميع العاملين — باستثناء رئيس المركز فقط.' },
        ]
    },
    {
        id: 'deputies',
        icon: 'fa-user-tie',
        color: '#3b82f6',
        title: 'نواب رئيس المركز والملاحظ',
        badge: 'النواب',
        content: [
            { type: 'title', text: 'أ — النائب الأول' },
            { type: 'text', text: 'يعين من فئة مديري الثانويات، نظار الثانويات، مديري المتوسطات، مفتشي التعليم المتوسط، نظار المتوسطات، مستشاري التربية.' },
            { type: 'info', text: 'يلتحق بالمركز يومين (02) على الأقل قبل انطلاق الامتحان.' },
            { type: 'list', items: [
                'مساعدة رئيس المركز في أداء مهامه وتحت إشرافه.',
                'النيابة عنه في حالة حدوث طارئ.',
                'المساهمة في جميع عمليات الاستقبال والمراقبة.',
                'تنظيم عمل الأمانة ومتابعة تنفيذ التعليمات المتفق عليها.',
            ]},
            { type: 'title', text: 'ب — النائب الثاني' },
            { type: 'text', text: 'يعين من فئة موظفي أسلاك المصالح الاقتصادية في الامتحانين.' },
            { type: 'list', items: [
                'تحضير قاعات الإجراء وجعلها وظيفية.',
                'السهر على عملية تنظيف مختلف مرافق المركز.',
                'توفير الماء الصالح للشرب بانتظام.',
                'توفير كل الوسائل المادية للمركز.',
                'السهر على أمن المركز.',
            ]},
            { type: 'title', text: 'ت — النائب الثالث (خاص بالبكالوريا)' },
            { type: 'text', text: 'يعين من فئة مديري الثانويات، نظار الثانويات، مديري المتوسطات، مفتشي التعليم المتوسط، مستشاري التربية.' },
            { type: 'list', items: [
                'يساعد رئيس المركز في أداء مهامه وتحت إشرافه.',
                'يسهر على تطبيق التعليمات الخاصة بالحراسة بكل صرامة.',
            ]},
            { type: 'title', text: '◀️ مهام الملاحظ' },
            { type: 'info', text: 'يعين ملاحظ واحد (01) في كل مركز من خارج الولاية بالنسبة للإقامة والعمل.' },
            { type: 'list', items: [
                'متابعة ما يجري داخل قاعات الامتحان.',
                'متابعة استقبال المترشحين والأساتذة الحراس.',
                'ملاحظة سلامة غلق حافظات المواضيع ومتابعة فتحها.',
                'متابعة عمل الأمانة.',
                'متابعة استقبال أوراق الإجابات.',
                'مرافقة رئيس المركز عند نقل أظرفة أوراق الإجابات إلى مركز الحفظ.',
                'تبليغ رئيس لجنة الملاحظين بأي أمر يمس بمصداقية الامتحان.',
                'يحرر تقريراً بعد كل فترة اختبار (صباحاً/مساءً) ويرسله إلى اللجنة الولائية للملاحظين.',
            ]},
            { type: 'warning', text: 'لا يحق للملاحظ التدخل في الصلاحيات المخولة قانوناً لرئيس المركز.' },
        ]
    },
    {
        id: 'security',
        icon: 'fa-shield-halved',
        color: '#ef4444',
        title: 'الجانب الأمني والوقائي',
        badge: '⚠️ هام',
        content: [
            { type: 'info', text: 'يجب أن يكون المركز جاهزاً ثلاثة (03) أيام على الأقل قبل بداية الامتحان.' },
            { type: 'list', items: [
                'مراقبة جميع مرافق المؤسسة بحضور رجال الحماية المدنية والأمن وممثل الصحة.',
                'غلق جميع المرافق التي لا تستعمل أثناء الامتحان.',
                'إخلاء القاعات والأروقة وجميع الممرات من كل عائق.',
                'غلق جميع المداخل الثانوية والإبقاء على المدخل الرئيسي فقط.',
                'تخصيص قاعة عند المدخل لإيداع الهواتف النقالة والمحافظ والأكياس.',
                'تخصيص أماكن خاصة للمحافظة على ممتلكات الأساتذة الحراس.',
                'التأكد من وجود الماء الصالح للشرب ومراقبته صحياً.',
                'الحرص على النظافة الدائمة لجميع المرافق وخاصة دورات المياه.',
                'مراقبة صلاحية أجهزة الإطفاء.',
                'وجوب وجود مولد كهربائي صالح للاستعمال مع تجريبه.',
                'منع دخول السيارات إلى المركز منعاً باتاً.',
                'لا يُسمح بالدخول إلا لحاملي الأوامر بمهمة رسمية صادرة عن وزارة التربية الوطنية أو مديرية التربية أو الديوان الوطني.',
                'تدعيم الإنارة والحراسة الليلية.',
                'منع المترشحين من الدخول بعد فتح الحافظات وتوزيع المواضيع.',
                'غلق قاعات الإجراء عند نهاية كل اختبار.',
            ]},
            { type: 'danger', text: 'يمنع منعاً باتاً إحضار واستعمال الهاتف النقال بمراكز الإجراء من طرف جميع المؤطرين والأساتذة الحراس وكافة العاملين.' },
        ]
    },
    {
        id: 'material',
        icon: 'fa-building',
        color: '#f59e0b',
        title: 'الجانب المادي — تهيئة القاعات',
        badge: 'التجهيز',
        content: [
            { type: 'list', items: [
                'اختيار القاعات ذات السعة المناسبة والإنارة والتهوية والتكييف للمناطق الحارة.',
                'تجهيز القاعات بالأثاث الكافي بقدر عدد المترشحين (20 مترشحاً في كل قاعة).',
                'ترقيم القاعات ترقيماً بارزاً وواضحاً.',
                'تحضير مخطط جلوس المترشحين بالقاعة — كل مترشح يجلس على أقصى يمين الطاولة.',
                'تخصيص مكتب الرئيس مزود بخزانة محصنة لحفظ المواضيع وأوراق الإجابات مع كاميرات مراقبة.',
                'تخصيص قاعة للنسخ والطباعة مع تجريبها.',
                'تعليق قوائم المترشحين على أبواب قاعات الامتحان.',
                'إلصاق قصاصات بيانات المترشحين على الطاولات على أقصى يسارها.',
                'تخصيص قاعة للعلاج والإسعافات الأولية مجهزة بالوسائل الضرورية.',
                'وضع الستائر على النوافذ خاصة المعرضة لأشعة الشمس.',
                'وضع تصميم للمركز مع تحديد الأسهم الموجِّهة.',
                'إلصاق جدول سير الاختبارات في مكان يطلع عليه الجميع.',
                'وضع علامات منع التدخين في القاعات والأروقة.',
            ]},
            { type: 'info', text: 'تتم عملية توزيع المترشحين على القاعات قبل يومين (02) على الأقل من إجراء الامتحان.' },
            { type: 'title', text: '📋 ما يجب التأكد من وجوده' },
            { type: 'list', items: [
                'العدد الكافي من أوراق الإجابات المزدوجة بلونين مختلفين والأوراق الفردية والمسودات.',
                'العدد الكافي من الورق الملميتري.',
                'التعليمات الرسمية والبطاقة التقنية للمركز.',
                'جدول سير الاختبارات وقائمة المناداة الخاصة بمترشحي المركز.',
                'محاضر سير الاختبارات الكتابية (إجراء 2).',
                'جدول حضور الأساتذة الحراس (إجراء 9).',
                'جدول متابعة حضور المترشحين (إجراء 8).',
                'الجدول الإجمالي للمؤطرين الحاضرين واستمارة المعلومات (إجراء 24 و25).',
            ]},
        ]
    },
    {
        id: 'secretariat',
        icon: 'fa-file-signature',
        color: '#8b5cf6',
        title: 'خلية الأمانة والاتصال',
        badge: 'الأمانة',
        content: [
            { type: 'text', text: 'تحدد قائمة أعضاء الأمانة حسب البطاقة التقنية للمركز، ويتم اختيار أعضائها على أساس الخبرة والثقة والصرامة والجدية والانضباط — من خارج مقاطعة عملهم ومقر إقامتهم.' },
            { type: 'info', text: 'يجتمع رئيس المركز بأعضاء الأمانة يومين (02) على الأقل قبل تاريخ الإجراء لتوزيع المهام.' },
            { type: 'title', text: '◀️ مهام أعضاء الأمانة' },
            { type: 'list', items: [
                'المشاركة في تحضير المركز ومختلف الوثائق المستعملة.',
                'المشاركة في توزيع مواضيع الاختبارات بعد فتح الحافظات.',
                'تسجيل غيابات المترشحين.',
                'استقبال أوراق الإجابات بعد نهاية الاختبار بحضور الأساتذة الحراس والتأكد من العدد.',
                'مسك الأوراق الفردية مع ورقة الإجابة (إن وجدت).',
                'مسك رخص الإعفاء ورخص الإعاقة مع أوراق الإجابة (إن وجدت).',
            ]},
            { type: 'title', text: '◀️ أعوان الاتصال' },
            { type: 'list', items: [
                'ضمان السير الحسن للعمل كل في رواقه.',
                'تزويد قاعات الرواق بملفات القاعات والورق اللازم والأدوات الضرورية.',
                'التدخل عند الضرورة في الأمور الطارئة (حالات المرض، الخروج الطارئ).',
                'إعلام رئيس المركز فوراً في حالة حدوث أمر غير طبيعي.',
                'السهر على إبقاء أبواب القاعات مفتوحة طيلة فترة كل اختبار.',
            ]},
            { type: 'danger', text: 'يمنع منعاً باتاً وقوف الأساتذة الحراس أمام الباب — يجب أن يكونوا واقفين حتماً داخل القاعة.' },
        ]
    },
    {
        id: 'guards',
        icon: 'fa-chalkboard-user',
        color: '#10b981',
        title: 'الأساتذة الحراس — التعليمات والمهام',
        badge: 'الحراس',
        content: [
            { type: 'info', text: 'يجتمع رئيس المركز مع جميع الأساتذة الحراس يومين (02) قبل انطلاق الاختبارات.' },
            { type: 'title', text: '📌 قبل الاختبار' },
            { type: 'list', items: [
                'الحضور إلى المركز بساعة على الأقل قبل انطلاق كل اختبار — كل تأخر يزيد عن 10 دقائق يعد صاحبه غائباً.',
                'الاطلاع على جدول الحراسة الذي يعلق ساعة قبل انطلاق الاختبارات.',
                'التحقق من هوية المترشحين قبل بداية كل اختبار بالاستدعاء وبطاقة التعريف.',
                'توزيع أوراق الإجابات والمسودات على المترشحين مع توضيح كيفية تسجيل البيانات.',
            ]},
            { type: 'title', text: '📌 أثناء الاختبار' },
            { type: 'list', items: [
                'التواجد في أماكن مختلفة داخل القاعة لضمان الحراسة الجيدة.',
                'كتابة نوع الاختبار وتوقيته على السبورة وبداية ونهاية المدة.',
                'التأكد من أن أوراق الإجابة والمسودات المسلمة للمترشحين مختلفة الألوان عن المجاورين.',
                'ملء محضر سير الاختبارات بكل عناية ودقة وتوقيعه.',
                'إخبار المترشحين بالوقت المتبقي قبل نصف ساعة من نهاية الوقت.',
                'عدم قراءة نص الاختبار أو الإجابة عن أي استفسار يخص الاختبار.',
            ]},
            { type: 'title', text: '📌 عند نهاية الاختبار' },
            { type: 'list', items: [
                'جمع أوراق إجابات جميع المترشحين حتى وإن لم ينتهوا من الإجابة.',
                'التأكد من أن طليعة ورقة الإجابة قد كتب عليها كل البيانات المطلوبة.',
                'تسليم الأمانة محضر سير الاختبارات وأوراق الإجابات مرتبة تصاعدياً حسب رقم التسجيل.',
            ]},
            { type: 'warning', text: 'يُعفى إجبارياً كل أستاذ من الحراسة أثناء إجراء اختبار مادة تخصصه.' },
            { type: 'warning', text: 'يُعفى إجبارياً كل من له قريب (ابن، بنت، أخ، أخت، زوج، زوجة) من المشاركة مع ملء التصريح الشرفي.' },
            { type: 'title', text: '❌ محظورات الأساتذة الحراس' },
            { type: 'list', items: [
                'الانشغال بأي شيء آخر غير مهمة المراقبة والحراسة.',
                'قراءة الجرائد والكتب وغيرها.',
                'التواجد في مكان واحد أو التحدث مع بعضهم.',
                'الوقوف أمام المترشح أو في ممرات القاعة.',
                'التواجد أمام باب قاعة الامتحان.',
                'إحضار واستخدام الهاتف النقال.',
            ]},
            { type: 'danger', text: 'يمنع منعاً باتاً وقوف أي أستاذ حارس أمام باب قاعة الاختبار.' },
            { type: 'title', text: '📌 الأساتذة الاحتياطيون' },
            { type: 'text', text: 'يُعين: 14 أستاذاً احتياطياً في البكالوريا — 7 أساتذة في شهادة التعليم المتوسط. يبقون إجبارياً في المركز ولا يُسرَّحون.' },
            { type: 'list', items: [
                'استخلاف المكلفين بالحراسة الذين تغيبوا لأسباب طارئة.',
                'دعم أعوان الاتصال على مستوى الأروقة.',
                'مراقبة وتفتيش المترشحين على مستوى مدخل المركز.',
                'مرافقة المترشحين إلى دورات المياه في حالات الضرورة.',
            ]},
        ]
    },
    {
        id: 'subjects',
        icon: 'fa-box-archive',
        color: '#f59e0b',
        title: 'استلام وفتح حافظات المواضيع',
        badge: 'المواضيع',
        content: [
            { type: 'danger', text: 'تُفتح الحافظة في التوقيت الرسمي المسجل في جدول سير الاختبارات في إحدى قاعات الامتحان ولا يُسمح بفتحها قبل ذلك مهما كانت الظروف.' },
            { type: 'title', text: '📌 إجراءات فتح الحافظة' },
            { type: 'list', items: [
                'يتأكد من حافظة المواضيع حين استلامها ولا يمضي محضر الاستلام حتى يتحقق من سلامتها.',
                'يأخذ الحافظة إلى إحدى قاعات الامتحان ويتأكد من المعلومات المدونة عليها أمام المترشحين.',
                'عند بداية الوقت الرسمي بالضبط يفتح رئيس المركز الحافظة بحضور الأساتذة والمترشحين والملاحظ.',
                'يقرأ رئيس المركز بطاقة "قف" ويتأكد من مطابقتها مع حافظة المواضيع.',
                'يأخذ موضوعاً واحداً وينزوي وحده ليقرأ طليعة الموضوع منفرداً.',
                'عند التحقق من مطابقة الموضوع يبدأ في عد المواضيع وتوزيعها حسب عدد المترشحين في كل قاعة.',
                'يُدق الجرس للشروع في توزيع المواضيع على المترشحين وتُسجَّل المدة على السبورة.',
                'تُسحب المواضيع الزائدة وتُحفظ في خزانة محصنة.',
                'يُملأ محضر فك الأختام ويُمضيه مترشحان والأساتذة الحراس ثم رئيس المركز (إجراء 5).',
            ]},
            { type: 'title', text: '❌ في حالة عدم تطابق بيانات الحافظة' },
            { type: 'list', items: [
                'إرجاع الكيس البلاستيكي مباشرة للحافظة دون فتحه — يُمنع فتح الكيس في هذه الحالة.',
                'غلق الحافظة وإيداعها في الخزانة المحصنة.',
                'إبلاغ مديرية التربية حالاً وانتظار التعليمات مع إبقاء المترشحين والأساتذة في أماكنهم.',
                'تحرير تقرير في الشأن وإرساله فوراً إلى مدير(ة) التربية.',
            ]},
            { type: 'warning', text: 'في حالة ملاحظة خطأ في الموضوع يُبلَّغ رئيس المركز ذلك إلى مدير التربية دون إدخال أي تعديل على الموضوع.' },
        ]
    },
    {
        id: 'cheating',
        icon: 'fa-triangle-exclamation',
        color: '#ef4444',
        title: 'حالات الغش والمخالفات',
        badge: '🛑 هام جداً',
        content: [
            { type: 'title', text: '🚩 ما يُعتبر غشاً' },
            { type: 'list', items: [
                'إدخال أية وثيقة أو وسيلة غير مسموح بها (هاتف، بلوتوث...).',
                'استعمال أوراق للإجابة لم تُسلَّم من المركز.',
                'الاتصال بأي مترشح بالإشارة أو الكلام أو أي إيحاء.',
                'الاستعانة أو إعانة غيره كتابياً أو شفهياً.',
                'أية إشارة أو علامة على ورقة الإجابة.',
            ]},
            { type: 'title', text: '📌 الإجراءات عند ثبوت الغش' },
            { type: 'list', items: [
                'منع المترشح من مواصلة الامتحان وسحب ورقة إجابته والأوراق الثبوتية.',
                'مرافقة المترشح إلى رئيس المركز لتحرير اعتراف كتابي.',
                'ملء التقرير الخاص بالغش (إجراء 20) بكل دقة وتوقيعه من الأساتذة الحراس.',
                'الإشارة إلى حالة الغش في محضر سير الاختبارات.',
                'ملء جدول حالات الغش المكتشفة (إجراء 26) وتوقيعه.',
            ]},
            { type: 'danger', text: 'في حالة ثبوت الغش أو التواطؤ يتعرض صاحبه للمتابعة القضائية طبقاً لقانون رقم 06-20 المؤرخ في 28 أفريل 2020 المتضمن قانون العقوبات تحت عنوان المساس بنزاهة الامتحانات والمسابقات.' },
        ]
    },
    {
        id: 'reception',
        icon: 'fa-door-open',
        color: '#06b6d4',
        title: 'استقبال المترشحين والأساتذة',
        badge: 'الاستقبال',
        content: [
            { type: 'title', text: '📌 مواقيت فتح المركز' },
            { type: 'info', text: 'يُفتح المركز ابتداءً من الساعة 07:30 صباحاً والساعة 14:00 مساءً (بكالوريا) أو 13:30 (شهادة التعليم المتوسط).' },
            { type: 'title', text: '📌 وثائق هوية المترشح المقبولة' },
            { type: 'list', items: [
                'بطاقة التعريف الوطنية.',
                'رخصة السياقة.',
                'بطاقات صادرة عن السلطة الأمنية.',
                'جواز السفر.',
                'بطاقة التعريف المدرسية (لامتحان شهادة التعليم المتوسط فقط).',
            ]},
            { type: 'warning', text: 'في الحالات الاستثنائية التي لا يحضر فيها المترشح بطاقة الهوية أو الاستدعاء يُوجَّه إلى رئيس المركز لتسوية وضعيته.' },
            { type: 'danger', text: 'لا يُسمح لأي مترشح بالدخول إلى المركز بعد فتح حافظات المواضيع.' },
            { type: 'title', text: '📌 الأشغال غير المسموح بها للمترشحين' },
            { type: 'list', items: [
                'الهاتف النقال أو أي كتاب أو كراس أو مطبوعة (وجودها يعتبر محاولة غش).',
                'مغادرة القاعة قبل مضي نصف الوقت الرسمي.',
                'تغيير مكان الجلوس داخل القاعة.',
                'مغادرة القاعة إلى دورة المياه إلا برخصة موقعة (إجراء 29).',
            ]},
        ]
    },
    {
        id: 'special',
        icon: 'fa-circle-info',
        color: '#8b5cf6',
        title: 'حالات خاصة — الإعاقة ووجود القريب',
        badge: 'حالات خاصة',
        content: [
            { type: 'title', text: '1. الإعاقة الحركية (العجز عن الكتابة)' },
            { type: 'text', text: 'في حالة الإعاقة الحركية المرخص بها (إجراء 18):' },
            { type: 'list', items: [
                'تُخصَّص له قاعة مستقلة.',
                'يُعيَّن له أستاذ يكتب ما يمليه عليه المترشح.',
                'يُعيَّن أستاذان حارسان يملآن التصريح الشرفي (إجراء 21).',
                'الأستاذ المخصص يجب ألا يكون مختصاً في المادة الممتحَن فيها.',
            ]},
            { type: 'title', text: '2. الإعاقة البصرية (المكفوف)' },
            { type: 'text', text: 'في حالة الإعاقة البصرية المرخص بها (إجراء 19):' },
            { type: 'list', items: [
                'تُخصَّص له قاعة مستقلة.',
                'يُعيَّن له أستاذ يقرأ له الموضوع ويكتب ما يمليه.',
                'يُعيَّن أستاذان حارسان يملآن التصريح الشرفي.',
            ]},
            { type: 'danger', text: 'المكلف بكتابة وقراءة أجوبة المترشح يجب ألا يكون مختصاً في المادة الممتحَن فيها.' },
            { type: 'title', text: '3. وجود قريب بالمركز' },
            { type: 'text', text: 'كل العاملين بالمركز دون استثناء عليهم جميعاً أن يملؤوا تصريحاً شرفياً (إجراء 6) يُثبتون فيه أو ينفون عدم وجود أحد أقاربهم من بين المترشحين.' },
            { type: 'warning', text: 'لا يُسمح لمن كان له قريب بالعمل في ذلك المركز — يمكن تحويله للعمل في مركز آخر.' },
            { type: 'danger', text: 'في حالة إدلاء بتصريح كاذب حول عدم وجود مترشح قريب يتعرض صاحبه لإجراءات تأديبية ومتابعة قضائية.' },
        ]
    },
    {
        id: 'delivery',
        icon: 'fa-paper-plane',
        color: '#10b981',
        title: 'تسليم الوثائق وختام الامتحان',
        badge: 'التسليم',
        content: [
            { type: 'title', text: '📌 وثائق ترفق مع أظرفة أوراق الإجابات' },
            { type: 'list', items: [
                'محاضر فك الأختام لاختبارات الفترة أو اليوم.',
                'حافظات المواضيع التي تم فتحها بجزأيها العلوي والسفلي.',
                'مخططات جلوس المترشحين في القاعات.',
                'التقارير المتعلقة بالغش أو أي حادث إن وجد.',
                'محاضر سير الاختبارات (تُوضع داخل الأظرفة الخاصة بأوراق الإجابات).',
                'ظرف مختوم يحتوي على رخص الخروج (دورة المياه/العيادة) يُرسَل في آخر يوم.',
                'جدول إرسال الوثائق في نسختين — يحتفظ رئيس المركز بأحدهما بعد توقيعه (إجراء 12).',
                'ظرف خاص يحتوي على المواضيع الشاهدة في كل مادة.',
            ]},
            { type: 'info', text: 'يحتوي كل ظرف عودة أوراق الإجابات على أوراق لجنة التلميذ المتكونة من عشرين (20) مترشحاً مسجلاً (الحاضرين والغائبين).' },
            { type: 'info', text: 'تُسلَّم أظرفة أوراق الإجابات إلى مركز الحفظ بمديريات التربية بمرافقة أمنية.' },
        ]
    },
];

function renderProceduresGuide() {
    const searchVal = window._guideSearch || '';

    // Filter sections/items by search
    let visibleSections = GUIDE_SECTIONS;
    if (searchVal) {
        visibleSections = GUIDE_SECTIONS.filter(s =>
            s.title.includes(searchVal) ||
            s.content.some(c =>
                (c.text || '').includes(searchVal) ||
                ((c.items || []).some(i => i.includes(searchVal)))
            )
        );
    }

    function renderContent(items, search) {
        return items.map(item => {
            const highlight = (t) => search ? t.replace(new RegExp(search, 'g'), `<mark style="background:#fef08a;padding:0 2px;border-radius:3px;">$&</mark>`) : t;
            if (item.type === 'title') return `<div style="font-weight:bold;color:var(--primary-color);margin:14px 0 6px;font-size:14px;">${highlight(item.text)}</div>`;
            if (item.type === 'sub') return `<div style="font-weight:${item.bold?'bold':'normal'};margin:8px 0 4px;font-size:13px;">${highlight(item.text)}</div>`;
            if (item.type === 'text') return `<p style="margin:6px 0;font-size:13px;line-height:1.8;">${highlight(item.text)}</p>`;
            if (item.type === 'list') return `<ul style="margin:6px 0 10px;padding-right:20px;">${item.items.map(i => `<li style="margin:4px 0;font-size:13px;line-height:1.7;">${highlight(i)}</li>`).join('')}</ul>`;
            if (item.type === 'warning') return `<div style="background:#fef9c3;border-right:4px solid #f59e0b;padding:10px 14px;border-radius:6px;margin:8px 0;font-size:13px;"><i class="fa-solid fa-triangle-exclamation" style="color:#f59e0b;margin-left:6px;"></i>${highlight(item.text)}</div>`;
            if (item.type === 'danger') return `<div style="background:#fef2f2;border-right:4px solid #ef4444;padding:10px 14px;border-radius:6px;margin:8px 0;font-size:13px;"><i class="fa-solid fa-circle-xmark" style="color:#ef4444;margin-left:6px;"></i>${highlight(item.text)}</div>`;
            if (item.type === 'info') return `<div style="background:#eff6ff;border-right:4px solid #3b82f6;padding:10px 14px;border-radius:6px;margin:8px 0;font-size:13px;"><i class="fa-solid fa-circle-info" style="color:#3b82f6;margin-left:6px;"></i>${highlight(item.text)}</div>`;
            return '';
        }).join('');
    }

    const sectionsHtml = visibleSections.map((s, idx) => `
        <div class="glass-card" style="margin-bottom:12px;overflow:hidden;border-right:4px solid ${s.color};">
            <div onclick="toggleGuideSection('gs-${s.id}')" style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;padding:4px 0;user-select:none;">
                <div style="display:flex;align-items:center;gap:12px;">
                    <div style="width:40px;height:40px;border-radius:10px;background:${s.color}20;display:flex;align-items:center;justify-content:center;">
                        <i class="fa-solid ${s.icon}" style="color:${s.color};font-size:1.2rem;"></i>
                    </div>
                    <div>
                        <h3 style="margin:0;font-size:15px;">${s.title}</h3>
                        <span style="font-size:11px;background:${s.color}20;color:${s.color};padding:2px 8px;border-radius:20px;">${s.badge}</span>
                    </div>
                </div>
                <i class="fa-solid fa-chevron-down guide-chevron" id="chev-gs-${s.id}" style="color:var(--text-muted);transition:transform 0.3s;${searchVal ? 'transform:rotate(180deg)' : ''}"></i>
            </div>
            <div id="gs-${s.id}" style="display:${searchVal ? 'block' : 'none'};margin-top:16px;border-top:1px solid var(--glass-border);padding-top:16px;">
                ${renderContent(s.content, searchVal)}
            </div>
        </div>
    `).join('') || `<div class="glass-card" style="text-align:center;padding:40px;"><i class="fa-solid fa-search" style="font-size:2rem;color:var(--text-muted);margin-bottom:10px;display:block;"></i><p style="color:var(--text-muted);">لا توجد نتائج للبحث عن "<strong>${searchVal}</strong>"</p></div>`;

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1><i class="fa-solid fa-scroll"></i> دليل مركز الإجراء</h1>
                <div style="display:flex;gap:10px;">
                    <span class="badge badge-success" style="font-size:0.9rem;padding:8px 14px;">${GUIDE_SECTIONS.length} قسم</span>
                    <button class="btn btn-primary" onclick="printProceduresGuide()"><i class="fa-solid fa-print"></i> طباعة الدليل</button>
                </div>
            </div>

            <!-- Search Bar -->
            <div class="glass-card" style="margin-bottom:16px;display:flex;align-items:center;gap:12px;padding:14px 20px;">
                <i class="fa-solid fa-magnifying-glass" style="color:var(--primary-color);font-size:1.2rem;"></i>
                <input type="text" class="form-control" placeholder="ابحث في الدليل (تعيين، حراسة، غياب، غش، إعاقة...)" value="${searchVal}"
                    oninput="window._guideSearch=this.value; renderProceduresGuide();" style="flex:1;border:none;background:transparent;font-size:14px;outline:none;">
                ${searchVal ? `<button onclick="window._guideSearch=''; renderProceduresGuide();" style="background:none;border:none;color:var(--text-muted);cursor:pointer;"><i class="fa-solid fa-xmark"></i></button>` : ''}
            </div>

            <!-- Quick Nav -->
            ${!searchVal ? `
            <div class="glass-card" style="margin-bottom:16px;padding:12px 20px;">
                <div style="font-size:12px;color:var(--text-muted);margin-bottom:10px;">انتقال سريع:</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    ${GUIDE_SECTIONS.map(s => `
                        <button onclick="toggleGuideSection('gs-${s.id}', true); document.getElementById('gs-${s.id}').scrollIntoView({behavior:'smooth', block:'center'});"
                            style="background:${s.color}15;color:${s.color};border:1px solid ${s.color}40;padding:5px 12px;border-radius:20px;font-size:12px;cursor:pointer;font-family:inherit;">
                            <i class="fa-solid ${s.icon}"></i> ${s.badge}
                        </button>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            <!-- Sections -->
            ${sectionsHtml}
        </div>
    `;
}

window.toggleGuideSection = function(id, forceOpen) {
    const el = document.getElementById(id);
    const chevron = document.getElementById('chev-' + id);
    if (!el) return;
    const isOpen = el.style.display !== 'none';
    if (forceOpen) {
        el.style.display = 'block';
        if (chevron) chevron.style.transform = 'rotate(180deg)';
    } else {
        el.style.display = isOpen ? 'none' : 'block';
        if (chevron) chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    }
};

window.printProceduresGuide = function() {
    const printArea = document.getElementById('print-area');
    let html = `<div dir="rtl" style="font-family:'Arial',sans-serif;padding:20px;font-size:12px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 15px;">
            <div style="width: 100px; text-align: center;">
                <img src="./assets/logo.png" style="width: 80px; height: 80px; object-fit: contain;" onerror="this.style.display='none'">
            </div>
            <div style="text-align: center; flex: 1;">
                <div style="font-size:16px; font-weight:bold;">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                <div style="font-size:14px;">وزارة التربية الوطنية</div>
                <div style="font-size:13px;">الديوان الوطني للامتحانات والمسابقات</div>
                <div style="font-size:18px; font-weight:bold; margin-top:10px; border:2px solid #000; display:inline-block; padding:8px 30px;">دليل مركز الإجراء</div>
            </div>
            <div style="width: 100px;"></div>
        </div>`;

    GUIDE_SECTIONS.forEach(s => {
        html += `<div style="margin-bottom:20px;page-break-inside:avoid;">
            <div style="font-size:15px;font-weight:bold;background:#f0fdf4;border-right:4px solid #10b981;padding:8px 12px;margin-bottom:10px;">${s.title}</div>`;
        s.content.forEach(item => {
            if (item.type === 'title') html += `<div style="font-weight:bold;margin:8px 0 4px;font-size:13px;">${item.text}</div>`;
            else if (item.type === 'text' || item.type === 'sub') html += `<p style="margin:4px 0;font-size:12px;line-height:1.7;">${item.text}</p>`;
            else if (item.type === 'list') html += `<ul style="margin:4px 0;padding-right:18px;">${item.items.map(i => `<li style="margin:3px 0;font-size:12px;line-height:1.7;">${i}</li>`).join('')}</ul>`;
            else if (item.type === 'warning') html += `<div style="background:#fef9c3;border-right:3px solid #f59e0b;padding:6px 10px;margin:6px 0;font-size:12px;">⚠️ ${item.text}</div>`;
            else if (item.type === 'danger') html += `<div style="background:#fef2f2;border-right:3px solid #ef4444;padding:6px 10px;margin:6px 0;font-size:12px;">🛑 ${item.text}</div>`;
            else if (item.type === 'info') html += `<div style="background:#eff6ff;border-right:3px solid #3b82f6;padding:6px 10px;margin:6px 0;font-size:12px;">ℹ️ ${item.text}</div>`;
        });
        html += `</div>`;
    });
    html += `</div>`;
    printArea.innerHTML = html;
    window.print();
};

// ==============================================
// ROOMS - قسم إدارة القاعات
// ==============================================
// ==============================================
// SUBJECTS MANAGEMENT - تسيير المواد والجدول الزمني
// ==============================================
function renderSubjectsData() {
    const subjects = DB.get('subjects') || [];
    const center = DB.getCenterInfo();
    
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <div>
                    <h1><i class="fa-solid fa-book-open"></i> تسيير مواد الامتحان</h1>
                    <p style="color:var(--text-muted);">ضبط رزنامة الاختبارات لشهادة: ${center.examType || 'لم تحدد'}</p>
                </div>
                <div style="display:flex; gap:10px;">
                    <button class="btn btn-secondary" onclick="showPresetModal()"><i class="fa-solid fa-list-check"></i> تحميل نموذج جاهز</button>
                    <button class="btn btn-primary" onclick="openSubjectModal(null)"><i class="fa-solid fa-plus"></i> إضافة مادة جديدة</button>
                </div>
            </div>

            <div id="preset-modal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:1000; align-items:center; justify-content:center; backdrop-filter:blur(4px);">
                <div class="glass-card" style="max-width:400px; width:90%; padding:30px; text-align:center;">
                    <h3>اختر نموذج المواد</h3>
                    <p style="margin-bottom:20px; color:var(--text-muted); font-size:0.9rem;">تحميل النموذج سيضيف المواد الرسمية تلقائياً</p>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
                        <button class="btn btn-primary" onclick="loadSubjectPreset('bac_science')">بكالوريا - علوم</button>
                        <button class="btn btn-primary" onclick="loadSubjectPreset('bac_tech')">بكالوريا - تقني</button>
                        <button class="btn btn-primary" onclick="loadSubjectPreset('bac_arts')">بكالوريا - آداب</button>
                        <button class="btn btn-primary" onclick="loadSubjectPreset('bac_mgt')">بكالوريا - تسيير</button>
                        <button class="btn btn-primary" onclick="loadSubjectPreset('bac_lang')">بكالوريا - لغات</button>
                        <button class="btn btn-primary" style="background:var(--accent-color); color:white;" onclick="loadSubjectPreset('bem')">تعليم متوسط</button>
                    </div>
                    <div style="margin-top:20px; display:flex; gap:10px; justify-content:center;">
                        <button class="btn btn-secondary" onclick="document.getElementById('preset-modal').style.display='none'">إلغاء</button>
                    </div>
                </div>
            </div>

            <div class="glass-card">
                <table class="data-table">
                    <thead>
                        <tr>
                        <tr>
                            <th>المادة</th>
                            <th>اليوم</th>
                            <th>الفترة</th>
                            <th>التوقيت</th>
                            <th>المدة</th>
                            <th>إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${subjects.length ? subjects.sort((a,b) => (a.dayIndex || 0) - (b.dayIndex || 0) || (a.period === 'صباحاً' ? -1 : 1)).map(s => `
                            <tr>
                                <td><strong>${s.name}</strong></td>
                                <td>اليوم ${s.dayIndex || 1}</td>
                                <td><span class="badge ${s.period==='صباحاً'?'badge-success':'badge-warning'}">${s.period}</span></td>
                                <td>${s.startTime} إلى ${s.endTime}</td>
                                <td>${s.duration || '-'}</td>
                                <td>
                                    <button class="btn-icon" title="تعديل" onclick="openSubjectModal(${s.id})"><i class="fa-solid fa-pen-to-square"></i></button>
                                    <button class="btn-icon" style="color:#ef4444" title="حذف" onclick="deleteSubject(${s.id})"><i class="fa-solid fa-trash"></i></button>
                                </td>
                            </tr>
                        `).join('') : '<tr><td colspan="6" style="text-align:center; padding:30px; color:var(--text-muted);">لم يتم إضافة مواد بعد. يمكنك إضافة مواد البكالوريا أو المتوسط يدوياً.</td></tr>'}
                    </tbody>
                </table>
            </div>

            <!-- Modal -->
            <div id="subject-modal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:1000; align-items:center; justify-content:center; backdrop-filter:blur(4px);">
                <div class="glass-card" style="max-width:500px; width:90%; animation: fadeInUp 0.3s ease;">
                    <h3 id="modal-subj-title" style="margin-bottom:20px;">إضافة مادة</h3>
                    <form onsubmit="saveSubject(event)">
                        <input type="hidden" id="subj-id">
                        <div class="form-grid">
                            <div class="form-group" style="grid-column: 1 / -1;"><label>اسم المادة</label><input type="text" id="subj-name" class="form-control" placeholder="مثال: الرياضيات" required></div>
                            <div class="form-group"><label>ترتيب اليوم</label><input type="number" id="subj-day" class="form-control" min="1" value="1" required></div>
                            <div class="form-group"><label>الفترة</label>
                                <select id="subj-period" class="form-control">
                                    <option value="صباحاً">صباحاً</option>
                                    <option value="مساءً">مساءً</option>
                                </select>
                            </div>
                            <div class="form-group"><label>وقت البدء</label><input type="time" id="subj-start" class="form-control" required></div>
                            <div class="form-group"><label>وقت الانتهاء</label><input type="time" id="subj-end" class="form-control" required></div>
                            <div class="form-group" style="grid-column: 1 / -1;"><label>المدة (بالساعات والدقائق)</label><input type="text" id="subj-dur" class="form-control" placeholder="03 سا و 30 د"></div>
                        </div>
                        <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:30px;">
                            <button type="button" class="btn btn-secondary" onclick="closeSubjectModal()">إلغاء</button>
                            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> حفظ المادة</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

window.openSubjectModal = function(id) {
    document.getElementById('subject-modal').style.display = 'flex';
    document.getElementById('subj-id').value = '';
    document.getElementById('subj-name').value = '';
    document.getElementById('subj-start').value = '';
    document.getElementById('subj-end').value = '';
    document.getElementById('subj-dur').value = '';
    document.getElementById('modal-subj-title').textContent = 'إضافة مادة جديدة';

    if (id !== null) {
        const s = DB.get('subjects').find(x => x.id === id);
        if (s) {
            document.getElementById('modal-subj-title').textContent = 'تعديل المادة';
            document.getElementById('subj-id').value = s.id;
            document.getElementById('subj-name').value = s.name;
            document.getElementById('subj-day').value = s.dayIndex || 1;
            document.getElementById('subj-period').value = s.period;
            document.getElementById('subj-start').value = s.startTime;
            document.getElementById('subj-end').value = s.endTime;
            document.getElementById('subj-dur').value = s.duration || '';
        }
    }
}

window.closeSubjectModal = function() {
    document.getElementById('subject-modal').style.display = 'none';
}

window.saveSubject = function(e) {
    e.preventDefault();
    let subjects = DB.get('subjects') || [];
    const id = document.getElementById('subj-id').value;
    const name = document.getElementById('subj-name').value;
    const dayIndex = parseInt(document.getElementById('subj-day').value);
    const period = document.getElementById('subj-period').value;
    const startTime = document.getElementById('subj-start').value;
    const endTime = document.getElementById('subj-end').value;
    const duration = document.getElementById('subj-dur').value;

    const record = { id: id ? parseInt(id) : nextId(subjects), name, dayIndex, period, startTime, endTime, duration };

    if (id) {
        const idx = subjects.findIndex(s => s.id === parseInt(id));
        if (idx !== -1) subjects[idx] = record;
    } else {
        subjects.push(record);
    }

    DB.set('subjects', subjects);
    closeSubjectModal();
    renderSubjectsData();
}

window.deleteSubject = function(id) {
    if (!confirm('هل أنت متأكد من حذف هذه المادة من الجدول؟')) return;
    DB.set('subjects', (DB.get('subjects') || []).filter(s => s.id !== id));
    renderSubjectsData();
}

window.showPresetModal = function() {
    document.getElementById('preset-modal').style.display = 'flex';
}

window.loadSubjectPreset = function(type) {
    if (!SubjectPresets[type]) return;
    if (!confirm('سيتم إضافة مواد النموذج المختار إلى جدولك الحالي. هل ترغب في المتابعة؟')) return;
    
    let currentSubjects = DB.get('subjects') || [];
    const presets = SubjectPresets[type].map(p => ({ ...p, id: Date.now() + Math.random() }));
    
    DB.set('subjects', [...currentSubjects, ...presets]);
    document.getElementById('preset-modal').style.display = 'none';
    renderSubjectsData();
    alert('تم تحميل النموذج بنجاح!');
}

function renderRoomsData() {
    const rooms = DB.get('rooms');
    const students = DB.get('students');
    const center = DB.getCenterInfo();
    const totalStudents = students.length;
    const assignedStudents = students.filter(s => s.roomNumber).length;

    const roomRows = rooms.length > 0 ? rooms.map(r => {
        const roomStudents = students.filter(s => s.roomNumber == r.number);
        const pct = Math.round((roomStudents.length / (r.capacity || 20)) * 100);
        const pctColor = pct >= 100 ? '#ef4444' : pct >= 80 ? '#f59e0b' : '#10b981';
        return `<tr>
            <td><strong>قاعة ${r.number}</strong></td>
            <td>${r.committeeNumber || '-'}</td>
            <td>${r.floor || '-'}</td>
            <td>${r.capacity || 20}</td>
            <td>
                <div style="display:flex;align-items:center;gap:8px;">
                    <div style="flex:1;background:#e5e7eb;border-radius:10px;height:8px;">
                        <div style="width:${Math.min(pct,100)}%;background:${pctColor};height:8px;border-radius:10px;"></div>
                    </div>
                    <span style="color:${pctColor};font-weight:bold;font-size:13px;">${roomStudents.length}/${r.capacity||20}</span>
                </div>
            </td>
            <td>
                <button class="btn-icon" title="طباعة قائمة" onclick="printRoomList(${r.number})"><i class="fa-solid fa-print"></i></button>
                <button class="btn-icon" title="تعديل" onclick="openRoomModal(${r.id})"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn-icon" style="color:#ef4444" title="حذف" onclick="deleteRoom(${r.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>`;
    }).join('') : '<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--text-muted);">لا توجد قاعات — أضف قاعة جديدة</td></tr>';

    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <h1><i class="fa-solid fa-door-open"></i> إدارة القاعات</h1>
                <div style="display:flex;gap:10px;">
                    <button class="btn btn-secondary" onclick="autoAssignRooms()"><i class="fa-solid fa-wand-magic-sparkles"></i> توزيع تلقائي</button>
                    <button class="btn btn-primary" onclick="openRoomModal(null)"><i class="fa-solid fa-plus"></i> إضافة قاعة</button>
                </div>
            </div>
            <div class="stats-grid" style="margin-bottom:15px;">
                <div class="stat-card"><div class="stat-icon" style="background:#10b98120;"><i class="fa-solid fa-door-open" style="color:#10b981;"></i></div><div class="stat-details"><h4>عدد القاعات</h4><h2>${rooms.length}</h2></div></div>
                <div class="stat-card"><div class="stat-icon" style="background:#3b82f620;"><i class="fa-solid fa-users" style="color:#3b82f6;"></i></div><div class="stat-details"><h4>إجمالي المترشحين</h4><h2>${totalStudents}</h2></div></div>
                <div class="stat-card"><div class="stat-icon" style="background:#8b5cf620;"><i class="fa-solid fa-check-circle" style="color:#8b5cf6;"></i></div><div class="stat-details"><h4>موزَّعون</h4><h2>${assignedStudents}</h2></div></div>
                <div class="stat-card"><div class="stat-icon" style="background:#f59e0b20;"><i class="fa-solid fa-circle-minus" style="color:#f59e0b;"></i></div><div class="stat-details"><h4>غير موزَّعين</h4><h2>${totalStudents - assignedStudents}</h2></div></div>
            </div>
            <div class="glass-card" style="margin-bottom:15px;">
                <h3 style="margin-bottom:15px;"><i class="fa-solid fa-table-list"></i> قائمة القاعات</h3>
                <div style="overflow-x:auto;">
                    <table class="data-table">
                        <thead><tr><th>رقم القاعة</th><th>رقم اللجنة</th><th>الطابق/الموقع</th><th>السعة</th><th>الإشغال</th><th>إجراءات</th></tr></thead>
                        <tbody>${roomRows}</tbody>
                    </table>
                </div>
            </div>
            ${rooms.length > 0 ? `
            <div class="glass-card">
                <h3 style="margin-bottom:12px;"><i class="fa-solid fa-print"></i> طباعة قوائم المترشحين</h3>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
                    ${rooms.map(r => `<button class="btn" style="padding:8px 14px;font-size:13px;" onclick="printRoomList(${r.number})"><i class="fa-solid fa-print"></i> قاعة ${r.number}</button>`).join('')}
                </div>
                <button class="btn btn-primary" onclick="printAllRoomLists()"><i class="fa-solid fa-print"></i> طباعة جميع القوائم</button>
            </div>` : ''}
            <div id="room-modal" style="display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:1000;align-items:center;justify-content:center;">
                <div class="glass-card" style="max-width:500px;width:90%;margin:0 auto;">
                    <h3 id="modal-room-title" style="margin-bottom:20px;">إضافة قاعة</h3>
                    <form onsubmit="saveRoom(event)">
                        <input type="hidden" id="r-id">
                        <div class="form-grid">
                            <div class="form-group"><label>رقم القاعة *</label><input type="number" class="form-control" id="r-number" min="1" required></div>
                            <div class="form-group"><label>رقم اللجنة</label><input type="text" class="form-control" id="r-committee"></div>
                            <div class="form-group"><label>الطابق/الموقع</label><input type="text" class="form-control" id="r-floor" placeholder="الطابق الأرضي"></div>
                            <div class="form-group"><label>السعة</label><input type="number" class="form-control" id="r-capacity" value="20" min="1" max="30"></div>
                        </div>
                        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;">
                            <button type="button" class="btn btn-secondary" onclick="closeRoomModal()">إلغاء</button>
                            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> حفظ</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

window.openRoomModal = function(id) {
    document.getElementById('room-modal').style.display = 'flex';
    ['r-id','r-number','r-committee','r-floor'].forEach(f => { const el = document.getElementById(f); if(el) el.value = ''; });
    document.getElementById('r-capacity').value = '20';
    document.getElementById('modal-room-title').textContent = 'إضافة قاعة';
    if (id !== null) {
        const r = DB.get('rooms').find(x => x.id === id);
        if (r) {
            document.getElementById('modal-room-title').textContent = 'تعديل القاعة';
            document.getElementById('r-id').value = r.id;
            document.getElementById('r-number').value = r.number;
            document.getElementById('r-committee').value = r.committeeNumber || '';
            document.getElementById('r-floor').value = r.floor || '';
            document.getElementById('r-capacity').value = r.capacity || 20;
        }
    }
};
window.closeRoomModal = function() { document.getElementById('room-modal').style.display = 'none'; };
window.saveRoom = function(e) {
    e.preventDefault();
    let rooms = DB.get('rooms');
    const id = document.getElementById('r-id').value;
    const record = {
        id: id ? parseInt(id) : nextId(rooms),
        number: parseInt(document.getElementById('r-number').value),
        committeeNumber: document.getElementById('r-committee').value,
        floor: document.getElementById('r-floor').value,
        capacity: parseInt(document.getElementById('r-capacity').value) || 20,
    };
    if (id) { const idx = rooms.findIndex(x => x.id === parseInt(id)); if(idx !== -1) rooms[idx] = record; }
    else rooms.push(record);
    rooms.sort((a,b) => a.number - b.number);
    DB.set('rooms', rooms);
    closeRoomModal();
    renderRoomsData();
};
window.deleteRoom = function(id) {
    if (!confirm('حذف هذه القاعة؟')) return;
    DB.set('rooms', DB.get('rooms').filter(r => r.id !== id));
    renderRoomsData();
};
window.autoAssignRooms = function() {
    const rooms = DB.get('rooms');
    if (!rooms.length) { alert('أضف قاعات أولاً'); return; }
    const students = DB.get('students');
    students.sort((a,b) => (a.regNum || a.regNumber || '').localeCompare(b.regNum || b.regNumber || ''));
    let ri = 0, cnt = 0;
    students.forEach(s => {
        if (cnt >= (rooms[ri].capacity||20) && ri < rooms.length-1) { ri++; cnt = 0; }
        s.room = rooms[ri].number.toString();
        s.roomNumber = rooms[ri].number.toString(); // Keep both for safety
        s.committeeNumber = rooms[ri].committeeNumber || '';
        cnt++;
    });
    DB.set('students', students);
    renderRoomsData();
    alert('تم توزيع المترشحين على القاعات بنجاح!');
};
window.printRoomList = function(roomNumber) {
    const rooms = DB.get('rooms');
    const students = DB.get('students');
    const center = DB.getCenterInfo();
    const room = rooms.find(r => r.number == roomNumber) || { number: roomNumber, committeeNumber: '', capacity: 20 };
    const roomStudents = students.filter(s => (s.room == roomNumber || s.roomNumber == roomNumber)).sort((a,b) => (a.regNum || a.regNumber || '').localeCompare(b.regNum || b.regNumber || ''));
    const printArea = document.getElementById('print-area');
    const logo = `<img src="./assets/logo.png" onerror="this.style.display='none'" style="width:70px;height:70px;object-fit:contain;">`;
    let rows = roomStudents.map((s, idx) => `<tr><td style="border:1px solid #000;padding:5px;text-align:center;">${String(idx+1).padStart(2,'0')}</td><td style="border:1px solid #000;padding:5px;text-align:center;">${s.regNum || s.regNumber || ''}</td><td style="border:1px solid #000;padding:5px;">${s.lastName||''} ${s.firstName||''}</td><td style="border:1px solid #000;height:30px;"></td></tr>`).join('');
    for (let i = roomStudents.length; i < (room.capacity||20); i++) { rows += `<tr><td style="border:1px solid #000;height:28px;text-align:center;">${String(i+1).padStart(2,'0')}</td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>`; }
    const html = `<div dir="rtl" style="font-family:'Arial',sans-serif;padding:20px;font-size:12px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 8px;">
            <div style="width: 75px; text-align: center;">
                <img src="./assets/logo.png" style="width: 60px; height: 60px; object-fit: contain;" onerror="this.style.display='none'">
            </div>
            <div style="text-align: center; flex: 1;">
                <div style="font-size:13px; font-weight:bold;">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                <div style="font-size:12px;">وزارة التربية الوطنية</div>
            </div>
            <div style="width: 75px;"></div>
        </div>
        <div style="text-align:left;font-size:11px;margin-bottom:6px;">الديوان الوطني للامتحانات و المسابقات</div>
        <div style="text-align:center;margin:10px 0;"><strong style="border:2px solid #000;padding:5px 25px;font-size:16px;">قائمة المترشحين</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><span>مركز الإجراء: <strong>${center.name||''}</strong></span><span>رمز المركز: <strong style="border:1px solid #000;padding:1px 8px;">${center.code||''}</strong></span><span>الولاية: <strong>${center.wilaya||''}</strong></span></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><span>شهادة البكالوريا</span><span>الشعبة (*): <strong>${center.stream||''}</strong></span><span>الدورة: <strong>${center.session||''}</strong></span></div>
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:bold;margin-bottom:12px;"><span>رقم القاعة: <strong style="border:1px solid #000;padding:2px 15px;">${roomNumber}</strong></span><span>رقم اللجنة: <strong style="border:1px solid #000;padding:2px 15px;">${room.committeeNumber||''}</strong></span></div>
        <table style="width:100%;border-collapse:collapse;text-align:center;font-size:12px;">
            <thead><tr style="background:#f3f4f6;"><th style="border:1px solid #000;padding:5px;">الترتيب</th><th style="border:1px solid #000;padding:5px;">رقم التسجيل</th><th style="border:1px solid #000;padding:5px;">اللقب و الاسم</th><th style="border:1px solid #000;padding:5px;">ملاحظة</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>
    </div>`;
    printArea.innerHTML = html;
    window.print();
};
window.printAllRoomLists = function() {
    const rooms = DB.get('rooms');
    const students = DB.get('students');
    const center = DB.getCenterInfo();
    const printArea = document.getElementById('print-area');
    const logo = `<img src="./assets/logo.png" onerror="this.style.display='none'" style="width:65px;height:65px;object-fit:contain;">`;
    const pages = rooms.map(room => {
        const rs = students.filter(s => s.roomNumber == room.number).sort((a,b) => (a.regNumber||'').localeCompare(b.regNumber||''));
        let rows = rs.map((s,i) => `<tr><td style="border:1px solid #000;padding:4px;text-align:center;">${String(i+1).padStart(2,'0')}</td><td style="border:1px solid #000;padding:4px;text-align:center;">${s.regNumber||''}</td><td style="border:1px solid #000;padding:4px;">${s.lastName||''} ${s.firstName||''}</td><td style="border:1px solid #000;height:27px;"></td></tr>`).join('');
        for (let i = rs.length; i < (room.capacity||20); i++) { rows += `<tr><td style="border:1px solid #000;height:27px;text-align:center;">${String(i+1).padStart(2,'0')}</td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td><td style="border:1px solid #000;"></td></tr>`; }
        return `<div style="page-break-after:always;font-family:'Arial',sans-serif;padding:18px;font-size:11px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <div style="width: 80px; text-align: center;">
                <img src="./assets/logo.png" style="width: 60px; height: 60px; object-fit: contain;" onerror="this.style.display='none'">
            </div>
            <div style="text-align: center; flex: 1;">
                <div style="font-size:13px; font-weight:bold;">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                <div style="font-size:12px;">وزارة التربية الوطنية</div>
            </div>
            <div style="width: 80px;"></div>
        </div>
            <div style="text-align:left;font-size:10px;margin-bottom:4px;">الديوان الوطني للامتحانات و المسابقات</div>
            <div style="text-align:center;margin:8px 0;"><strong style="border:2px solid #000;padding:4px 20px;font-size:14px;">قائمة المترشحين</strong></div>
            <div style="display:flex;justify-content:space-between;font-size:10px;margin-bottom:3px;"><span>مركز الإجراء: <strong>${center.name||''}</strong></span><span>رمز المركز: <strong style="border:1px solid #000;padding:1px 6px;">${center.code||''}</strong></span><span>الولاية: <strong>${center.wilaya||''}</strong></span></div>
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:bold;margin-bottom:8px;"><span>رقم القاعة: <strong style="border:1px solid #000;padding:1px 12px;">${room.number}</strong></span><span>رقم اللجنة: <strong style="border:1px solid #000;padding:1px 12px;">${room.committeeNumber||''}</strong></span><span>الدورة: <strong>${center.session||''}</strong></span></div>
            <table style="width:100%;border-collapse:collapse;text-align:center;font-size:11px;"><thead><tr style="background:#f3f4f6;"><th style="border:1px solid #000;padding:4px;">الترتيب</th><th style="border:1px solid #000;padding:4px;">رقم التسجيل</th><th style="border:1px solid #000;padding:4px;">اللقب و الاسم</th><th style="border:1px solid #000;padding:4px;">ملاحظة</th></tr></thead><tbody>${rows}</tbody></table>
        </div>`;
    }).join('');
    printArea.innerHTML = `<div dir="rtl">${pages}</div>`;
    window.print();
};


window.addStudentAbsence = function() {
    const reg = document.getElementById('abs-reg').value.trim();
    if (!reg) return;
    if (!window._currentSubjId) { alert('يرجى اختيار مادة أولاً'); return; }
    
    let absData = DB.get(`absences_${window._currentSubjId}`) || { students: [], teachers: [] };
    if (!absData.students.includes(reg)) {
        absData.students.push(reg);
        DB.set(`absences_${window._currentSubjId}`, absData);
        renderAbsences();
    }
    document.getElementById('abs-reg').value = '';
};

window.addTeacherAbsence = function() {
    const id = parseInt(document.getElementById('abs-teacher-select').value);
    if (!id) return;
    if (!window._currentSubjId) { alert('يرجى اختيار مادة أولاً'); return; }
    
    let absData = DB.get(`absences_${window._currentSubjId}`) || { students: [], teachers: [] };
    if (!absData.teachers.includes(id)) {
        absData.teachers.push(id);
        DB.set(`absences_${window._currentSubjId}`, absData);
        renderAbsences();
    }
};

window.toggleStudentAbsence = function(regNumber) {
    if (!window._currentSubjId) return;
    let absData = DB.get(`absences_${window._currentSubjId}`) || { students: [], teachers: [] };
    
    if (absData.students.includes(regNumber)) {
        absData.students = absData.students.filter(r => r !== regNumber);
    } else {
        absData.students.push(regNumber);
    }
    
    DB.set(`absences_${window._currentSubjId}`, absData);
    renderAbsences();
};

window.toggleTeacherAbsence = function(id) {
    if (!window._currentSubjId) return;
    let absData = DB.get(`absences_${window._currentSubjId}`) || { students: [], teachers: [] };
    
    if (absData.teachers.includes(id)) {
        absData.teachers = absData.teachers.filter(t => t !== id);
    } else {
        absData.teachers.push(id);
    }
    
    DB.set(`absences_${window._currentSubjId}`, absData);
    renderAbsences();
};

window.deleteStudentAbs = function(reg) {
    toggleStudentAbsence(reg);
};

window.deleteTeacherAbs = function(id) {
    toggleTeacherAbsence(id);
};
window.printAbsenceReport = function(type) {
    const teachers = DB.get('teachers');
    const students = DB.get('students');
    const subjects = DB.get('subjects') || [];
    const currentSubj = subjects.find(s => s.id == window._currentSubjId) || { name: 'امتحان عام' };
    const abs = DB.get(`absences_${window._currentSubjId}`) || { students:[], teachers:[] };
    const center = DB.getCenterInfo();
    const today = new Date().toLocaleDateString('ar-DZ');
    const printArea = document.getElementById('print-area');
    
    let rows = '', title = '', count = 0;
    if (type === 'students') {
        const absent = students.filter(s => abs.students.includes(s.regNum || s.regNumber));
        count = absent.length; 
        title = `كشف غيابات المترشحين - مادة: ${currentSubj.name}`;
        rows = absent.map((s,i) => `<tr><td style="border:1px solid #000;padding:5px;text-align:center;">${i+1}</td><td style="border:1px solid #000;padding:5px;text-align:center;">${s.regNum || s.regNumber || ''}</td><td style="border:1px solid #000;padding:5px;">${s.lastName||''} ${s.firstName||''}</td><td style="border:1px solid #000;padding:5px;text-align:center;">قاعة ${s.room || s.roomNumber || '-'}</td><td style="border:1px solid #000;height:30px;"></td></tr>`).join('');
    } else {
        const absentList = teachers.filter(t => abs.teachers.includes(t.id));
        count = absentList.length; 
        title = `كشف غيابات الحراس - مادة: ${currentSubj.name}`;
        rows = absentList.map((t,i) => `<tr><td style="border:1px solid #000;padding:5px;text-align:center;">${i+1}</td><td style="border:1px solid #000;padding:5px;">${t.lastName||''} ${t.firstName||''}</td><td style="border:1px solid #000;padding:5px;">${t.rank||''}</td><td style="border:1px solid #000;padding:5px;">${t.institution||''}</td><td style="border:1px solid #000;height:30px;"></td></tr>`).join('');
    }
    const html = `<div dir="rtl" style="font-family:'Arial',sans-serif;padding:20px;font-size:12px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <div style="width: 70px; text-align: center;">
                <img src="./assets/logo.png" style="width: 55px; height: 55px; object-fit: contain;" onerror="this.style.display='none'">
            </div>
            <div style="text-align: center; flex: 1;">
                <div style="font-size:13px; font-weight:bold;">\u0627\u0644\u062c\u0645\u0647\u0648\u0631\u064a\u0629 \u0627\u0644\u062c\u0632\u0627\u0626\u0631\u064a\u0629 \u0627\u0644\u062f\u064a\u0645\u0642\u0631\u0627\u0637\u064a\u0629 \u0627\u0644\u0634\u0639\u0628\u064a\u0629 \u2014 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062a\u0631\u0628\u064a\u0629 \u0627\u0644\u0648\u0637\u0646\u064a\u0629</div>
            </div>
            <div style="width: 70px;"></div>
        </div>
        <div style="text-align:center;margin:10px 0;"><strong style="border:2px solid #000;padding:5px 20px;font-size:14px;">${title}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:10px;"><span>\u0627\u0644\u0645\u0631\u0643\u0632: <strong>${center.name||''}</strong></span><span>\u0627\u0644\u062a\u0627\u0631\u064a\u062e: <strong>${today}</strong></span><span>\u0639\u062f\u062f \u0627\u0644\u063a\u0627\u0626\u0628\u064a\u0646: <strong>${count}</strong></span></div>
        <table style="width:100%;border-collapse:collapse;text-align:center;font-size:12px;">
            <thead><tr style="background:#f3f4f6;"><th style="border:1px solid #000;padding:5px;">#</th>${type==='students'?'<th style="border:1px solid #000;padding:5px;">\u0631\u0642\u0645 \u0627\u0644\u062a\u0633\u062c\u064a\u0644</th>':''}<th style="border:1px solid #000;padding:5px;">\u0627\u0644\u0644\u0642\u0628 \u0648\u0627\u0644\u0627\u0633\u0645</th><th style="border:1px solid #000;padding:5px;">${type==='students'?'\u0627\u0644\u0642\u0627\u0639\u0629':'\u0627\u0644\u0631\u062a\u0628\u0629'}</th><th style="border:1px solid #000;padding:5px;">${type==='students'?'\u0627\u0644\u0644\u062c\u0646\u0629':'\u0627\u0644\u0645\u0624\u0633\u0633\u0629'}</th><th style="border:1px solid #000;padding:5px;">\u0645\u0644\u0627\u062d\u0638\u0629</th></tr></thead>
            <tbody>${rows || '<tr><td colspan="5" style="padding:15px;border:1px solid #000;">\u0644\u0627 \u062a\u0648\u062c\u062f \u063a\u064a\u0627\u0628\u0627\u062a</td></tr>'}</tbody>
        </table>
        <div style="margin-top:20px;text-align:left;">\u0631\u0626\u064a\u0633(\u0629) \u0627\u0644\u0645\u0631\u0643\u0632<br><br><br></div>
    </div>`;
    printArea.innerHTML = html;
    window.print();
};

// ==============================================
// NOTICES / POSTERS - قصاصات المركز
// ==============================================
function renderNotices() {
    const noticeTypes = [
        { id:'cheat', emoji:'🚫', title:'\u0645\u0646\u0639 \u0627\u0644\u063a\u0634!', color:'#ef4444', desc:'\u0645\u0644\u0635\u0642 \u062a\u062d\u0630\u064a\u0631\u064a \u064a\u064f\u0639\u0644\u064e\u0651\u0642 \u062f\u0627\u062e\u0644 \u0642\u0627\u0639\u0627\u062a \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646'},
        { id:'smoke', emoji:'🚭', title:'\u0645\u0646\u0639 \u0627\u0644\u062a\u062f\u062e\u064a\u0646', color:'#f59e0b', desc:'\u0645\u0644\u0635\u0642 \u0644\u0645\u0646\u0639 \u0627\u0644\u062a\u062f\u062e\u064a\u0646 \u0641\u064a \u0627\u0644\u0642\u0627\u0639\u0627\u062a \u0648\u0627\u0644\u0623\u0631\u0648\u0642\u0629'},
        { id:'phone', emoji:'📵', title:'\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0647\u0627\u062a\u0641 \u0627\u0644\u0646\u0642\u0627\u0644', color:'#8b5cf6', desc:'\u062d\u0638\u0631 \u0627\u0644\u0647\u0627\u062a\u0641 \u0627\u0644\u0646\u0642\u0627\u0644 \u062f\u0627\u062e\u0644 \u0627\u0644\u0645\u0631\u0643\u0632'},
        { id:'arrows', emoji:'➡️', title:'\u062a\u0648\u062c\u064a\u0647 \u0627\u0644\u0645\u062a\u0631\u0634\u062d\u064a\u0646', color:'#10b981', desc:'\u0623\u0633\u0647\u0645 \u062a\u0648\u062c\u064a\u0647\u064a\u0629 \u0646\u062d\u0648 \u0627\u0644\u0642\u0627\u0639\u0627\u062a'},
        { id:'noaccess', emoji:'⛔', title:'\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062f\u062e\u0648\u0644', color:'#dc2626', desc:'\u0645\u0644\u0635\u0642 \u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u063a\u0631\u0641 \u0627\u0644\u0645\u063a\u0644\u0642\u0629'},
        { id:'silence', emoji:'🤫', title:'\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u062c\u0627\u0631\u064a\u0629', color:'#3b82f6', desc:'\u0644\u0644\u0628\u0627\u0628 \u0627\u0644\u062e\u0627\u0631\u062c\u064a \u0644\u0644\u0645\u0631\u0643\u0632'},
        { id:'bags', emoji:'🎒', title:'\u0625\u064a\u062f\u0627\u0639 \u0627\u0644\u0623\u063a\u0631\u0627\u0636', color:'#06b6d4', desc:'\u0645\u0644\u0635\u0642 \u0639\u0646\u062f \u0645\u062f\u062e\u0644 \u0627\u0644\u0645\u0631\u0643\u0632'},
        { id:'all', emoji:'🖨️', title:'\u0637\u0628\u0627\u0639\u0629 \u0627\u0644\u062c\u0645\u064a\u0639', color:'#10b981', desc:'\u0637\u0628\u0639 \u062c\u0645\u064a\u0639 \u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062a \u062f\u0641\u0639\u0629 \u0648\u0627\u062d\u062f\u0629'},
    ];
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header"><h1><i class="fa-solid fa-signs-post"></i> \u0642\u0635\u0627\u0635\u0627\u062a \u0627\u0644\u0645\u0631\u0643\u0632 \u2014 \u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062a \u0627\u0644\u0631\u0633\u0645\u064a\u0629</h1></div>
            <p style="color:var(--text-muted);margin-bottom:20px;font-size:13px;">\u0627\u0637\u0628\u0639 \u0647\u0630\u0647 \u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062a \u0648\u0639\u0644\u0651\u0642\u0647\u0627 \u0639\u0644\u0649 \u062c\u062f\u0631\u0627\u0646 \u0627\u0644\u0642\u0627\u0639\u0627\u062a \u0648\u0627\u0644\u0623\u0631\u0648\u0642\u0629.</p>
            <div class="form-grid">
                ${noticeTypes.map(n => `
                    <div class="glass-card" style="text-align:center;border-right:4px solid ${n.color};display:flex;flex-direction:column;gap:10px;align-items:center;padding:20px;">
                        <div style="font-size:3rem;">${n.emoji}</div>
                        <strong style="font-size:15px;">${n.title}</strong>
                        <p style="color:var(--text-muted);font-size:12px;margin:0;">${n.desc}</p>
                        <button class="btn btn-primary" onclick="printNotice('${n.id}')"><i class="fa-solid fa-print"></i> \u0637\u0628\u0627\u0639\u0629</button>
                    </div>`).join('')}
            </div>
        </div>`;
}

window.printNotice = function(type) {
    const printArea = document.getElementById('print-area');
    const center = DB.getCenterInfo();
    const makePoster = (emoji, title, subtitle, color, body) => `
        <div dir="rtl" style="font-family:'Arial',sans-serif;width:100%;min-height:240mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px;box-sizing:border-box;">
            <div style="position: absolute; top: 30px; left: 30px; width: 80px;"><img src="./assets/logo.png" style="width: 100%;" onerror="this.style.display='none'"></div>
            <div style="font-size:130px;line-height:1;margin-bottom:20px;">${emoji}</div>
            <div style="font-size:54px;font-weight:900;color:${color};border:6px solid ${color};padding:15px 40px;border-radius:12px;margin-bottom:15px;">${title}</div>
            <div style="font-size:28px;color:#555;margin-bottom:20px;">${subtitle}</div>
            <div style="font-size:20px;color:#333;max-width:650px;line-height:2;">${body}</div>
            <div style="margin-top:40px;font-size:16px;color:#999;border-top:1px solid #eee;padding-top:15px;">${center.name||''} — ${center.wilaya||''}</div>
        </div>`;
    const notices = {
        cheat: makePoster('🚫','\u0645\u0646\u0639 \u0627\u0644\u063a\u0634!','INTERDICTION DE TRICHER','#ef4444','\u064a\u064f\u0645\u0646\u0639 \u0645\u0646\u0639\u0627\u064b \u0628\u0627\u062a\u0627\u064b \u0623\u064a \u0645\u062d\u0627\u0648\u0644\u0629 \u063a\u0634.<br>\u0643\u0644 \u0645\u062e\u0627\u0644\u0641\u0629 \u062a\u0639\u0631\u0636 \u0635\u0627\u062d\u0628\u0647\u0627 \u0644\u0644\u0625\u0642\u0635\u0627\u0621 \u0627\u0644\u0641\u0648\u0631\u064a \u0648\u0627\u0644\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0642\u0636\u0627\u0626\u064a\u0629<br>\u0637\u0628\u0642\u0627\u064b \u0644\u0644\u0642\u0627\u0646\u0648\u0646 \u0631\u0642\u0645 06-20.'),
        smoke: makePoster('🚭','\u0645\u0646\u0639 \u0627\u0644\u062a\u062f\u062e\u064a\u0646','INTERDICTION DE FUMER','#f59e0b','\u064a\u064f\u0645\u0646\u0639 \u0627\u0644\u062a\u062f\u062e\u064a\u0646 \u0645\u0646\u0639\u0627\u064b \u0628\u0627\u062a\u0627\u064b<br>\u062f\u0627\u062e\u0644 \u0627\u0644\u0645\u0631\u0643\u0632 \u2014 \u0641\u064a \u0627\u0644\u0642\u0627\u0639\u0627\u062a \u0648\u0627\u0644\u0623\u0631\u0648\u0642\u0629 \u0648\u062c\u0645\u064a\u0639 \u0627\u0644\u0645\u0631\u0627\u0641\u0642.'),
        phone: makePoster('📵','\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0647\u0627\u062a\u0641 \u0627\u0644\u0646\u0642\u0627\u0644','TÉLÉPHONES INTERDITS','#8b5cf6','\u064a\u064f\u0645\u0646\u0639 \u0625\u062d\u0636\u0627\u0631 \u0648\u0627\u0633\u062a\u0639\u0645\u0627\u0644 \u0627\u0644\u0647\u0627\u062a\u0641 \u0627\u0644\u0646\u0642\u0627\u0644 \u062f\u0627\u062e\u0644 \u0627\u0644\u0645\u0631\u0643\u0632<br>\u0639\u0644\u0649 \u062c\u0645\u064a\u0639 \u0627\u0644\u0639\u0627\u0645\u0644\u064a\u0646 \u0648\u0627\u0644\u0645\u062a\u0631\u0634\u062d\u064a\u0646 \u062f\u0648\u0646 \u0627\u0633\u062a\u062b\u0646\u0627\u0621.'),
        arrows: `<div dir="rtl" style="font-family:'Arial',sans-serif;padding:40px;text-align:center;min-height:240mm;"><div style="font-size:36px;font-weight:bold;margin-bottom:30px;">\u062a\u0648\u062c\u064a\u0647\u0627\u062a \u0627\u0644\u0645\u062a\u0631\u0634\u062d\u064a\u0646</div>${['','','',''].map((_,i)=>`<div style="display:flex;align-items:center;gap:20px;margin:25px 0;padding:20px 30px;border:2px dashed #ccc;border-radius:10px;"><div style="font-size:70px;">➡️</div><div><div style="font-size:28px;font-weight:bold;">\u0642\u0627\u0639\u0629 \u0631\u0642\u0645: ___</div><div style="font-size:22px;color:#555;">\u0644\u062c\u0646\u0629: _______</div></div></div>`).join('')}</div>`,
        noaccess: makePoster('⛔','\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062f\u062e\u0648\u0644','ACCÈS INTERDIT','#dc2626','\u0647\u0630\u0627 \u0627\u0644\u0645\u0643\u0627\u0646 \u0645\u062e\u0635\u0635 \u0644\u0631\u0626\u064a\u0633 \u0627\u0644\u0645\u0631\u0643\u0632 \u0641\u0642\u0637.<br>\u064a\u064f\u0645\u0646\u0639 \u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u062f\u0648\u0646 \u0625\u0630\u0646 \u0645\u0633\u0628\u0642.'),
        silence: makePoster('🤫','\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u062c\u0627\u0631\u064a\u0629','EXAMENS EN COURS','#3b82f6','\u0627\u0644\u0631\u062c\u0627\u0621 \u0627\u0644\u0645\u062d\u0627\u0641\u0638\u0629 \u0639\u0644\u0649 \u0627\u0644\u0647\u062f\u0648\u0621 \u0627\u0644\u062a\u0627\u0645.<br>\u064a\u064f\u0645\u0646\u0639 \u0625\u0632\u0639\u0627\u062c \u0627\u0644\u0645\u062a\u0631\u0634\u062d\u064a\u0646 \u0623\u062b\u0646\u0627\u0621 \u0627\u0644\u0627\u062e\u062a\u0628\u0627\u0631\u0627\u062a.'),
        bags: makePoster('🎒','\u0625\u064a\u062f\u0639 \u0623\u063a\u0631\u0627\u0636\u0643 \u0647\u0646\u0627','DÉPOSEZ VOS AFFAIRES ICI','#06b6d4','\u0636\u0639 \u0647\u0646\u0627: \u0627\u0644\u062d\u0642\u064a\u0628\u0629 · \u0627\u0644\u0647\u0627\u062a\u0641 \u0627\u0644\u0646\u0642\u0627\u0644 · \u0627\u0644\u0643\u062a\u0628 \u0648\u0627\u0644\u0643\u0631\u0627\u0631\u064a\u0633<br>\u064a\u064f\u0645\u0646\u0639 \u0625\u062f\u062e\u0627\u0644\u0647\u0627 \u0625\u0644\u0649 \u0642\u0627\u0639\u0627\u062a \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646.'),
    };
    if (type === 'all') {
        printArea.innerHTML = Object.entries(notices).map(([k,v]) => `<div style="page-break-after:always;">${v}</div>`).join('');
    } else {
        printArea.innerHTML = notices[type] || notices['cheat'];
    }
    window.print();
};

window.clearAllData = function() {
    if (!confirm('تحذير: سيتم حذف كافة البيانات المسجلة نهائياً (مترشحين، مؤطرين، غيابات...). هل أنت متأكد؟')) return;
    const keys = Object.keys(localStorage).filter(k => k.startsWith('amanati_') && k !== 'amanati_isLoggedIn' && k !== 'amanati_currentUser' && k !== 'amanati_accounts');
    keys.forEach(k => localStorage.removeItem(k));
    alert('تم مسح كافة البيانات بنجاح.');
    location.reload();
}

window.generateDemoData = function() {
    if (!confirm('سيتم استبدال البيانات الحالية ببيانات تجريبية (100 مترشح). هل ترغب في المواصلة؟')) return;
    
    const rooms = [];
    for(let i=1; i<=5; i++) rooms.push({ id: i, number: i, capacity: 20 });
    DB.set('rooms', rooms);

    const familyNames = ['حميدي', 'بشير', 'منصور', 'عباس', 'قاسم', 'سعيد', 'علي', 'عثمان', 'عمر', 'إبراهيم'];
    const firstNames = ['أحمد', 'محمد', 'سارة', 'ليلى', 'ياسين', 'زينب', 'يوسف', 'مريم', 'خالد', 'فاطمة'];
    const students = [];
    for(let i=1; i<=100; i++) {
        const roomNum = Math.ceil(i/20);
        students.push({
            id: i,
            regNumber: (20260000 + i).toString(),
            firstName: firstNames[Math.floor(Math.random()*10)],
            lastName: familyNames[Math.floor(Math.random()*10)],
            birthDate: '2005-01-01',
            birthPlace: 'الجزائر',
            roomNumber: roomNum.toString(),
            specialty: 'مسابقة توظيف 2026'
        });
    }
    DB.set('students', students);

    const teachers = [];
    for(let i=1; i<=20; i++) {
        teachers.push({
            id: i,
            firstName: firstNames[Math.floor(Math.random()*10)],
            lastName: familyNames[Math.floor(Math.random()*10)],
            rank: 'أستاذ تعليم ثانوي',
            institution: 'ثانوية التجربة',
            phone: '0661223344'
        });
    }
    DB.set('teachers', teachers);

    const subjects = [
        { id: 101, name: 'الثقافة العامة', dayIndex: 1, period: 'صباحاً', startTime: '08:30', endTime: '11:00', duration: '02سا 30د' },
        { id: 102, name: 'اختبار التخصص', dayIndex: 1, period: 'مساءً', startTime: '14:30', endTime: '17:30', duration: '03سا' }
    ];
    DB.set('subjects', subjects);

    DB.setCenterInfo({ name: 'مركز التجربة والاختبار', code: '2026', wilaya: 'الجزائر العاصمة', examType: 'مسابقة مهنية' });

    alert('تم تحميل 100 مترشح و20 مؤطراً وبيانات تجريبية بنجاح.');
    location.reload();
}


// =============================================
// USER PROFILE & PERSONAL DASHBOARD
// =============================================
window.renderUserProfile = function() {
    const account = JSON.parse(localStorage.getItem('amanati_currentUser') || '{}');
    const personalNotes = localStorage.getItem(`amanati_notes_${account.username}`) || '';
    
    contentArea.innerHTML = `
        <div class="page-container">
            <div class="section-header">
                <div>
                    <h1><i class="fa-solid fa-user-gear"></i> لوحة تحكم المستخدم</h1>
                    <p style="color:var(--text-muted);">إدارة إعداداتك الشخصية والوصول السريع للملاحظات</p>
                </div>
            </div>

            <div class="grid-2" style="grid-template-columns: 1fr 1.2fr; gap:24px;">
                <!-- بطاقة المستخدم -->
                <div class="glass-card" style="text-align:center; padding:40px 20px;">
                    <div style="position:relative; display:inline-block; margin-bottom:20px;">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(account.name)}&background=10b981&color=fff&size=128&bold=true" 
                             style="width:120px; height:120px; border-radius:50%; border:5px solid #fff; box-shadow:var(--shadow-lg);">
                        <div style="position:absolute; bottom:5px; right:5px; background:var(--primary-color); color:white; width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:3px solid #fff;">
                            <i class="fa-solid fa-check" style="font-size:12px;"></i>
                        </div>
                    </div>
                    <h2 style="margin-bottom:5px;">${account.name}</h2>
                    <span class="badge ${account.role==='admin'?'badge-success':'badge-warning'}" style="font-size:14px; padding:6px 15px;">
                        ${account.role==='admin'?'مدير النظام':'عضو أمانة'}
                    </span>
                    <hr style="margin:25px 0; border:0; border-top:1px solid #eee;">
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:15px; text-align:right;">
                        <div style="padding:15px; background:#f8fafc; border-radius:12px;">
                            <small style="color:var(--text-muted); display:block; margin-bottom:4px;">اسم المستخدم</small>
                            <strong style="font-family:monospace;">@${account.username}</strong>
                        </div>
                        <div style="padding:15px; background:#f8fafc; border-radius:12px;">
                            <small style="color:var(--text-muted); display:block; margin-bottom:4px;">تاريخ الإنشاء</small>
                            <strong>${account.createdAt ? new Date(account.createdAt).toLocaleDateString('ar-DZ') : 'غير متوفر'}</strong>
                        </div>
                    </div>
                </div>

                <!-- إعدادات الأمان والتحديث -->
                <div class="glass-card">
                    <h3 style="margin-bottom:20px; display:flex; align-items:center; gap:8px;"><i class="fa-solid fa-shield-halved" style="color:#ef4444;"></i> أمان الحساب والبيانات</h3>
                    <form onsubmit="handleProfileUpdate(event)">
                        <div class="form-group">
                            <label>الاسم المعروض (يظهر في الترحيب والمحاضر)</label>
                            <input type="text" id="prof-name" class="form-control" value="${account.name}" required>
                        </div>
                        <div class="form-group">
                            <label>كلمة المرور الجديدة (أو أتركها كما هي)</label>
                            <div style="position:relative;">
                                <input type="password" id="prof-pass" class="form-control" value="${account.password}" required>
                                <button type="button" onclick="const p = document.getElementById('prof-pass'); p.type = p.type==='password'?'text':'password';" 
                                        style="position:absolute; left:10px; top:32px; height:38px; border:none; background:none; color:var(--text-muted); cursor:pointer;">
                                    <i class="fa-solid fa-eye"></i>
                                </button>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width:100%; margin-top:20px;">
                            <i class="fa-solid fa-floppy-disk"></i> حفظ التحديثات الشخصية
                        </button>
                    </form>
                </div>

                <!-- مفكرة الأمانة الشخصية -->
                <div class="glass-card" style="grid-column: 1 / -1; border-top: 5px solid #f59e0b;">
                    <h3 style="margin-bottom:15px; display:flex; align-items:center; gap:8px;">
                        <i class="fa-solid fa-note-sticky" style="color:#f59e0b;"></i> مفكرة الأمانة (ملاحظاتك الخاصة)
                    </h3>
                    <p style="color:var(--text-muted); font-size:13px; margin-bottom:15px;">هذه الملاحظات سرية ولا يراها غيرك. يمكنك استخدامها لتذكير نفسك بمهام اليوم (مثل: مراجعة أختام القاعة، الاتصال بمركز التوزيع..)</p>
                    <textarea id="personal-notes" class="form-control" style="height:150px; font-family:'Cairo', sans-serif; font-size:15px; line-height:1.6;" 
                              placeholder="أكتب ملاحظاتك هنا..." oninput="savePersonalNotes(this.value)">${personalNotes}</textarea>
                    <div id="notes-status" style="margin-top:8px; font-size:12px; color:#10b981; opacity:0; transition:0.3s;">تم الحفظ تلقائياً...</div>
                </div>
            </div>
        </div>
    `;
}

window.handleProfileUpdate = function(e) {
    e.preventDefault();
    const newName = document.getElementById('prof-name').value.trim();
    const newPass = document.getElementById('prof-pass').value.trim();
    
    let account = JSON.parse(localStorage.getItem('amanati_currentUser') || '{}');
    const oldUsername = account.username;
    
    // Update in DB
    const accounts = DB.get('accounts');
    const idx = accounts.findIndex(a => a.username === oldUsername);
    if (idx !== -1) {
        accounts[idx].name = newName;
        accounts[idx].password = newPass;
        DB.set('accounts', accounts);
        
        // Update in Session
        account.name = newName;
        account.password = newPass;
        localStorage.setItem('amanati_currentUser', JSON.stringify(account));
        
        // Alert & Refresh UI
        alert('تم تحديث بياناتك الشخصية بنجاح!');
        // Update top bar name/avatar
        const topName = document.querySelector('.user-profile span');
        if(topName) topName.textContent = newName;
        const topImg = document.querySelector('.user-profile img');
        if(topImg) topImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(newName)}&background=random&color=fff&bold=true`;
        
        navigateTo('profile');
    }
};

window.savePersonalNotes = function(val) {
    const account = JSON.parse(localStorage.getItem('amanati_currentUser') || '{}');
    localStorage.setItem(`amanati_notes_${account.username}`, val);
    
    // Quick indicator
    const status = document.getElementById('notes-status');
    if (status) {
        status.style.opacity = '1';
        setTimeout(() => { status.style.opacity = '0'; }, 1000);
    }
};

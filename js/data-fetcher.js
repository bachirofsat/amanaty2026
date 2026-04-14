/**
 * data-fetcher.js
 * ملف مسؤول عن جلب بيانات المترشحين، الأساتذة، وأعضاء المركز
 * من واجهة برمجة التطبيقات (API) أو ملفات JSON محلية لملء النظام.
 */

const DataFetcher = {
    // رابط السيرفر أو الـ API (يمكن تغييره لاحقاً عند ربط التطبيق بقاعدة بيانات حقيقية)
    API_BASE_URL: 'https://api.example.com/v1',

    /**
     * 1. جلب بيانات المترشحين
     */
    async fetchStudents() {
        try {
            // لمحاكاة عملية جلب البيانات من السيرفر:
            // const response = await fetch(`${this.API_BASE_URL}/students`);
            // if (!response.ok) throw new Error('فشل جلب بيانات المترشحين');
            // const data = await response.json();
            
            // بيانات تجريبية (Dummy Data) لملء النظام في فترة التجربة
            const data = [
                { id: 1, room: "1", committee: "1", regNum: "31002541", lastName: "بن علي", firstName: "محمد", dob: "2005-05-14", pob: "الجزائر", gender: "ذكر", branch: "علوم تجريبية" },
                { id: 2, room: "1", committee: "1", regNum: "31002542", lastName: "قاسمي", firstName: "فاطمة", dob: "2005-08-22", pob: "وهران", gender: "أنثى", branch: "علوم تجريبية" },
                { id: 3, room: "2", committee: "2", regNum: "31002543", lastName: "براهيمي", firstName: "أحمد", dob: "2004-11-03", pob: "قسنطينة", gender: "ذكر", branch: "آداب وفلسفة" },
                { id: 4, room: "2", committee: "2", regNum: "31002544", lastName: "دحماني", firstName: "سناء", dob: "2006-01-15", pob: "عنابة", gender: "أنثى", branch: "آداب وفلسفة" },
                { id: 5, room: "3", committee: "3", regNum: "31002545", lastName: "زيتوني", firstName: "ياسين", dob: "2005-10-30", pob: "باتنة", gender: "ذكر", branch: "تسير واقتصاد" }
            ];

            // حفظ البيانات في قاعدة البيانات المحلية الخاصة بالتطبيق (DB object من app.js)
            DB.set('students', data);
            
            // تحديث الواجهة إذا كانت صفحة المترشحين هي المفتوحة حالياً
            if(window.renderStudentsData) { // التحقق من وجود الدالة
                window.appData.students = data;     // تحديث المُتغيّر العام إذا لزم الأمر
                renderStudentsData();
            }
            
            console.log('تم جلب وتحديث بيانات المترشحين بنجاح');
            return true;
        } catch (error) {
            console.error('خطأ في جلب بيانات المترشحين:', error);
            alert('حدث خطأ أثناء تحميل بيانات المترشحين.');
            return false;
        }
    },

    /**
     * 2. جلب بيانات الأساتذة وأعضاء المركز
     */
    async fetchTeachersAndMembers() {
        try {
            // const response = await fetch(`${this.API_BASE_URL}/teachers`);
            // if (!response.ok) throw new Error('فشل جلب بيانات الأساتذة وأعضاء المركز');
            // const data = await response.json();
            
            // بيانات تجريبية لأعضاء المركز، تتضمن المهام المختلفة مثل الأمانة، الحراسة ورئيس المركز
            const data = [
                { id: 1, fileNum: "F1001", lastName: "سليماني", firstName: "عبد القادر", nameFr: "Slimani Abdelkader", dob: "1980-02-10", pob: "الجزائر", rank: "أستاذ ثانوي", category: "13", speciality: "رياضيات", institution: "ثانوية الأمير عبد القادر", ccp: "1234567", cle: "85", centerRole: "حارس" },
                { id: 2, fileNum: "F1002", lastName: "مدني", firstName: "سميرة", nameFr: "Madani Samira", dob: "1985-07-21", pob: "عنابة", rank: "أستاذ رئيسي", category: "14", speciality: "لغة عربية", institution: "ثانوية ابن باديس", ccp: "7654321", cle: "12", centerRole: "أمانة" },
                { id: 3, fileNum: "F1003", lastName: "بوعلام", firstName: "كريم", nameFr: "Boualem Karim", dob: "1975-12-05", pob: "سطيف", rank: "مدير مؤسسة", category: "16", speciality: "إدارة", institution: "متوسطة البشير الإبراهيمي", ccp: "9876543", cle: "44", centerRole: "رئيس المركز" },
                { id: 4, fileNum: "F1004", lastName: "مزيان", firstName: "فريد", nameFr: "Meziane Farid", dob: "1988-03-30", pob: "تيزي وزو", rank: "أستاذ متوسط", category: "12", speciality: "علوم فيزيائية", institution: "متوسطة مولود فرعون", ccp: "4561230", cle: "25", centerRole: "اتصال" },
                { id: 5, fileNum: "F1005", lastName: "طالبي", firstName: "نور الدين", nameFr: "Talbi Noureddine", dob: "1982-09-18", pob: "بجاية", rank: "مفتش تعليم متوسط", category: "15", speciality: "لغة فرنسية", institution: "مفتشية التربية", ccp: "10203040", cle: "99", centerRole: "ملاحظ" }
            ];

            DB.set('teachers', data);
            
            // تحديث الواجهة لصفحة الأساتذة أو أعضاء المركز إذا كانت مفتوحة
            if(window.renderTeachersData) {
                window.appData.teachers = data;
                renderTeachersData();
            }
            if(window.renderSecretariatSigns) {
                renderSecretariatSigns();
            }
            
            console.log('تم جلب بيانات الأساتذة وأعضاء المركز بنجاح');
            return true;
        } catch (error) {
            console.error('خطأ في جلب بيانات أعضاء المركز:', error);
            alert('حدث خطأ أثناء تحميل بيانات الأساتذة وأعضاء المركز.');
            return false;
        }
    },

    /**
     * 3. حفظ بيانات النظام بالكامل (نسخة احتياطية كملف Excel)
     */
    exportBackup() {
        try {
            if (typeof XLSX === 'undefined') {
                alert('مكتبة الاكسل غير محملة. يرجى التحقق من اتصالك بالإنترنت.');
                return;
            }

            const wb = XLSX.utils.book_new();

            // 1. بيانات المركز
            const center = DB.getCenterInfo() || {};
            const centerSheet = XLSX.utils.json_to_sheet([{
                "اسم المركز": center.name || "",
                "رقم المركز": center.code || "",
                "الولاية": center.wilaya || "",
                "رئيس المركز": center.headName || ""
            }]);
            XLSX.utils.book_append_sheet(wb, centerSheet, "بيانات المركز");

            // 2. المترشحين
            const students = DB.get('students') || [];
            const studentsFormatted = students.map(s => ({
                "رقم القاعة": s.room,
                "رقم اللجنة": s.committee,
                "رقم التسجيل": s.regNum,
                "اللقب": s.lastName,
                "الاسم": s.firstName,
                "تاريخ الميلاد": s.dob,
                "مكان الميلاد": s.pob,
                "الجنس": s.gender,
                "المادة / الشعبة": s.branch
            }));
            const studentsSheet = XLSX.utils.json_to_sheet(studentsFormatted);
            XLSX.utils.book_append_sheet(wb, studentsSheet, "المترشحين");

            // 3. الأساتذة وأعضاء المركز
            const teachers = DB.get('teachers') || [];
            const teachersFormatted = teachers.map(t => ({
                "رقم الملف": t.fileNum,
                "اللقب": t.lastName,
                "الاسم": t.firstName,
                "الاسم بالفرنسية": t.nameFr,
                "تاريخ الميلاد": t.dob,
                "مكان الميلاد": t.pob,
                "الرتبة": t.rank,
                "الصنف": t.category,
                "التخصص": t.speciality,
                "المؤسسة": t.institution,
                "رقم الحساب CCP": t.ccp,
                "المفتاح CLE": t.cle,
                "المهمة في المركز": t.centerRole
            }));
            const teachersSheet = XLSX.utils.json_to_sheet(teachersFormatted);
            XLSX.utils.book_append_sheet(wb, teachersSheet, "أعضاء المركز");

            // تحميل الملف بضمان حفظ الامتداد والصيغة
            const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
            const blob = new Blob([wbout], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `Amanati_Backup_${new Date().toISOString().slice(0,10)}.xlsx`;
            document.body.appendChild(link);
            link.click();
            setTimeout(() => {
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            }, 0);
            
            alert('تم تحميل ملف الإكسل بنجاح! يُرجى مراجعة مجلد التنزيلات (Downloads).');
            console.log('تم تصدير ملف الاكسل بنجاح');
        } catch (error) {
            console.error('خطأ في تصدير الاكسل:', error);
            alert('حدث خطأ أثناء حفظ النسخة الاحتياطية. الرجاء المحاولة مرة أخرى.');
        }
    },

    /**
     * 4. استيراد بيانات من ملف Excel
     */
    importExcel() {
        if (typeof XLSX === 'undefined') {
            alert('مكتبة الاكسل غير محملة. يرجى التحقق من اتصالك بالإنترنت.');
            return;
        }

        // إنشاء عنصر input لرفع الملف
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.xlsx, .xls';
        fileInput.style.display = 'none';

        fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const confirmMsg = "استيراد البيانات سيؤدي إلى مسح البيانات الحالية وتعويضها. هل ترغب في المتابعة؟";
            if (!confirm(confirmMsg)) return;

            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });

                    let successMsg = "تم الاستيراد:\n";

                    // استيراد بيانات المركز إن وُجدت
                    if (workbook.SheetNames.includes("بيانات المركز")) {
                        const centerData = XLSX.utils.sheet_to_json(workbook.Sheets["بيانات المركز"])[0];
                        if (centerData) {
                            DB.setCenterInfo({
                                name: centerData["اسم المركز"] || "",
                                code: centerData["رقم المركز"] || "",
                                wilaya: centerData["الولاية"] || "",
                                headName: centerData["رئيس المركز"] || ""
                            });
                            successMsg += "- بيانات المركز\n";
                        }
                    }

                    // استيراد المترشحين
                    if (workbook.SheetNames.includes("المترشحين")) {
                        const studentsData = XLSX.utils.sheet_to_json(workbook.Sheets["المترشحين"]);
                        const formattedStudents = studentsData.map((s, idx) => ({
                            id: idx + 1,
                            room: String(s["رقم القاعة"] || ""),
                            committee: String(s["رقم اللجنة"] || ""),
                            regNum: String(s["رقم التسجيل"] || ""),
                            lastName: s["اللقب"] || "",
                            firstName: s["الاسم"] || "",
                            dob: s["تاريخ الميلاد"] || "",
                            pob: s["مكان الميلاد"] || "",
                            gender: s["الجنس"] || "",
                            branch: s["المادة / الشعبة"] || ""
                        }));
                        DB.set('students', formattedStudents);
                        successMsg += `- ${formattedStudents.length} مترشحاً\n`;
                    }

                    // استيراد الأعضاء
                    if (workbook.SheetNames.includes("أعضاء المركز")) {
                        const teachersData = XLSX.utils.sheet_to_json(workbook.Sheets["أعضاء المركز"]);
                        const formattedTeachers = teachersData.map((t, idx) => ({
                            id: idx + 1,
                            fileNum: String(t["رقم الملف"] || ""),
                            lastName: t["اللقب"] || "",
                            firstName: t["الاسم"] || "",
                            nameFr: t["الاسم بالفرنسية"] || "",
                            dob: t["تاريخ الميلاد"] || "",
                            pob: t["مكان الميلاد"] || "",
                            rank: t["الرتبة"] || "",
                            category: String(t["الصنف"] || ""),
                            speciality: t["التخصص"] || "",
                            institution: t["المؤسسة"] || "",
                            ccp: String(t["رقم الحساب CCP"] || ""),
                            cle: String(t["المفتاح CLE"] || ""),
                            centerRole: t["المهمة في المركز"] || "حارس"
                        }));
                        DB.set('teachers', formattedTeachers);
                        successMsg += `- ${formattedTeachers.length} عضواً\n`;
                    }

                    alert(successMsg);
                    // تحديث الواجهة
                    if(window.navigateTo) navigateTo('center-data');

                } catch (err) {
                    console.error("خطأ في قراءة ملف الاكسل:", err);
                    alert('حدث خطأ أثناء قراءة ملف الاكسل. يرجى التأكد من أن الملف بصيغة صحيحة.');
                }
            };
            reader.readAsArrayBuffer(file);
        };

        document.body.appendChild(fileInput);
        fileInput.click();
        document.body.removeChild(fileInput);
    }
};

window.DataFetcher = DataFetcher;

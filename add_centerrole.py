import re

with open('js/app.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Find line 556 area - after t-cle div closes, before form-grid closes
# We want to insert centerrole field

old = '''                        <div class="form-group">
                            <label>المفتاح (CLE)</label>
                            <input type="text" class="form-control" id="t-cle" placeholder="CLE" dir="ltr">
                        </div>
                    </div>
                    <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:20px;">'''

new = '''                        <div class="form-group">
                            <label>المفتاح (CLE)</label>
                            <input type="text" class="form-control" id="t-cle" placeholder="CLE" dir="ltr">
                        </div>
                        <div class="form-group" style="grid-column: span 2;">
                            <label>الوظيفة في المركز</label>
                            <select class="form-control" id="t-centerrole">
                                <option value="حارس">حارس</option>
                                <option value="أمانة">أمانة</option>
                                <option value="اتصال">اتصال</option>
                                <option value="رئيس المركز">رئيس المركز</option>
                                <option value="نائب الرئيس الأول">نائب الرئيس الأول</option>
                                <option value="نائب الرئيس الثاني">نائب الرئيس الثاني</option>
                                <option value="نائب الرئيس الثالث">نائب الرئيس الثالث</option>
                                <option value="ملاحظ">ملاحظ</option>
                                <option value="طاقم طبي">طاقم طبي</option>
                                <option value="أمن">أمن</option>
                                <option value="حماية مدنية">حماية مدنية</option>
                            </select>
                        </div>
                    </div>
                    <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:20px;">'''

if old in content:
    content = content.replace(old, new, 1)
    with open('js/app.js', 'w', encoding='utf-8') as f:
        f.write(content)
    print('SUCCESS: centerrole select field added to teacher form')
else:
    # Try to find what's there
    idx = content.find('t-cle')
    if idx >= 0:
        print('Found t-cle at index:', idx)
        print('Context around it:')
        print(repr(content[idx-200:idx+300]))
    else:
        print('t-cle not found in file')

// 1. 初始化：从localStorage读取学生数据，无则初始化默认数据
function initStudents() {
    const storedStudents = localStorage.getItem('students');
    // 有数据则解析，无则初始化默认数据
    if (storedStudents) {
        return JSON.parse(storedStudents);
    } else {
        const defaultData = [
            { id: '20230001', name: '张三', gender: '男', age: 20, clazz: '计算机1班', phone: '13800138000' },
            { id: '20230002', name: '李四', gender: '女', age: 19, clazz: '计算机2班', phone: '13900139000' }
        ];
        // 存入localStorage
        localStorage.setItem('students', JSON.stringify(defaultData));
        return defaultData;
    }
}

// 2. 渲染学生列表到页面
function renderStudentList() {
    const students = initStudents();
    const tableBody = document.getElementById('studentTableBody');
    const emptyTip = document.getElementById('emptyTip');

    // 清空原有列表
    tableBody.innerHTML = '';

    // 无数据显示提示，有数据渲染列表
    if (students.length === 0) {
        emptyTip.style.display = 'block';
        return;
    }
    emptyTip.style.display = 'none';

    // 循环生成表格行
    students.forEach(student => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.gender}</td>
            <td>${student.age}</td>
            <td>${student.clazz}</td>
            <td>${student.phone}</td>
            <td>
                <button class="btn btn-sm btn-danger delete-btn" data-id="${student.id}">删除</button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // 绑定删除按钮事件
    bindDeleteEvent();
}

// 3. 绑定删除按钮点击事件
function bindDeleteEvent() {
    const deleteBtns = document.querySelectorAll('.delete-btn');
    deleteBtns.forEach(btn => {
        btn.onclick = function() {
            // 确认删除
            if (!confirm('确定要删除该学生信息吗？')) {
                return;
            }
            const studentId = this.getAttribute('data-id');
            let students = JSON.parse(localStorage.getItem('students'));
            // 过滤掉要删除的学生
            students = students.filter(student => student.id !== studentId);
            // 更新localStorage
            localStorage.setItem('students', JSON.stringify(students));
            // 重新渲染列表
            renderStudentList();
            alert('删除成功！');
        }
    });
}

// 4. 绑定添加表单提交事件
function bindAddFormEvent() {
    const addForm = document.getElementById('addStudentForm');
    addForm.onsubmit = function(e) {
        // 阻止表单默认提交（避免页面刷新）
        e.preventDefault();

        // 获取表单输入值
        const student = {
            id: document.getElementById('id').value.trim(),
            name: document.getElementById('name').value.trim(),
            gender: document.getElementById('gender').value,
            age: document.getElementById('age').value.trim(),
            clazz: document.getElementById('clazz').value.trim(),
            phone: document.getElementById('phone').value.trim()
        };

        // 简单校验：学号不能为空且不能重复
        const students = JSON.parse(localStorage.getItem('students'));
        if (!student.id) {
            alert('学号不能为空！');
            return;
        }
        const isIdDuplicate = students.some(s => s.id === student.id);
        if (isIdDuplicate) {
            alert('该学号已存在！');
            return;
        }

        // 添加新学生到数组
        students.push(student);
        // 更新localStorage
        localStorage.setItem('students', JSON.stringify(students));
        // 重置表单
        addForm.reset();
        // 重新渲染列表
        renderStudentList();
        alert('添加成功！');
    };
}

// 5. 页面加载完成后执行初始化
window.onload = function() {
    renderStudentList(); // 渲染列表
    bindAddFormEvent();  // 绑定添加表单事件
};
document.addEventListener('DOMContentLoaded', () => {
    const mainForm = document.querySelector('form');
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;

    // Load or initialize master data
    let dashboardData = JSON.parse(localStorage.getItem('dashboardData')) || { subjects: [], dates: {} };

    // Utility to create a subject DOM element
    function createSubject(subject) {
        const wrapper = document.createElement('div');
        wrapper.className = 'subject-wrapper';
        wrapper.draggable = true;
        wrapper.dataset.id = subject.id;

        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = subject.id;
        label.appendChild(checkbox);

        const span = document.createElement('span');
        span.className = 'subject-name';
        span.textContent = subject.name;
        label.appendChild(span);
        wrapper.appendChild(label);

        const controls = document.createElement('div');
        controls.className = 'subject-controls';
        const editBtn = document.createElement('button');
        editBtn.type = "button";
        editBtn.className = 'edit-subject';
        editBtn.textContent = 'Edit';
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-subject';
        removeBtn.textContent = 'Remove';
        controls.appendChild(editBtn);
        controls.appendChild(removeBtn);
        wrapper.appendChild(controls);

        const p = document.createElement('p');
        p.textContent = '- Notes:';
        wrapper.appendChild(p);

        const textarea = document.createElement('textarea');
        textarea.id = subject.id + '-lec';
        textarea.rows = 1;
        wrapper.appendChild(textarea);

        mainForm.appendChild(wrapper);

        // Apply event listeners
        addEditRemoveListeners(editBtn, removeBtn, span, wrapper, checkbox, textarea);
        enableDrag(wrapper);

        // Auto-expand textarea
        textarea.addEventListener("input", () => {
            textarea.style.height = "auto";
            textarea.style.height = textarea.scrollHeight + "px";
        });

        return wrapper;
    }

    // Load subjects
    function renderSubjects() {
        mainForm.innerHTML = ''; // clear
        // Add "Add Subject" button
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'add-subject-btn';
        addBtn.textContent = 'Add New Subject';
        mainForm.appendChild(addBtn);
        addBtn.addEventListener('click', addNewSubject);

        dashboardData.subjects.forEach(sub => createSubject(sub));
        loadRecords(); // load data for selected date
    }

    // Load data for selected date
    function loadRecords() {
        const selectedDate = dateInput.value;
        const savedData = dashboardData.dates[selectedDate] || {};
        mainForm.querySelectorAll('.subject-wrapper').forEach(wrapper => {
            const id = wrapper.dataset.id;
            const checkbox = wrapper.querySelector('input[type=checkbox]');
            const textarea = wrapper.querySelector('textarea');
            if (savedData[id]) {
                checkbox.checked = savedData[id].checked;
                textarea.value = savedData[id].note;
            } else {
                checkbox.checked = false;
                textarea.value = '';
            }
            textarea.style.height = "auto";
            textarea.style.height = textarea.scrollHeight + "px";
        });
    }

    // Save data for selected date
    function saveRecords() {
        const selectedDate = dateInput.value;
        if (!dashboardData.dates[selectedDate]) dashboardData.dates[selectedDate] = {};
        mainForm.querySelectorAll('.subject-wrapper').forEach(wrapper => {
            const id = wrapper.dataset.id;
            const checkbox = wrapper.querySelector('input[type=checkbox]');
            const textarea = wrapper.querySelector('textarea');
            dashboardData.dates[selectedDate][id] = { checked: checkbox.checked, note: textarea.value };
        });
        localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
    }

    // Edit / Remove buttons
    function addEditRemoveListeners(editBtn, removeBtn, span, wrapper, checkbox, textarea) {
        editBtn.addEventListener('click', () => {
            const newName = prompt('Edit subject name:', span.textContent);
            if (newName) {
                span.textContent = newName;
                const id = wrapper.dataset.id;
                const subjectIndex = dashboardData.subjects.findIndex(s => s.id === id);
                if (subjectIndex > -1) dashboardData.subjects[subjectIndex].name = newName;
                localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
            }
        });
        removeBtn.addEventListener('click', () => {
            if (confirm('Remove this subject?')) {
                const id = wrapper.dataset.id;
                wrapper.remove();
                dashboardData.subjects = dashboardData.subjects.filter(s => s.id !== id);
                for (let d in dashboardData.dates) delete dashboardData.dates[d][id];
                localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
            }
        });

        // auto-save on input/change
        [checkbox, textarea].forEach(el => {
            el.addEventListener('change', saveRecords);
            el.addEventListener('input', saveRecords);
        });
    }

    // Add new subject
    function addNewSubject() {
        const name = prompt('Enter new subject name:');
        if (!name) return;
        const id = name.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now();
        dashboardData.subjects.push({ id, name });
        localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
        createSubject({ id, name });
        saveRecords();
    }

    // Drag & Drop
    function enableDrag(wrapper) {
        wrapper.addEventListener('dragstart', e => {
            e.dataTransfer.setData('text/plain', wrapper.dataset.id);
        });

        wrapper.addEventListener('dragover', e => e.preventDefault());

        wrapper.addEventListener('drop', e => {
            e.preventDefault();
            const draggedId = e.dataTransfer.getData('text/plain');
            if (draggedId === wrapper.dataset.id) return;
            const draggedEl = mainForm.querySelector(`[data-id="${draggedId}"]`);
            mainForm.insertBefore(draggedEl, wrapper);
            // Update order in memory
            dashboardData.subjects = Array.from(mainForm.querySelectorAll('.subject-wrapper'))
                .map(w => ({ id: w.dataset.id, name: w.querySelector('.subject-name').textContent }));
            localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
        });
    }

    // Load records on date change
    dateInput.addEventListener('change', loadRecords);

    renderSubjects(); // initial render
});

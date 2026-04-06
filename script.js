// ПРОВЕРКА АВТОРИЗАЦИИ
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Проверка доступа к защищенным страницам
function requireAuth() {
    const currentUser = checkAuth();
    if (!currentUser) {
        alert('⚠️ Вам нужно войти в аккаунт для доступа к этой странице!');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// ПЕРЕКЛЮЧЕНИЕ ВХОД / РЕГИСТРАЦИЯ
function showLogin() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm && registerForm) {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        
        const buttons = document.querySelectorAll('.toggle-btn');
        if (buttons.length >= 2) {
            buttons[0].classList.add('active');
            buttons[1].classList.remove('active');
        }
        
        clearMessages();
    }
}

function showRegister() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm && registerForm) {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        
        const buttons = document.querySelectorAll('.toggle-btn');
        if (buttons.length >= 2) {
            buttons[0].classList.remove('active');
            buttons[1].classList.add('active');
        }
        
        clearMessages();
    }
}

function clearMessages() {
    const loginError = document.getElementById('loginError');
    const registerError = document.getElementById('registerError');
    const registerSuccess = document.getElementById('registerSuccess');
    
    if (loginError) loginError.textContent = '';
    if (registerError) registerError.textContent = '';
    if (registerSuccess) registerSuccess.textContent = '';
}

// РЕГИСТРАЦИЯ
const registerFormElement = document.getElementById('registerForm');
if (registerFormElement) {
    registerFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nameInput = document.getElementById('regName');
        const emailInput = document.getElementById('regEmail');
        const passwordInput = document.getElementById('regPassword');
        
        if (!nameInput || !emailInput || !passwordInput) {
            console.error('Не найдены поля формы регистрации');
            return;
        }
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (!name || !email || !password) {
            const errorEl = document.getElementById('registerError');
            if (errorEl) errorEl.textContent = 'Заполните все поля!';
            return;
        }
        
        let users = [];
        const usersData = localStorage.getItem('users');
        
        if (usersData) {
            try {
                users = JSON.parse(usersData);
            } catch (e) {
                console.error('Ошибка парсинга пользователей:', e);
                users = [];
            }
        }
        
        const userExists = users.find(u => u.email === email);
        
        if (userExists) {
            const errorEl = document.getElementById('registerError');
            if (errorEl) errorEl.textContent = 'Такой email уже зарегистрирован!';
            return;
        }
        
        const newUser = {
            name: name,
            email: email,
            password: password
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        const successEl = document.getElementById('registerSuccess');
        const errorEl = document.getElementById('registerError');
        
        if (successEl) successEl.textContent = 'Успешно! Теперь войдите.';
        if (errorEl) errorEl.textContent = '';
        
        registerFormElement.reset();
        
        setTimeout(() => {
            showLogin();
        }, 2000);
    });
}

// ВХОД
const loginFormElement = document.getElementById('loginForm');
if (loginFormElement) {
    loginFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        
        if (!emailInput || !passwordInput) {
            console.error('Не найдены поля формы входа');
            return;
        }
        
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        const usersData = localStorage.getItem('users');
        
        if (!usersData) {
            const errorEl = document.getElementById('loginError');
            if (errorEl) errorEl.textContent = 'Нет зарегистрированных пользователей!';
            return;
        }
        
        let users = [];
        try {
            users = JSON.parse(usersData);
        } catch (e) {
            console.error('Ошибка парсинга:', e);
            const errorEl = document.getElementById('loginError');
            if (errorEl) errorEl.textContent = 'Ошибка данных!';
            return;
        }
        
        const user = users.find(function(u) {
            return u.email === email && u.password === password;
        });
        
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            const errorEl = document.getElementById('loginError');
            if (errorEl) errorEl.textContent = '';
            
            alert('✅ Добро пожаловать, ' + user.name + '!');
            window.location.href = 'index.html';
        } else {
            const errorEl = document.getElementById('loginError');
            if (errorEl) {
                errorEl.textContent = 'Неверный email или пароль!';
            } else {
                alert('Неверный email или пароль!');
            }
        }
    });
}

// ЛОГИКА ЗАДАЧ
function addTask() {
    const titleInput = document.getElementById('taskTitle');
    const descInput = document.getElementById('taskDesc');
    const dateInput = document.getElementById('taskDate');
    
    if (!titleInput) return;
    
    const title = titleInput.value.trim();
    const desc = descInput ? descInput.value.trim() : '';
    const date = dateInput ? dateInput.value : '';
    
    if (!title) {
        alert('Введите название задачи!');
        return;
    }
    
    const task = {
        id: Date.now(),
        title: title,
        desc: desc,
        date: date,
        completed: false
    };
    
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    if (titleInput) titleInput.value = '';
    if (descInput) descInput.value = '';
    if (dateInput) dateInput.value = '';
    
    renderTasks();
}

function deleteTask(id) {
    if(confirm('Удалить эту задачу?')) {
        let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        tasks = tasks.filter(task => task.id !== id);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }
}

function toggleTask(id) {
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex !== -1) {
        const task = tasks[taskIndex];
        
        // Помечаем как выполненную
        task.completed = !task.completed;
        
        // Если выполнена - сохраняем в completedTasks
        if (task.completed) {
            const completedTasks = JSON.parse(localStorage.getItem('completedTasks') || '[]');
            task.completedDate = new Date().toISOString();
            completedTasks.push(task);
            localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
            
            // Удаляем из активных
            tasks.splice(taskIndex, 1);
            alert('✅ Задача "' + task.title + '" выполнена!');
        }
        
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }
}

function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    if (!tasksList) return;
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasksList.innerHTML = '';

    if (tasks.length === 0) {
        tasksList.innerHTML = '<div class="empty-message">Пока нет задач. Добавьте первую!</div>';
        return;
    }

    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'task-item';
        
        // Проверяем, выполнена ли задача
        const isChecked = task.completed ? 'checked' : '';
taskElement.innerHTML = 
    '<div class="task-info">' +
        '<div class="task-title">' + task.title + '</div>' +
        '<div class="task-desc">' + task.desc + '</div>' +
        '<div class="task-date"><i class="fa-regular fa-calendar"></i> ' + (task.date || 'Без даты') + '</div>' +
    '</div>' +
    '<div class="task-actions">' +
        '<button class="btn-action btn-check" onclick="toggleTask(' + task.id + ')" title="Выполнить">' +
            '<i class="fa-solid fa-check"></i>' +
        '</button>' +
        '<button class="btn-action btn-delete" onclick="deleteTask(' + task.id + ')" title="Удалить">' +
            '<i class="fa-solid fa-trash"></i>' +
        '</button>' +
    '</div>';
        
        tasksList.appendChild(taskElement);
    });
}

function loadProfileStats() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const completedTasks = JSON.parse(localStorage.getItem('completedTasks') || '[]');
    
    const statTasksEl = document.getElementById('statTasks');
    const statCompletedTasksEl = document.getElementById('statCompletedTasks');
    
    if (statTasksEl) statTasksEl.textContent = tasks.length;
    if (statCompletedTasksEl) statCompletedTasksEl.textContent = completedTasks.length;
    
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const statTransactionsEl = document.getElementById('statTransactions');
    
    if (statTransactionsEl) statTransactionsEl.textContent = transactions.length;
}

// Проверка авторизации на странице задач
if (document.getElementById('tasksList')) {
    if (requireAuth()) {
        renderTasks();
    }
}

// ЛОГИКА ФИНАНСОВ
let expenseChartInstance = null;
let comparisonChartInstance = null;

const categories = {
    salary: 'Зарплата',
    food: 'Продукты',
    transport: 'Транспорт',
    entertainment: 'Развлечения',
    shopping: 'Покупки',
    utilities: 'Коммуналка',
    other: 'Другое'
};

function addTransaction() {
    const typeInput = document.getElementById('transType');
    const categoryInput = document.getElementById('transCategory');
    const amountInput = document.getElementById('transAmount');
    const dateInput = document.getElementById('transDate');
    const descInput = document.getElementById('transDesc');
    
    if (!typeInput || !amountInput) return;
    
    const type = typeInput.value;
    const category = categoryInput ? categoryInput.value : 'other';
    const amount = parseFloat(amountInput.value);
    const date = dateInput ? dateInput.value : new Date().toISOString().split('T')[0];
    const desc = descInput ? descInput.value.trim() : '';
    
    if (!amount || amount <= 0) {
        alert('Введите корректную сумму!');
        return;
    }
    
    const transaction = {
        id: Date.now(),
        type: type,
        category: category,
        amount: amount,
        date: date,
        desc: desc
    };
    
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    if (amountInput) amountInput.value = '';
    if (descInput) descInput.value = '';
    if (dateInput) dateInput.value = '';
    
    renderTransactions();
    updateBalance();
    updateCharts();
}

function deleteTransaction(id) {
    if(confirm('Удалить эту транзакцию?')) {
        let transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
        transactions = transactions.filter(t => t.id !== id);
        localStorage.setItem('transactions', JSON.stringify(transactions));
        renderTransactions();
        updateBalance();
        updateCharts();
    }
}

function renderTransactions() {
    const transactionsList = document.getElementById('transactionsList');
    if (!transactionsList) return;
    
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    transactionsList.innerHTML = '';
    
    if (transactions.length === 0) {
        transactionsList.innerHTML = '<div class="empty-message">Пока нет транзакций. Добавьте первую!</div>';
        return;
    }
    
    transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Загружаем пользовательские категории
    const customCategories = JSON.parse(localStorage.getItem('customCategories') || '[]');
    
    // Создаём полный список категорий (стандартные + пользовательские)
    const allCategories = { ...categories };
    customCategories.forEach(cat => {
        allCategories[cat.id] = cat.name;
    });
    
    transactions.forEach(trans => {
        const transElement = document.createElement('div');
        transElement.className = 'transaction-item';
        
        const amountClass = trans.type === 'income' ? 'income' : 'expense';
        const amountSign = trans.type === 'income' ? '+' : '-';
        
        // Получаем имя категории из полного списка
        const categoryName = allCategories[trans.category] || trans.category;
        
        transElement.innerHTML = 
            '<div class="transaction-info">' +
                '<div class="transaction-category">' + categoryName + '</div>' +
                '<div class="transaction-desc">' + (trans.desc || 'Без описания') + '</div>' +
                '<div class="transaction-date"><i class="fa-regular fa-calendar"></i> ' + trans.date + '</div>' +
            '</div>' +
            '<div class="transaction-amount ' + amountClass + '">' + 
                amountSign + trans.amount.toLocaleString('ru-RU') + ' ₽' +
            '</div>' +
            '<button class="transaction-delete" onclick="deleteTransaction(' + trans.id + ')">' +
                '<i class="fa-solid fa-trash"></i>' +
            '</button>';
        
        transactionsList.appendChild(transElement);
    });
}

function updateBalance() {
    const totalBalanceEl = document.getElementById('totalBalance');
    const totalIncomeEl = document.getElementById('totalIncome');
    const totalExpenseEl = document.getElementById('totalExpense');
    
    if (!totalBalanceEl || !totalIncomeEl || !totalExpenseEl) return;
    
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    
    let income = 0;
    let expense = 0;
    
    transactions.forEach(trans => {
        if (trans.type === 'income') {
            income += trans.amount;
        } else {
            expense += trans.amount;
        }
    });
    
    const balance = income - expense;
    
    totalBalanceEl.textContent = balance.toLocaleString('ru-RU') + ' ₽';
    totalIncomeEl.textContent = '+' + income.toLocaleString('ru-RU') + ' ₽';
    totalExpenseEl.textContent = '-' + expense.toLocaleString('ru-RU') + ' ₽';
}

function updateCharts() {
    const expenseChartCanvas = document.getElementById('expenseChart');
    const comparisonChartCanvas = document.getElementById('comparisonChart');
    if (!expenseChartCanvas || !comparisonChartCanvas) return;

    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    
    // Загружаем пользовательские категории
    const customCategories = JSON.parse(localStorage.getItem('customCategories') || '[]');
    
    // Создаём полный список категорий (стандартные + пользовательские)
    const allCategories = { ...categories };
    customCategories.forEach(cat => {
        allCategories[cat.id] = cat.name;
    });

    const expensesByCategory = {};
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(trans => {
        if (trans.type === 'expense') {
            expensesByCategory[trans.category] = (expensesByCategory[trans.category] || 0) + trans.amount;
            totalExpense += trans.amount; 
        } else {
            totalIncome += trans.amount;
        }
    });

    if (expenseChartInstance) {
        expenseChartInstance.destroy();
    }

    const expenseCategories = Object.keys(expensesByCategory);
    const expenseValues = Object.values(expensesByCategory);
    // Используем полный список категорий для отображения имён
    const categoryNames = expenseCategories.map(cat => allCategories[cat] || cat);

    const expenseCtx = expenseChartCanvas.getContext('2d');
    expenseChartInstance = new Chart(expenseCtx, {
        type: 'pie',
        data: {
            labels: categoryNames,
            datasets: [{
                data: expenseValues,
                backgroundColor: [
                    '#dc3545',
                    '#fd7e14',
                    '#ffc107',
                    '#28a745',
                    '#17a2b8',
                    '#6f42c1',
                    '#6c757d'
                ],
                borderWidth: 2,
                borderColor: '#000'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed;
                            const percentage = totalExpense > 0 ? ((value / totalExpense) * 100).toFixed(1) : 0;
                            return value.toLocaleString('ru-RU') + ' ₽ (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });

    if (comparisonChartInstance) {
        comparisonChartInstance.destroy();
    }

    const comparisonCtx = comparisonChartCanvas.getContext('2d');
    comparisonChartInstance = new Chart(comparisonCtx, {
        type: 'bar',
        data: {
            labels: ['Доходы', 'Расходы'],
            datasets: [{
                label: 'Сумма (₽)',
                data: [totalIncome, totalExpense],
                backgroundColor: [
                    '#28a745',
                    '#dc3545'
                ],
                borderWidth: 2,
                borderColor: '#000'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value.toLocaleString('ru-RU') + ' ₽';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function initFinancePage() {
    if (document.getElementById('transactionsList')) {
        if (requireAuth()) {
            const dateInput = document.getElementById('transDate');
            if (dateInput && !dateInput.value) {
                dateInput.value = new Date().toISOString().split('T')[0];
            }
            
            renderTransactions();
            updateBalance();
            updateCharts();
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFinancePage);
} else {
    initFinancePage();
}

// ЛОГИКА ПРОФИЛЯ
function showEditForm() {
    const editForm = document.getElementById('editForm');
    const currentUser = checkAuth();
    
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    if (editForm) {
        document.getElementById('editName').value = currentUser.name || '';
        document.getElementById('editEmail').value = currentUser.email || '';
        document.getElementById('editPassword').value = '';
        
        editForm.style.display = 'block';
        clearProfileMessages();
        editForm.scrollIntoView({ behavior: 'smooth' });
    }
}

function hideEditForm() {
    const editForm = document.getElementById('editForm');
    if (editForm) {
        editForm.style.display = 'none';
        clearProfileMessages();
    }
}

function clearProfileMessages() {
    const errorEl = document.getElementById('profileError');
    const successEl = document.getElementById('profileSuccess');
    if (errorEl) errorEl.textContent = '';
    if (successEl) successEl.textContent = '';
}

function saveProfile() {
    const currentUser = checkAuth();
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    const newName = document.getElementById('editName').value.trim();
    const newEmail = document.getElementById('editEmail').value.trim();
    const newPassword = document.getElementById('editPassword').value.trim();
    
    const errorEl = document.getElementById('profileError');
    const successEl = document.getElementById('profileSuccess');
    
    if (!newName || !newEmail) {
        if (errorEl) errorEl.textContent = 'Имя и email обязательны для заполнения!';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const emailExists = users.find(u => u.email === newEmail && u.email !== currentUser.email);
    
    if (emailExists) {
        if (errorEl) errorEl.textContent = 'Этот email уже занят другим пользователем!';
        return;
    }
    
    currentUser.name = newName;
    currentUser.email = newEmail;
    
    if (newPassword) {
        currentUser.password = newPassword;
    }
    
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
    } else {
        const oldUserIndex = users.findIndex(u => u.email === checkAuth().email);
        if (oldUserIndex !== -1) {
            users[oldUserIndex] = currentUser;
        }
    }
    
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    if (successEl) successEl.textContent = 'Профиль успешно обновлен!';
    if (errorEl) errorEl.textContent = '';
    
    loadProfile();
    
    setTimeout(() => {
        hideEditForm();
    }, 2000);
}

function loadProfile() {
    const currentUser = checkAuth();
    if (!currentUser) {
        alert('⚠️ Вам нужно войти в аккаунт для доступа к профилю!');
        window.location.href = 'login.html';
        return;
    }
    
    const nameEl = document.getElementById('profileName');
    const emailEl = document.getElementById('profileEmail');
    
    if (nameEl) nameEl.textContent = currentUser.name || 'Пользователь';
    if (emailEl) emailEl.textContent = currentUser.email || '';
    
    loadProfileStats();
}

function loadProfileStats() {
    // Активные задачи
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    
    // Выполненные задачи (из отдельного хранилища)
    const completedTasks = JSON.parse(localStorage.getItem('completedTasks') || '[]');
    
    const statTasksEl = document.getElementById('statTasks');
    const statCompletedTasksEl = document.getElementById('statCompletedTasks');
    
    if (statTasksEl) statTasksEl.textContent = tasks.length;
    if (statCompletedTasksEl) statCompletedTasksEl.textContent = completedTasks.length;
    
    // Транзакции
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const statTransactionsEl = document.getElementById('statTransactions');
    
    if (statTransactionsEl) statTransactionsEl.textContent = transactions.length;
}

function initProfilePage() {
    if (document.getElementById('profileName')) {
        loadProfile();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProfilePage);
} else {
    initProfilePage();
}

// КАСТОМНЫЕ КАТЕГОРИИ
function loadCustomCategories() {
    const customCategories = JSON.parse(localStorage.getItem('customCategories') || '[]');
    const categorySelect = document.getElementById('transCategory');
    
    if (!categorySelect) return;
    
    // Сохраняем текущее значение
    const currentValue = categorySelect.value;
    
    // Очищаем все опции
    categorySelect.innerHTML = '';
    
    // Добавляем стандартные категории
    const standardCategories = [
        { id: 'salary', name: 'Зарплата', type: 'income' },
        { id: 'food', name: 'Продукты', type: 'expense' },
        { id: 'transport', name: 'Транспорт', type: 'expense' },
        { id: 'entertainment', name: 'Развлечения', type: 'expense' },
        { id: 'shopping', name: 'Покупки', type: 'expense' },
        { id: 'utilities', name: 'Коммуналка', type: 'expense' },
        { id: 'other', name: 'Другое', type: 'expense' }
    ];
    
    standardCategories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.name;
        categorySelect.appendChild(option);
    });
    
    // Добавляем пользовательские категории
    customCategories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.name + ' (пользовательская)';
        categorySelect.appendChild(option);
    });
    
    // Восстанавливаем значение
    categorySelect.value = currentValue;
}

function showAddCategory() {
    document.getElementById('categoryModal').style.display = 'block';
    document.getElementById('newCategoryName').value = '';
}

function closeAddCategory() {
    document.getElementById('categoryModal').style.display = 'none';
}

function addNewCategory() {
    const nameInput = document.getElementById('newCategoryName');
    const typeInput = document.getElementById('newCategoryType');
    
    const name = nameInput.value.trim();
    const type = typeInput.value;
    
    if (!name) {
        alert('Введите название категории!');
        return;
    }
    
    const customCategories = JSON.parse(localStorage.getItem('customCategories') || '[]');
    const exists = customCategories.some(cat => cat.name.toLowerCase() === name.toLowerCase());
    
    if (exists) {
        alert('Такая категория уже существует!');
        return;
    }
    
    const newCategory = {
        id: 'custom_' + Date.now(),
        name: name,
        type: type
    };
    
    customCategories.push(newCategory);
    localStorage.setItem('customCategories', JSON.stringify(customCategories));
    
    loadCustomCategories();
    
    const categorySelect = document.getElementById('transCategory');
    categorySelect.value = newCategory.id;
    
    closeAddCategory();
    
    alert('Категория "' + name + '" добавлена!');
}

function showManageCategories() {
    const modal = document.getElementById('manageCategoriesModal');
    const list = document.getElementById('categoriesList');
    
    const customCategories = JSON.parse(localStorage.getItem('customCategories') || '[]');
    
    list.innerHTML = '';
    
    // Стандартные категории
    const standardTitle = document.createElement('h4');
    standardTitle.textContent = 'Стандартные категории (нельзя удалить)';
    standardTitle.style.marginBottom = '10px';
    standardTitle.style.marginTop = '20px';
    standardTitle.style.fontSize = '14px';
    list.appendChild(standardTitle);
    
    const standardCategories = [
        { id: 'salary', name: 'Зарплата', type: 'income' },
        { id: 'food', name: 'Продукты', type: 'expense' },
        { id: 'transport', name: 'Транспорт', type: 'expense' },
        { id: 'entertainment', name: 'Развлечения', type: 'expense' },
        { id: 'shopping', name: 'Покупки', type: 'expense' },
        { id: 'utilities', name: 'Коммуналка', type: 'expense' },
        { id: 'other', name: 'Другое', type: 'expense' }
    ];
    
    standardCategories.forEach(cat => {
        const item = createCategoryItem(cat, false);
        list.appendChild(item);
    });
    
    // Пользовательские категории
    if (customCategories.length > 0) {
        const customTitle = document.createElement('h4');
        customTitle.textContent = 'Ваши категории (можно удалить)';
        customTitle.style.marginBottom = '10px';
        customTitle.style.marginTop = '20px';
        customTitle.style.fontSize = '14px';
        list.appendChild(customTitle);
        
        customCategories.forEach(cat => {
            const item = createCategoryItem(cat, true);
            list.appendChild(item);
        });
    } else {
        const noCustom = document.createElement('p');
        noCustom.textContent = 'Нет пользовательских категорий';
        noCustom.style.color = '#666';
        noCustom.style.textAlign = 'center';
        noCustom.style.padding = '20px';
        list.appendChild(noCustom);
    }
    
    modal.style.display = 'block';
}

function createCategoryItem(category, canDelete) {
    const div = document.createElement('div');
    div.className = 'category-item ' + (canDelete ? 'custom' : 'standard');
    
    const info = document.createElement('div');
    info.className = 'category-info';
    
    const name = document.createElement('div');
    name.className = 'category-name';
    name.textContent = category.name;
    
    const type = document.createElement('div');
    type.className = 'category-type';
    type.textContent = category.type === 'income' ? 'Доход' : 'Расход';
    
    info.appendChild(name);
    info.appendChild(type);
    div.appendChild(info);
    
    if (canDelete) {
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-delete-category';
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i> Удалить';
        deleteBtn.onclick = function() { deleteCategory(category.id); };
        div.appendChild(deleteBtn);
    }
    
    return div;
}

function deleteCategory(id) {
    if (!confirm('Удалить эту категорию?')) return;
    
    let customCategories = JSON.parse(localStorage.getItem('customCategories') || '[]');
    const categoryIndex = customCategories.findIndex(cat => cat.id === id);
    
    if (categoryIndex === -1) {
        alert('Категория не найдена!');
        return;
    }
    
    const categoryName = customCategories[categoryIndex].name;
    customCategories.splice(categoryIndex, 1);
    localStorage.setItem('customCategories', JSON.stringify(customCategories));
    
    loadCustomCategories();
    showManageCategories();
    
    alert('Категория "' + categoryName + '" удалена!');
}

function closeManageCategories() {
    document.getElementById('manageCategoriesModal').style.display = 'none';
}

// Закрытие модальных окон при клике вне их
window.onclick = function(event) {
    const modals = ['categoryModal', 'manageCategoriesModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });
}

// Загружаем категории при загрузке страницы
if (document.getElementById('transCategory')) {
    loadCustomCategories();
}
// Сброс выполненных задач
function resetCompletedTasks() {
    if (!confirm('⚠️ Вы уверены, что хотите сбросить историю выполненных задач?\n\nЭто действие нельзя отменить!')) {
        return;
    }
    
    localStorage.removeItem('completedTasks');
    
    // Обновляем статистику
    loadProfileStats();
    
    alert('✅ История выполненных задач сброшена!');
}
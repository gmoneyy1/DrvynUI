// Dashboard functionality
let currentView = 'dashboard';
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentTask = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    updateDashboard();
    setupEventListeners();
    loadExtensionData(); // Load extension data
});

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = e.target.getAttribute('data-view');
            showView(view);
        });
    });

    // Task form
    const taskForm = document.getElementById('taskForm');
    if (taskForm) {
        taskForm.addEventListener('submit', addTask);
    }

    // Quick actions
    const quickAddBtn = document.getElementById('quickAdd');
    if (quickAddBtn) {
        quickAddBtn.addEventListener('click', showQuickAdd);
    }
}

function showView(view) {
    currentView = view;
    
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
    
    // Show selected view
    const targetView = document.getElementById(view + 'View');
    if (targetView) {
        targetView.style.display = 'block';
    }
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    
    // Load view-specific content
    switch(view) {
        case 'calendar':
            loadCalendar();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

function addTask(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const task = {
        id: Date.now(),
        title: formData.get('title'),
        description: formData.get('description'),
        priority: formData.get('priority'),
        dueDate: formData.get('dueDate'),
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    tasks.push(task);
    saveTasks();
    updateDashboard();
    e.target.reset();
    
    // Show success message
    showNotification('Task added successfully!', 'success');
}

function updateDashboard() {
    const taskList = document.getElementById('taskList');
    if (!taskList) return;
    
    const pendingTasks = tasks.filter(task => task.status === 'pending');
    const completedTasks = tasks.filter(task => task.status === 'completed');
    
    // Update stats
    document.getElementById('totalTasks').textContent = tasks.length;
    document.getElementById('pendingTasks').textContent = pendingTasks.length;
    document.getElementById('completedTasks').textContent = completedTasks.length;
    
    // Update task list
    taskList.innerHTML = '';
    pendingTasks.slice(0, 5).forEach(task => {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    });
}

function createTaskElement(task) {
    const div = document.createElement('div');
    div.className = 'task-item';
    div.innerHTML = `
        <div class="task-header">
            <h4>${escapeHtml(task.title)}</h4>
            <span class="priority ${task.priority}">${task.priority}</span>
        </div>
        <p>${escapeHtml(task.description)}</p>
        <div class="task-footer">
            <span class="due-date">${formatDate(task.dueDate)}</span>
            <button onclick="completeTask(${task.id})" class="btn-small">Complete</button>
        </div>
    `;
    return div;
}

function completeTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.status = 'completed';
        task.completedAt = new Date().toISOString();
        saveTasks();
        updateDashboard();
        showNotification('Task completed!', 'success');
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    tasks = JSON.parse(localStorage.getItem('tasks')) || [];
}

function showQuickAdd() {
    const modal = document.getElementById('quickAddModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString();
}

// Calendar functionality
function loadCalendar() {
    const calendar = document.getElementById('calendar');
    if (!calendar) return;
    
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    generateCalendar(currentMonth, currentYear);
}

function generateCalendar(month, year) {
    const calendar = document.getElementById('calendar');
    if (!calendar) return;
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    let html = `
        <div class="calendar-header">
            <button onclick="previousMonth()">&lt;</button>
            <h3>${new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
            <button onclick="nextMonth()">&gt;</button>
        </div>
        <div class="calendar-grid">
            <div class="calendar-day-header">Sun</div>
            <div class="calendar-day-header">Mon</div>
            <div class="calendar-day-header">Tue</div>
            <div class="calendar-day-header">Wed</div>
            <div class="calendar-day-header">Thu</div>
            <div class="calendar-day-header">Fri</div>
            <div class="calendar-day-header">Sat</div>
    `;
    
    let dayCount = 1;
    for (let i = 0; i < 42; i++) {
        if (i < startingDay) {
            html += '<div class="calendar-day empty"></div>';
        } else if (dayCount <= daysInMonth) {
            const isToday = dayCount === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
            html += `<div class="calendar-day ${isToday ? 'today' : ''}" onclick="selectDate(${year}, ${month + 1}, ${dayCount})">${dayCount}</div>`;
            dayCount++;
        } else {
            html += '<div class="calendar-day empty"></div>';
        }
    }
    
    html += '</div>';
    calendar.innerHTML = html;
}

function previousMonth() {
    // Implementation for previous month
}

function nextMonth() {
    // Implementation for next month
}

function selectDate(year, month, day) {
    // Implementation for date selection
}

// Analytics functionality
function loadAnalytics() {
    const analytics = document.getElementById('analytics');
    if (!analytics) return;
    
    const completedTasks = tasks.filter(task => task.status === 'completed');
    const pendingTasks = tasks.filter(task => task.status === 'pending');
    
    // Calculate productivity score
    const totalTasks = tasks.length;
    const completionRate = totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0;
    
    analytics.innerHTML = `
        <div class="analytics-grid">
            <div class="analytics-card">
                <h3>Productivity Score</h3>
                <div class="score">${Math.round(completionRate)}%</div>
            </div>
            <div class="analytics-card">
                <h3>Tasks Completed</h3>
                <div class="number">${completedTasks.length}</div>
            </div>
            <div class="analytics-card">
                <h3>Pending Tasks</h3>
                <div class="number">${pendingTasks.length}</div>
            </div>
        </div>
    `;
}

// Settings functionality
function loadSettings() {
    const settings = document.getElementById('settings');
    if (!settings) return;
    
    settings.innerHTML = `
        <div class="settings-section">
            <h3>Account Settings</h3>
            <div class="setting-item">
                <label>Name</label>
                <input type="text" value="User" />
            </div>
            <div class="setting-item">
                <label>Email</label>
                <input type="email" value="user@example.com" />
            </div>
        </div>
        <div class="settings-section">
            <h3>Preferences</h3>
            <div class="setting-item">
                <label>Theme</label>
                <select>
                    <option>Light</option>
                    <option selected>Dark</option>
                </select>
            </div>
            <div class="setting-item">
                <label>Notifications</label>
                <input type="checkbox" checked />
            </div>
        </div>
    `;
}

// Extension data integration
function loadExtensionData() {
    try {
        const extensionData = localStorage.getItem('drvynExtensionData');
        if (extensionData) {
            const data = JSON.parse(extensionData);
            displayExtensionData(data);
        }
    } catch (error) {
        console.error('Error loading extension data:', error);
    }
}

function displayExtensionData(data) {
    // Display today's stats
    const today = new Date().toISOString().split('T')[0];
    const todayStats = data.dailyStats[today] || {};
    
    // Calculate totals
    let totalWorkTime = 0;
    let totalDistractionTime = 0;
    
    Object.values(todayStats).forEach(site => {
        if (site.category === 'work') {
            totalWorkTime += site.timeSpent;
        } else if (site.category === 'distracting') {
            totalDistractionTime += site.timeSpent;
        }
    });
    
    // Update dashboard with extension data
    const workTimeElement = document.getElementById('workTime');
    const distractionTimeElement = document.getElementById('distractionTime');
    
    if (workTimeElement) {
        workTimeElement.textContent = formatTime(totalWorkTime / 60000);
    }
    
    if (distractionTimeElement) {
        distractionTimeElement.textContent = formatTime(totalDistractionTime / 60000);
    }
    
    // Display site list
    displaySiteList(todayStats);
}

function formatTime(minutes) {
    if (minutes < 1) return '< 1m';
    if (minutes < 60) return `${Math.round(minutes)}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = Math.round(minutes % 60);
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

function displaySiteList(todayStats) {
    const siteListElement = document.getElementById('siteList');
    if (!siteListElement) return;
    
    const sortedSites = Object.entries(todayStats)
        .sort(([,a], [,b]) => b.timeSpent - a.timeSpent)
        .slice(0, 10);
    
    if (sortedSites.length === 0) {
        siteListElement.innerHTML = '<div class="no-data">No activity today</div>';
        return;
    }
    
    const fragment = document.createDocumentFragment();
    sortedSites.forEach(([domain, data]) => {
        const siteItem = document.createElement('div');
        siteItem.className = 'site-item';
        siteItem.innerHTML = `
            <span class="site-domain">${domain}</span>
            <span class="site-time">${formatTime(data.timeSpent / 60000)}</span>
        `;
        fragment.appendChild(siteItem);
    });
    
    siteListElement.innerHTML = '';
    siteListElement.appendChild(fragment);
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal();
    }
});

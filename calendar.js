// Calendar JavaScript functionality

// Sample time blocks data
const TIME_BLOCKS = [
    {
        id: "1",
        title: "Deep Work - Code Review",
        startTime: "09:00",
        endTime: "10:30",
        duration: "1h 30m",
        category: "focus",
        color: "bg-category-focus"
    },
    {
        id: "2",
        title: "Team Standup",
        startTime: "10:30",
        endTime: "11:00",
        duration: "30m",
        category: "meeting",
        color: "bg-category-meeting"
    },
    {
        id: "3",
        title: "Project Planning",
        startTime: "11:15",
        endTime: "12:45",
        duration: "1h 30m",
        category: "work",
        color: "bg-category-work"
    },
    {
        id: "4",
        title: "Lunch Break",
        startTime: "12:45",
        endTime: "13:45",
        duration: "1h",
        category: "break",
        color: "bg-category-break"
    },
    {
        id: "5",
        title: "Client Presentation",
        startTime: "14:00",
        endTime: "15:30",
        duration: "1h 30m",
        category: "meeting",
        color: "bg-category-meeting"
    },
    {
        id: "6",
        title: "Email & Admin",
        startTime: "15:45",
        endTime: "16:30",
        duration: "45m",
        category: "work",
        color: "bg-category-work"
    }
];

const CATEGORIES = {
    work: { label: "Work", color: "bg-category-work" },
    meeting: { label: "Meeting", color: "bg-category-meeting" },
    personal: { label: "Personal", color: "bg-category-personal" },
    break: { label: "Break", color: "bg-category-break" },
    focus: { label: "Focus Time", color: "bg-category-focus" }
};

let currentDate = new Date();
let currentView = 'day';
let editingBlock = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeCalendar();
    setupEventListeners();
    renderCalendar();
});

function initializeCalendar() {
    updateCalendarTitle();
    renderTimeBlocks();
}

function setupEventListeners() {
    // Navigation buttons
    document.getElementById('prevBtn').addEventListener('click', () => navigateDate('prev'));
    document.getElementById('nextBtn').addEventListener('click', () => navigateDate('next'));
    document.getElementById('todayBtn').addEventListener('click', () => goToToday());
    
    // View mode buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            const view = button.dataset.view;
            setViewMode(view);
        });
    });
    
    // Dialog controls
    document.getElementById('closeDialog').addEventListener('click', closeDialog);
    document.getElementById('cancelBtn').addEventListener('click', closeDialog);
    document.getElementById('saveBtn').addEventListener('click', saveBlock);
    
    // Close dialog when clicking overlay
    document.getElementById('dialogOverlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeDialog();
        }
    });
}

function navigateDate(direction) {
    if (currentView === 'day') {
        currentDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
    } else if (currentView === 'week') {
        currentDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    } else if (currentView === 'month') {
        currentDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
    }
    
    updateCalendarTitle();
    renderCalendar();
}

function goToToday() {
    currentDate = new Date();
    updateCalendarTitle();
    renderCalendar();
}

function setViewMode(view) {
    currentView = view;
    
    // Update active button
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    
    // Show/hide views
    document.querySelectorAll('.day-view, .week-view, .month-view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(`${view}View`).classList.add('active');
    
    updateCalendarTitle();
    renderCalendar();
}

function updateCalendarTitle() {
    const titleElement = document.getElementById('calendarTitle');
    let title = '';
    
    if (currentView === 'day') {
        title = currentDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } else if (currentView === 'week') {
        const startOfWeek = new Date(currentDate);
        startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        title = `${startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
    } else {
        title = currentDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long'
        });
    }
    
    titleElement.textContent = title;
}

function renderCalendar() {
    if (currentView === 'day') {
        renderDayView();
    } else if (currentView === 'week') {
        renderWeekView();
    } else if (currentView === 'month') {
        renderMonthView();
    }
}

function renderDayView() {
    const timeBlocksContainer = document.getElementById('timeBlocks');
    timeBlocksContainer.innerHTML = '';
    
    // Add hour grid lines
    for (let i = 0; i < 12; i++) {
        const gridLine = document.createElement('div');
        gridLine.className = 'absolute w-full border-b border-border/30';
        gridLine.style.top = `${i * 80}px`;
        timeBlocksContainer.appendChild(gridLine);
    }
    
    // Render time blocks
    TIME_BLOCKS.forEach(block => {
        const blockElement = createTimeBlockElement(block);
        timeBlocksContainer.appendChild(blockElement);
    });
}

function renderWeekView() {
    const weekContent = document.getElementById('weekContent');
    weekContent.innerHTML = '';
    
    // Add time labels
    for (let i = 0; i < 12; i++) {
        const timeLabel = document.createElement('div');
        timeLabel.className = 'time-label';
        timeLabel.textContent = `${String(8 + i).padStart(2, '0')}:00`;
        timeLabel.style.height = '64px';
        weekContent.appendChild(timeLabel);
    }
    
    // Add day columns with sample events
    for (let day = 0; day < 7; day++) {
        const dayColumn = document.createElement('div');
        dayColumn.className = 'relative border-r border-border/50 last:border-r-0';
        
        // Add hour lines
        for (let i = 0; i < 12; i++) {
            const hourLine = document.createElement('div');
            hourLine.className = 'absolute w-full border-b border-border/30';
            hourLine.style.top = `${i * 64}px`;
            dayColumn.appendChild(hourLine);
        }
        
        // Add sample events for today
        if (day === currentDate.getDay()) {
            TIME_BLOCKS.slice(0, 2).forEach(block => {
                const eventElement = createWeekEventElement(block);
                dayColumn.appendChild(eventElement);
            });
        }
        
        weekContent.appendChild(dayColumn);
    }
}

function renderMonthView() {
    const monthContent = document.getElementById('monthContent');
    monthContent.innerHTML = '';
    
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - startDate.getDay());
    
    for (let i = 0; i < 42; i++) {
        const day = new Date(startDate);
        day.setDate(startDate.getDate() + i);
        
        const dayElement = createMonthDayElement(day);
        monthContent.appendChild(dayElement);
    }
}

function createTimeBlockElement(block) {
    const blockElement = document.createElement('div');
    blockElement.className = `time-block ${block.color}`;
    
    const startHour = parseInt(block.startTime.split(':')[0]);
    const startMinute = parseInt(block.startTime.split(':')[1]);
    const topPosition = (startHour - 8) * 80 + (startMinute / 60) * 80;
    const height = getBlockHeight(block.duration);
    
    blockElement.style.top = `${topPosition}px`;
    blockElement.style.height = `${height}px`;
    
    blockElement.innerHTML = `
        <div class="time-block-content">
            <div class="time-block-info">
                <h3 class="time-block-title">${block.title}</h3>
                <p class="time-block-time">${block.startTime} - ${block.endTime}</p>
                <p class="time-block-details">${block.duration} • ${CATEGORIES[block.category]?.label}</p>
            </div>
            <i class="fas fa-edit time-block-edit"></i>
        </div>
    `;
    
    blockElement.addEventListener('click', () => openEditDialog(block));
    
    return blockElement;
}

function createWeekEventElement(block) {
    const eventElement = document.createElement('div');
    eventElement.className = `absolute left-1 right-1 rounded p-2 cursor-pointer ${block.color} text-white text-xs`;
    
    const startHour = parseInt(block.startTime.split(':')[0]);
    const startMinute = parseInt(block.startTime.split(':')[1]);
    const topPosition = (startHour - 8) * 64 + (startMinute / 60) * 64;
    const height = Math.max(40, getBlockHeight(block.duration) * 0.6);
    
    eventElement.style.top = `${topPosition}px`;
    eventElement.style.height = `${height}px`;
    
    eventElement.innerHTML = `
        <div class="truncate font-medium">${block.title}</div>
        <div class="opacity-90">${block.startTime}</div>
    `;
    
    eventElement.addEventListener('click', () => openEditDialog(block));
    
    return eventElement;
}

function createMonthDayElement(day) {
    const dayElement = document.createElement('div');
    const isCurrentMonth = day.getMonth() === currentDate.getMonth();
    const isToday = day.toDateString() === new Date().toDateString();
    const isSelected = day.toDateString() === currentDate.toDateString();
    
    dayElement.className = `month-day ${!isCurrentMonth ? 'other-month' : ''}`;
    
    const dayNumber = document.createElement('div');
    dayNumber.className = `month-day-number ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`;
    dayNumber.textContent = day.getDate();
    
    dayElement.appendChild(dayNumber);
    
    // Add sample events for selected date
    if (isSelected) {
        const eventsContainer = document.createElement('div');
        eventsContainer.className = 'month-events';
        
        TIME_BLOCKS.slice(0, 3).forEach(block => {
            const eventElement = document.createElement('div');
            eventElement.className = `month-event ${block.color}`;
            eventElement.textContent = block.title;
            eventElement.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditDialog(block);
            });
            eventsContainer.appendChild(eventElement);
        });
        
        if (TIME_BLOCKS.length > 3) {
            const moreElement = document.createElement('div');
            moreElement.className = 'month-more';
            moreElement.textContent = `+${TIME_BLOCKS.length - 3} more`;
            eventsContainer.appendChild(moreElement);
        }
        
        dayElement.appendChild(eventsContainer);
    }
    
    dayElement.addEventListener('click', () => {
        currentDate = new Date(day);
        setViewMode('day');
    });
    
    return dayElement;
}

function getBlockHeight(duration) {
    const minutes = parseInt(duration.split('h')[0]) * 60 + (parseInt(duration.split('h')[1]?.replace('m', '')) || 0);
    return Math.max(60, minutes * 1.2);
}

function openEditDialog(block) {
    editingBlock = block;
    
    document.getElementById('taskTitle').value = block.title;
    document.getElementById('startTime').value = block.startTime;
    document.getElementById('endTime').value = block.endTime;
    document.getElementById('category').value = block.category;
    
    document.getElementById('dialogOverlay').classList.add('active');
}

function closeDialog() {
    document.getElementById('dialogOverlay').classList.remove('active');
    editingBlock = null;
}

function saveBlock() {
    if (!editingBlock) return;
    
    const title = document.getElementById('taskTitle').value;
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    const category = document.getElementById('category').value;
    
    // Update the block
    editingBlock.title = title;
    editingBlock.startTime = startTime;
    editingBlock.endTime = endTime;
    editingBlock.category = category;
    editingBlock.color = CATEGORIES[category]?.color || CATEGORIES.work.color;
    
    // Re-render the calendar
    renderCalendar();
    
    closeDialog();
} 
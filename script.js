// Main JavaScript for Dashboard functionality

document.addEventListener('DOMContentLoaded', function() {
    // Update greeting based on time of day
    updateGreeting();
    
    // Add event listeners
    setupEventListeners();
});

function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour < 12) {
        greeting = 'Good Morning';
    } else if (hour < 17) {
        greeting = 'Good Afternoon';
    } else {
        greeting = 'Good Evening';
    }
    
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        greetingElement.textContent = `${greeting}, demo`;
    }
}

function setupEventListeners() {
    // Schedule input functionality
    const scheduleInput = document.getElementById('scheduleInput');
    if (scheduleInput) {
        scheduleInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.value.trim()) {
                // Navigate to chat with the message
                const message = this.value.trim();
                localStorage.setItem('chatMessage', message);
                window.location.href = 'chat.html';
            }
        });
    }
    
    // Send button functionality
    const sendBtn = document.querySelector('.send-btn');
    if (sendBtn) {
        sendBtn.addEventListener('click', function() {
            const scheduleInput = document.getElementById('scheduleInput');
            if (scheduleInput && scheduleInput.value.trim()) {
                // Navigate to chat with the message
                const message = scheduleInput.value.trim();
                localStorage.setItem('chatMessage', message);
                window.location.href = 'chat.html';
            }
        });
    }
    
    // Quick action pills
    const pillButtons = document.querySelectorAll('.pill-btn');
    pillButtons.forEach(button => {
        button.addEventListener('click', function() {
            const scheduleInput = document.getElementById('scheduleInput');
            if (scheduleInput) {
                scheduleInput.value = this.textContent;
                scheduleInput.focus();
            }
        });
    });
    
    // Example buttons
    const exampleButtons = document.querySelectorAll('.example-btn');
    exampleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const scheduleInput = document.getElementById('scheduleInput');
            if (scheduleInput) {
                scheduleInput.value = this.textContent.replace(/"/g, '');
                scheduleInput.focus();
            }
        });
    });
    
    // Event cards
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        card.addEventListener('click', function() {
            // Navigate to calendar
            window.location.href = 'calendar.html';
        });
    });
    
    // Action buttons (microphone)
    const actionButtons = document.querySelectorAll('.action-btn:not(.send-btn)');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-microphone')) {
                // Handle voice input (placeholder)
                console.log('Voice input not implemented');
                alert('Voice input feature not implemented in this demo');
            }
        });
    });
    
    // Sign out link
    const signOutLink = document.querySelector('.sign-out-link');
    if (signOutLink) {
        signOutLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Sign out functionality not implemented in this demo');
        });
    }
}

function handleScheduleTask(query) {
    // Simulate scheduling a task
    console.log('Scheduling task:', query);
    
    // Show success message
    alert(`Scheduled sessions for: "${query}"`);
    
    // In a real implementation, this would:
    // 1. Send the query to an AI service
    // 2. Parse the response and create time blocks
    // 3. Add them to the calendar
    // 4. Show a success notification
} 
// Chat functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');

    // Sample responses for demo purposes
    const sampleResponses = [
        "I'll help you with that! Let me check your schedule and see what we can optimize.",
        "That's a great question! Based on your productivity patterns, I'd recommend scheduling that during your peak hours.",
        "I've analyzed your calendar and found some time slots that would work perfectly for this. Would you like me to suggest some options?",
        "I can help you schedule that! What's your preferred duration and any specific time constraints?",
        "Let me create a time block for that in your calendar. I'll make sure it doesn't conflict with your existing commitments.",
        "I've noticed you have some free time coming up. Would you like me to suggest when to schedule this task?",
        "I can help optimize your schedule for this. Should I look for the most productive time slots for you?",
        "That sounds important! Let me check your current workload and suggest the best time to tackle this."
    ];

    // Function to add a message to the chat
    function addMessage(content, isUser = false, timestamp = null) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
        
        const currentTime = timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        if (isUser) {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <div class="message-bubble">
                        <p>${content}</p>
                    </div>
                    <div class="message-time">${currentTime}</div>
                </div>
                <div class="message-avatar">
                    <span>D</span>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <div class="message-bubble">
                        <p>${content}</p>
                    </div>
                    <div class="message-time">${currentTime}</div>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Function to simulate bot response
    function simulateBotResponse(userMessage) {
        // Simulate typing delay
        setTimeout(() => {
            const randomResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
            addMessage(randomResponse, false);
        }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
    }

    // Handle send button click
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, true);
            chatInput.value = '';
            chatSendBtn.disabled = true;
            
            // Simulate bot response
            simulateBotResponse(message);
        }
    }

    // Event listeners
    chatSendBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Enable/disable send button based on input
    chatInput.addEventListener('input', function() {
        chatSendBtn.disabled = !this.value.trim();
    });

    // Handle chat action buttons
    const chatActionBtns = document.querySelectorAll('.chat-action-btn');
    chatActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-phone')) {
                alert('Voice call feature coming soon!');
            } else if (icon.classList.contains('fa-video')) {
                alert('Video call feature coming soon!');
            } else if (icon.classList.contains('fa-ellipsis-v')) {
                alert('More options coming soon!');
            }
        });
    });

    // Handle input action buttons
    const chatInputBtns = document.querySelectorAll('.chat-input-btn');
    chatInputBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-plus')) {
                alert('Attachment feature coming soon!');
            } else if (icon.classList.contains('fa-microphone')) {
                alert('Voice input feature coming soon!');
            }
        });
    });

    // Handle navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
        });
    });

    // Handle sign out
    const signOutLink = document.querySelector('.sign-out-link');
    if (signOutLink) {
        signOutLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Sign out functionality coming soon!');
        });
    }

    // Initialize send button state
    chatSendBtn.disabled = true;
    
    // Check if there's a message from the dashboard
    const incomingMessage = localStorage.getItem('chatMessage');
    if (incomingMessage) {
        // Clear the stored message
        localStorage.removeItem('chatMessage');
        
        // Add the user message
        addMessage(incomingMessage, true);
        
        // Simulate bot response
        simulateBotResponse(incomingMessage);
    }
}); 
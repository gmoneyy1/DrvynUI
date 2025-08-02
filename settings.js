// Settings page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching functionality
    const tabs = document.querySelectorAll('.settings-tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab + '-content').classList.add('active');
        });
    });

    // Toggle switch functionality
    const toggleSwitches = document.querySelectorAll('.toggle-switch input');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            // Handle toggle state changes
            console.log('Toggle changed:', this.checked);
        });
    });

    // Slider functionality
    const sliderTrack = document.querySelector('.slider-track');
    const sliderThumb = document.querySelector('.slider-thumb');
    const sliderFill = document.querySelector('.slider-fill');
    const sliderValue = document.querySelector('.slider-value');

    if (sliderTrack && sliderThumb && sliderFill && sliderValue) {
        let isDragging = false;

        sliderThumb.addEventListener('mousedown', function(e) {
            isDragging = true;
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        });

        function handleMouseMove(e) {
            if (!isDragging) return;
            
            const rect = sliderTrack.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
            
            updateSlider(percentage);
        }

        function handleMouseUp() {
            isDragging = false;
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        }

        function updateSlider(percentage) {
            sliderFill.style.width = percentage + '%';
            sliderThumb.style.left = percentage + '%';
            sliderValue.textContent = Math.round(percentage) + '%';
        }

        // Initialize slider at 50%
        updateSlider(50);
    }

    // Time input functionality
    const timeInputs = document.querySelectorAll('.time-input');
    timeInputs.forEach(input => {
        input.addEventListener('click', function() {
            // In a real app, this would open a time picker
            console.log('Time input clicked:', this.querySelector('span').textContent);
        });
    });

    // Dropdown input functionality
    const dropdownInputs = document.querySelectorAll('.dropdown-input');
    dropdownInputs.forEach(input => {
        input.addEventListener('click', function() {
            // In a real app, this would open a dropdown
            console.log('Dropdown clicked:', this.querySelector('span').textContent);
        });
    });

    // Site item functionality
    const siteItems = document.querySelectorAll('.site-item');
    siteItems.forEach(item => {
        const toggle = item.querySelector('.toggle-switch input');
        if (toggle) {
            toggle.addEventListener('change', function() {
                const siteName = item.querySelector('.site-name').textContent;
                console.log('Site toggle changed:', siteName, this.checked);
            });
        }
    });

    // Save changes button functionality
    const saveBtn = document.querySelector('.save-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            // Simulate saving changes
            this.textContent = 'Saving...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Saved!';
                setTimeout(() => {
                    this.textContent = 'Save Changes';
                    this.disabled = false;
                }, 1000);
            }, 1500);
        });
    }

    // Navigation functionality
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
        });
    });

    // Sign out functionality
    const signOutLink = document.querySelector('.sign-out-link');
    if (signOutLink) {
        signOutLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Sign out functionality coming soon!');
        });
    }

    // Support links functionality
    const supportLinks = document.querySelectorAll('.setting-item');
    supportLinks.forEach(link => {
        const text = link.querySelector('h3');
        if (text && (text.textContent === 'Help Center' || text.textContent === 'Contact Support')) {
            link.addEventListener('click', function() {
                alert(text.textContent + ' functionality coming soon!');
            });
        }
    });

    // Update last saved time
    function updateLastSaved() {
        const lastSaved = document.querySelector('.last-saved');
        if (lastSaved) {
            const now = new Date();
            const minutes = Math.floor((now.getTime() - Date.now()) / 60000);
            lastSaved.textContent = `Last saved: ${Math.abs(minutes)} min ago`;
        }
    }

    // Update last saved time every minute
    setInterval(updateLastSaved, 60000);
}); 
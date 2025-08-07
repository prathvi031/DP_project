// Dashboard page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    if (!localStorage.getItem('user')) {
        window.location.href = 'login.html';
        return;
    }

    // Get user data
    const user = JSON.parse(localStorage.getItem('user'));
    
    // Update user information
    document.getElementById('userName').textContent = user.name;
    document.getElementById('refereeID').textContent = user.id;

    // Initialize event handlers
    initializeEventHandlers();
    
    // Load events
    loadEvents();
    
    // Load license information
    loadLicenseInfo();
});

function initializeEventHandlers() {
    // Register for event button
    document.querySelector('.action-btn.primary').addEventListener('click', () => {
        // In a real application, this would open a modal or redirect to event registration form
        alert('Event registration functionality will be implemented in the next phase.');
    });

    // Download license button
    document.querySelector('.action-btn.secondary').addEventListener('click', () => {
        // In a real application, this would trigger license download
        alert('License download functionality will be implemented in the next phase.');
    });

    // Logout button
    document.querySelector('.logout').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    });
}

function loadEvents() {
    // Simulate loading events
    const eventsGrid = document.querySelector('.events-grid');
    
    // In a real application, this would fetch events from your API
    const events = simulateEvents();
    
    events.forEach(event => {
        const eventCard = createEventCard(event);
        eventsGrid.appendChild(eventCard);
    });
}

function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    
    card.innerHTML = `
        <div class="event-header">
            <h4>${event.name}</h4>
            <span class="status ${event.status}">${event.status}</span>
        </div>
        <p class="event-date">${event.date}</p>
        <p class="event-location">${event.location}</p>
        <div class="event-actions">
            <button class="btn register-btn" onclick="handleEventAction('${event.id}', 'register')">
                Register
            </button>
            <button class="btn unregister-btn" onclick="handleEventAction('${event.id}', 'unregister')">
                Unregister
            </button>
        </div>
    `;

    return card;
}

function handleEventAction(eventId, action) {
    // In a real application, this would make an API call to register/unregister
    alert(`This functionality will be implemented in the next phase.\n\nAction: ${action}\nEvent ID: ${eventId}`);
}

function loadLicenseInfo() {
    // In a real application, this would fetch license info from your API
    const licenseInfo = simulateLicenseInfo();
    
    document.getElementById('licenseNumber').textContent = licenseInfo.number;
    document.getElementById('expiryDate').textContent = licenseInfo.expiryDate;

    // Update license status icon
    const statusIcon = document.querySelector('.license-status i');
    statusIcon.style.color = licenseInfo.status === 'Active' ? '#2ecc71' : '#e74c3c';
}

// Simulate data functions
function simulateEvents() {
    return [
        {
            id: '1',
            name: 'National Championship',
            date: 'Oct 15, 2025',
            location: 'National Stadium',
            status: 'Active'
        },
        {
            id: '2',
            name: 'Regional Tournament',
            date: 'Nov 5, 2025',
            location: 'Regional Sports Complex',
            status: 'Active'
        }
    ];
}

function simulateLicenseInfo() {
    return {
        number: 'R123456',
        expiryDate: 'Dec 31, 2025',
        status: 'Active'
    };
}

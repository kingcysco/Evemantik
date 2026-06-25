document.addEventListener('DOMContentLoaded', function() {
    // Filter chips interaction
    const filterButtons = document.querySelectorAll('.filter-chips button');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => {
                b.classList.remove('btn-dark');
                b.classList.add('btn-light', 'text-muted');
            });
            this.classList.remove('btn-light', 'text-muted');
            this.classList.add('btn-dark');
            
            console.log('Filtering by:', this.textContent);
        });
    });

    // Mark as read functionality
    const markAllReadBtn = document.querySelector('button:has(.bi-check2-all)');
    markAllReadBtn.addEventListener('click', function() {
        const unreadCards = document.querySelectorAll('.notification-card[class*="unread-"]');
        unreadCards.forEach(card => {
            // Remove unread classes
            card.className = 'notification-card p-3 mb-3 d-flex align-items-start border';
            // Remove dot indicator
            const dot = card.querySelector('.dot-indicator');
            if (dot) dot.remove();
            // Reset icon container
            const iconCont = card.querySelector('.notif-icon-container');
            iconCont.className = 'notif-icon-container bg-light text-muted rounded p-2 me-3';
        });
        
        // Update unread count text
        const unreadText = document.querySelector('.notifications-container p.text-muted');
        if (unreadText) unreadText.textContent = '0 unread notifications';
    });

    // Individual notification click
    const notifCards = document.querySelectorAll('.notification-card');
    notifCards.forEach(card => {
        card.addEventListener('click', function() {
            console.log('Notification clicked:', this.querySelector('h6').textContent);
            // Could add logic to mark this specific one as read
        });
    });
});

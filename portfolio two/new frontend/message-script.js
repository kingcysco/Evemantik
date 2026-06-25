document.addEventListener('DOMContentLoaded', function() {
    // Handle message item clicks
    const messageItems = document.querySelectorAll('.message-item');
    messageItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            messageItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // In a real app, this would load the chat for the selected user
            console.log('Loading chat for:', this.querySelector('h6').textContent);
        });
    });

    // Handle send message
    const sendBtn = document.querySelector('.chat-footer button');
    const chatInput = document.querySelector('.chat-footer input');
    const chatBody = document.querySelector('.chat-body');

    function sendMessage() {
        const text = chatInput.value.trim();
        if (text) {
            const now = new Date();
            const time = now.getHours() + ':' + (now.getMinutes() < 10 ? '0' : '') + now.getMinutes() + ' ' + (now.getHours() >= 12 ? 'PM' : 'AM');
            
            const messageHtml = `
                <div class="message-group mb-4 text-end">
                    <div class="message-bubble sent p-3 mb-1 d-inline-block text-start">
                        ${text}
                    </div>
                    <div class="text-muted extra-small me-1">${time}</div>
                </div>
            `;
            
            chatBody.insertAdjacentHTML('beforeend', messageHtml);
            chatInput.value = '';
            
            // Scroll to bottom
            chatBody.scrollTop = chatBody.scrollHeight;
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Mobile sidebar toggle fix (if needed beyond Bootstrap's data-bs-toggle)
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    // Auto-scroll chat to bottom on load
    chatBody.scrollTop = chatBody.scrollHeight;
});

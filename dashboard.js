// dashboard.js - For dashboard logout only

document.addEventListener('DOMContentLoaded', function() {
    
    // Handle logout button click
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show confirmation modal
            const modal = document.getElementById('logoutModal');
            if (modal) {
                modal.style.display = 'flex';
                
                // Handle cancel button
                const cancelBtn = modal.querySelector('.cancel-btn');
                if (cancelBtn) {
                    cancelBtn.addEventListener('click', function() {
                        modal.style.display = 'none';
                    });
                }
                
                // Handle confirm logout button
                const confirmBtn = modal.querySelector('.confirm-btn');
                if (confirmBtn) {
                    confirmBtn.addEventListener('click', function() {
                        // Show loading state
                        this.textContent = 'Logging out...';
                        this.disabled = true;
                        
                        // Clear user data from localStorage
                        localStorage.removeItem('plastiCycleUser');
                        
                        // Redirect to signup page
                        setTimeout(() => {
                            window.location.href = 'index.html';
                        }, 500);
                    });
                }
                
                // Close modal when clicking outside
                modal.addEventListener('click', function(e) {
                    if (e.target === modal) {
                        modal.style.display = 'none';
                    }
                });
            }
        });
    }
});
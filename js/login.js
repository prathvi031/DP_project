// Login page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const togglePasswordBtn = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('password');

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePasswordBtn.classList.toggle('fa-eye');
        togglePasswordBtn.classList.toggle('fa-eye-slash');
    });

    // Handle login form submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = passwordInput.value;

        try {
            // Here you would typically make an API call to authenticate
            // For now, we'll simulate a successful login
            const response = await simulateLogin(email, password);
            
            if (response.success) {
                // Save user data to localStorage
                localStorage.setItem('user', JSON.stringify({
                    email: email,
                    role: 'coach',
                    name: 'John Doe', // This would come from the API response
                    id: '123456' // This would come from the API response
                }));
                
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid credentials. Please try again.');
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('An error occurred during login. Please try again.');
        }
    });

    // Simulate login API call
    function simulateLogin(email, password) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // In a real application, this would check against your database
                resolve({
                    success: email === 'test@example.com' && password === 'password123'
                });
            }, 1000);
        });
    }
});

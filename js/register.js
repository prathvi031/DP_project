// Registration page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    const passwordInputs = document.querySelectorAll('input[type="password"]');

    // Toggle password visibility for both password fields
    togglePasswordBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const type = passwordInputs[index].getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInputs[index].setAttribute('type', type);
            btn.classList.toggle('fa-eye');
            btn.classList.toggle('fa-eye-slash');
        });
    });

    // Handle registration form submission
    registrationForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            licenseNumber: document.getElementById('licenseNumber').value,
            password: document.getElementById('password').value,
            confirmPassword: document.getElementById('confirmPassword').value,
            terms: document.getElementById('terms').checked
        };

        // Basic validation
        if (!formData.terms) {
            alert('Please accept the Terms and Conditions.');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        try {
            // Here you would typically make an API call to register the user
            // For now, we'll simulate a successful registration
            const response = await simulateRegistration(formData);
            
            if (response.success) {
                alert('Registration successful! Please check your email for the invitation link.');
                window.location.href = 'login.html';
            } else {
                alert(response.message || 'Registration failed. Please try again.');
            }
        } catch (error) {
            console.error('Registration error:', error);
            alert('An error occurred during registration. Please try again.');
        }
    });

    // Simulate registration API call
    function simulateRegistration(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // In a real application, this would validate and save to database
                resolve({
                    success: true,
                    message: 'Registration successful!'
                });
            }, 1000);
        });
    }
});

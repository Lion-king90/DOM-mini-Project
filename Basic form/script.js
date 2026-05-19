let isLoginMode = false;
    const msg = document.getElementById('message');

    function toggleForm() {
        isLoginMode = !isLoginMode;
        document.getElementById('form-title').innerText = isLoginMode ? 'Login' : 'Sign Up';
        document.getElementById('signup-fields').style.display = isLoginMode ? 'none' : 'block';
        document.getElementById('main-btn').innerText = isLoginMode ? 'Login' : 'Sign Up';
        document.getElementById('toggle-text').innerText = isLoginMode ? 'Need an account? Sign Up' : 'Already have an account? Login';
        msg.innerText = "";
    }

    function handleSubmit() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (isLoginMode) {
            // LOGIN LOGIC
            if (!storedUser) {
                msg.innerText = "No account found. Please sign up first.";
            } else if (storedUser.email === email && storedUser.password === password) {
                msg.style.color = "green";
                msg.innerText = "Login successful! Welcome, " + storedUser.username;
            } else {
                msg.style.color = "red";
                msg.innerText = "Invalid email or password.";
            }
        } else {
            // SIGN UP LOGIC
            const username = document.getElementById('username').value;
            const contact = document.getElementById('contact').value;

            if (!username || !email || !contact || !password) {
                msg.innerText = "Please fill in all fields.";
                return;
            }

            const userData = { username, email, contact, password };
            localStorage.setItem('user', JSON.stringify(userData));
            
            msg.style.color = "green";
            msg.innerText = "Sign up successful! Please login.";
            
            // Switch to login page after brief delay
            setTimeout(toggleForm, 1500);
        }
    }
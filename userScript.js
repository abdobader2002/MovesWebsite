const users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = null;

const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});

function showAlert(message, type) {
    const alertContainer = document.getElementById('alert-container');
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" onclick="this.parentElement.remove()">×</button>
    `;
    alertContainer.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Register Form Handler
document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const username = document.getElementById('registerUsername').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        showAlert('Passwords do not match.', 'danger');
        return;
    }

    const existingUser = users.find(user => user.username === username);
    if (existingUser) {
        showAlert('Username already exists. Please choose another one.', 'danger');
        return;
    }

    users.push({ fullName, username, email, password, role: 'user' });
    localStorage.setItem('users', JSON.stringify(users)); // Save to storage

    showAlert('Registration successful! You can now log in.', 'success');
    document.getElementById('registerForm').reset();

    // Switch to login view
    setTimeout(() => {
        container.classList.remove('active');
    }, 1500);
});

// Login Form Handler
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    // In a real app, you would fetch from DB. For now, check local array OR seeded admin
    // Simple hardcoded admin for specific request
    if (username === 'admin' && password === 'admin') {
        const adminUser = { fullName: 'Administrator', username: 'admin', role: 'admin' };
        localStorage.setItem('currentUserRole', 'admin');
        localStorage.setItem('currentUsername', 'Administrator');
        // Also store full object for completeness
        localStorage.setItem('currentUser', JSON.stringify(adminUser));

        showAlert('Login successful! Welcome Admin!', 'success');
        setTimeout(() => {
            window.location.href = 'index2.html';
        }, 1000);
        return;
    }

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUserRole', 'user');
        localStorage.setItem('currentUsername', user.fullName);
        localStorage.setItem('currentUser', JSON.stringify(user));

        showAlert(`Login successful! Welcome ${user.fullName}!`, 'success');
        document.getElementById('loginForm').reset();

        setTimeout(() => {
            window.location.href = 'index2.html';
        }, 1000);
    } else {
        showAlert('Invalid username or password.', 'danger');
    }
});
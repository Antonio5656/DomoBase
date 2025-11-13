// js/auth.js
export function initAuth(app) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logoutBtn');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => handleLogin(e, app));
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => handleRegister(e, app));
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => handleLogout(e, app));
    }

    setupModalNavigation();
}

function handleLogin(e, app) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const user = app.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        app.currentUser = user;
        app.saveData();
        app.checkAuthState();
        hideModal(document.getElementById('loginModal'));
        showSuccess('¡Bienvenido de nuevo!');
    } else {
        showError('Correo electrónico o contraseña incorrectos');
    }
}

function handleRegister(e, app) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (password !== confirmPassword) {
        showError('Las contraseñas no coinciden');
        return;
    }

    if (app.users.find(user => user.email === email)) {
        showError('Ya existe un usuario con este correo electrónico');
        return;
    }

    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        phone,
        password,
        rating: 0,
        joinDate: new Date().toISOString()
    };

    app.users.push(newUser);
    app.currentUser = newUser;
    app.saveData();
    
    document.getElementById('registerSuccess').style.display = 'block';
    
    setTimeout(() => {
        app.checkAuthState();
        hideModal(document.getElementById('registerModal'));
        showSuccess('¡Registro exitoso! Bienvenido a Of Everything');
    }, 1500);
}

function handleLogout(e, app) {
    e.preventDefault();
    app.currentUser = null;
    app.saveData();
    app.checkAuthState();
    showSuccess('Sesión cerrada correctamente');
}

function setupModalNavigation() {
    const showLoginFromRegister = document.getElementById('showLoginFromRegister');
    const showRegisterFromLogin = document.getElementById('showRegisterFromLogin');

    if (showLoginFromRegister) {
        showLoginFromRegister.addEventListener('click', (e) => {
            e.preventDefault();
            hideModal(document.getElementById('registerModal'));
            showModal(document.getElementById('loginModal'));
        });
    }

    if (showRegisterFromLogin) {
        showRegisterFromLogin.addEventListener('click', (e) => {
            e.preventDefault();
            hideModal(document.getElementById('loginModal'));
            showModal(document.getElementById('registerModal'));
        });
    }
}

// Utilidades
function showModal(modal) {
    modal.style.display = 'flex';
}

function hideModal(modal) {
    modal.style.display = 'none';
}

function showError(message) {
    // Implementar sistema de notificaciones
    alert(message);
}

function showSuccess(message) {
    // Implementar sistema de notificaciones
    alert(message);
}
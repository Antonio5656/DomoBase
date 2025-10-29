// app.js - Of Everything
class OfEverythingApp {
    constructor() {
        this.db = {
            users: JSON.parse(localStorage.getItem('ofEverythingUsers')) || [],
            products: JSON.parse(localStorage.getItem('ofEverythingProducts')) || [],
            currentUser: null
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthentication();
        console.log('🛒 Of Everything App inicializado');
    }

    setupEventListeners() {
        // Botones de autenticación
        document.getElementById('loginBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('loginModal');
        });

        document.getElementById('registerBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('registerModal');
        });

        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // Formularios
        document.getElementById('loginForm')?.addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm')?.addEventListener('submit', (e) => this.handleRegister(e));
        document.getElementById('addProductForm')?.addEventListener('submit', (e) => this.handleAddProduct(e));
        document.getElementById('profileForm')?.addEventListener('submit', (e) => this.handleUpdateProfile(e));

        // Botones de registro especiales
        document.getElementById('heroRegisterBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('registerModal');
        });

        document.getElementById('sellerRegisterBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('registerModal');
            document.getElementById('userType').value = 'seller';
        });

        document.getElementById('buyerRegisterBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('registerModal');
            document.getElementById('userType').value = 'buyer';
        });

        document.getElementById('ctaRegisterBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('registerModal');
        });

        document.getElementById('exploreProductsBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            if (!this.db.currentUser) {
                alert('Por favor, regístrate o inicia sesión para explorar productos.');
                this.showModal('registerModal');
            }
        });

        // Navegación entre modales
        document.getElementById('switchToRegister')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.hideModal('loginModal');
            this.showModal('registerModal');
        });

        document.getElementById('switchToLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.hideModal('registerModal');
            this.showModal('loginModal');
        });

        // Cerrar modales
        document.querySelectorAll('.close-modal').forEach(button => {
            button.addEventListener('click', () => {
                this.hideAllModals();
            });
        });

        // Cerrar modal al hacer clic fuera
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideAllModals();
                }
            });
        });

        // Navegación del dashboard
        document.querySelectorAll('.dashboard-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchTab(tab.dataset.tab);
            });
        });

        // Navegación suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    showModal(modalId) {
        this.hideAllModals();
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }

    hideAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
        document.body.style.overflow = 'auto';
    }

    async handleRegister(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        const userData = {
            name: document.getElementById('registerName').value,
            email: document.getElementById('registerEmail').value,
            password: document.getElementById('registerPassword').value,
            type: document.getElementById('userType').value
        };

        try {
            // Simular registro exitoso
            const user = {
                id: Date.now().toString(),
                ...userData,
                createdAt: new Date().toISOString(),
                rating: 0
            };
            
            this.db.users.push(user);
            this.db.currentUser = user;
            localStorage.setItem('ofEverythingUsers', JSON.stringify(this.db.users));
            localStorage.setItem('authToken', 'simulated-token');
            localStorage.setItem('userData', JSON.stringify(user));

            this.showSuccess('registerSuccess');
            setTimeout(() => {
                this.hideAllModals();
                this.showDashboard();
                e.target.reset();
            }, 1500);

        } catch (error) {
            alert('Error en el registro: ' + error.message);
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const credentials = {
            email: document.getElementById('loginEmail').value,
            password: document.getElementById('loginPassword').value
        };

        try {
            // Simular login exitoso
            const user = this.db.users.find(u => u.email === credentials.email);
            
            if (user && user.password === credentials.password) {
                this.db.currentUser = user;
                localStorage.setItem('authToken', 'simulated-token');
                localStorage.setItem('userData', JSON.stringify(user));

                this.showSuccess('loginSuccess');
                setTimeout(() => {
                    this.hideAllModals();
                    this.showDashboard();
                    e.target.reset();
                }, 1500);
            } else {
                alert('Credenciales incorrectas. Usa: email: test@test.com, password: password');
            }

        } catch (error) {
            alert('Error en el login: ' + error.message);
        }
    }

    async handleAddProduct(e) {
        e.preventDefault();
        
        const productData = {
            name: document.getElementById('productName').value,
            description: document.getElementById('productDescription').value,
            price: parseFloat(document.getElementById('productPrice').value),
            category: document.getElementById('productCategory').value,
            image_url: document.getElementById('productImage').value || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&w=400'
        };

        try {
            const product = {
                id: Date.now().toString(),
                ...productData,
                sellerId: this.db.currentUser.id,
                sellerName: this.db.currentUser.name,
                active: true,
                createdAt: new Date().toISOString()
            };
            
            this.db.products.push(product);
            localStorage.setItem('ofEverythingProducts', JSON.stringify(this.db.products));

            this.showSuccess('productSuccess');
            this.updateUserProducts();
            e.target.reset();

        } catch (error) {
            alert('Error agregando producto: ' + error.message);
        }
    }

    async handleUpdateProfile(e) {
        e.preventDefault();
        
        const updates = {
            name: document.getElementById('profileName').value,
            email: document.getElementById('profileEmail').value,
            phone: document.getElementById('profilePhone').value,
            address: document.getElementById('profileAddress').value,
            bio: document.getElementById('profileBio').value
        };

        try {
            const userIndex = this.db.users.findIndex(u => u.id === this.db.currentUser.id);
            if (userIndex !== -1) {
                this.db.users[userIndex] = { ...this.db.users[userIndex], ...updates };
                this.db.currentUser = this.db.users[userIndex];
                
                localStorage.setItem('ofEverythingUsers', JSON.stringify(this.db.users));
                localStorage.setItem('userData', JSON.stringify(this.db.currentUser));

                this.showSuccess('profileSuccess');
            }
        } catch (error) {
            alert('Error actualizando perfil: ' + error.message);
        }
    }

    showSuccess(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.style.display = 'block';
            setTimeout(() => {
                element.style.display = 'none';
            }, 3000);
        }
    }

    checkAuthentication() {
        const token = localStorage.getItem('authToken');
        const
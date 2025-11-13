// js/app.js
import { initAuth } from './auth.js';
import { initProducts } from './products.js';
import { initDashboard } from './dashboard.js';
import { initMap } from './map.js';

class OfEverythingApp {
    constructor() {
        this.currentUser = null;
        this.products = [];
        this.users = [];
        this.init();
    }

    init() {
        this.loadData();
        initAuth(this);
        initProducts(this);
        initDashboard(this);
        this.setupEventListeners();
        this.checkAuthState();
    }

    loadData() {
        this.users = JSON.parse(localStorage.getItem('ofEverythingUsers')) || [];
        this.products = JSON.parse(localStorage.getItem('ofEverythingProducts')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('ofEverythingCurrentUser')) || null;
    }

    saveData() {
        localStorage.setItem('ofEverythingUsers', JSON.stringify(this.users));
        localStorage.setItem('ofEverythingProducts', JSON.stringify(this.products));
        if (this.currentUser) {
            localStorage.setItem('ofEverythingCurrentUser', JSON.stringify(this.currentUser));
        } else {
            localStorage.removeItem('ofEverythingCurrentUser');
        }
    }

    setupEventListeners() {
        // Event listeners globales
        document.addEventListener('DOMContentLoaded', () => {
            this.createSampleData();
        });
    }

    checkAuthState() {
        const mainContent = document.getElementById('mainContent');
        const userDashboard = document.getElementById('userDashboard');
        const loginBtn = document.getElementById('loginBtn');
        const registerBtn = document.getElementById('registerBtn');
        const logoutBtn = document.getElementById('logoutBtn');

        if (this.currentUser) {
            mainContent.style.display = 'none';
            userDashboard.style.display = 'block';
            loginBtn.style.display = 'none';
            registerBtn.style.display = 'none';
            logoutBtn.style.display = 'inline-block';
        } else {
            mainContent.style.display = 'block';
            userDashboard.style.display = 'none';
            loginBtn.style.display = 'inline-block';
            registerBtn.style.display = 'inline-block';
            logoutBtn.style.display = 'none';
        }
    }

    createSampleData() {
        if (this.products.length === 0) {
            const sampleProducts = [
                {
                    id: '1',
                    sellerId: 'sample-seller',
                    name: 'iPhone 13 Pro 256GB',
                    description: 'iPhone 13 Pro en perfecto estado, con 256GB de almacenamiento.',
                    category: 'electronics',
                    price: 899,
                    images: [],
                    date: new Date().toISOString(),
                    status: 'active'
                },
                {
                    id: '2',
                    sellerId: 'sample-seller',
                    name: 'Apartamento en Zona Norte',
                    description: 'Amplio apartamento de 3 habitaciones, 2 baños.',
                    category: 'properties',
                    type: 'apartamento',
                    price: 250000,
                    area: 120,
                    rooms: 3,
                    bathrooms: 2,
                    address: 'Zona Norte, Ciudad',
                    features: ['parking', 'security'],
                    images: [],
                    date: new Date().toISOString(),
                    status: 'active'
                }
            ];
            this.products.push(...sampleProducts);
            this.saveData();
        }
    }
}

// Inicializar la aplicación
const app = new OfEverythingApp();
window.app = app;
// En tu archivo HTML, actualiza el JavaScript:

// Configuración de la API
const API_BASE_URL = 'http://localhost:3000/api';

// Función para hacer requests autenticados
async function apiRequest(url, options = {}) {
    const token = localStorage.getItem('authToken');
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers
    });
    
    if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    
    return response.json();
}

// Registro actualizado
document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const userData = {
        name: document.getElementById('registerName').value,
        email: document.getElementById('registerEmail').value,
        password: document.getElementById('registerPassword').value,
        type: document.getElementById('userType').value
    };
    
    try {
        const result = await apiRequest('/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
        
        // Guardar token y datos de usuario
        localStorage.setItem('authToken', result.token);
        localStorage.setItem('userData', JSON.stringify(result.user));
        
        document.getElementById('registerSuccess').style.display = 'block';
        setTimeout(() => {
            document.getElementById('registerModal').style.display = 'none';
            document.getElementById('registerSuccess').style.display = 'none';
            document.getElementById('registerForm').reset();
            showDashboard();
        }, 1500);
    } catch (error) {
        alert('Error en el registro: ' + error.message);
    }
});

// Login actualizado
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const credentials = {
        email: document.getElementById('loginEmail').value,
        password: document.getElementById('loginPassword').value
    };
    
    try {
        const result = await apiRequest('/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
        
        // Guardar token y datos de usuario
        localStorage.setItem('authToken', result.token);
        localStorage.setItem('userData', JSON.stringify(result.user));
        
        document.getElementById('loginSuccess').style.display = 'block';
        setTimeout(() => {
            document.getElementById('loginModal').style.display = 'none';
            document.getElementById('loginSuccess').style.display = 'none';
            document.getElementById('loginForm').reset();
            showDashboard();
        }, 1500);
    } catch (error) {
        alert('Error en el login: ' + error.message);
    }
});

// Agregar producto actualizado
document.getElementById('addProductForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseFloat(document.getElementById('productPrice').value),
        category: document.getElementById('productCategory').value,
        imageUrl: document.getElementById('productImage').value
    };
    
    try {
        await apiRequest('/products', {
            method: 'POST',
            body: JSON.stringify(productData)
        });
        
        document.getElementById('productSuccess').style.display = 'block';
        document.getElementById('addProductForm').reset();
        updateUserProducts();
        
        setTimeout(() => {
            document.getElementById('productSuccess').style.display = 'none';
        }, 2000);
    } catch (error) {
        alert('Error agregando producto: ' + error.message);
    }
});

// Cargar productos del usuario
async function updateUserProducts() {
    try {
        const products = await apiRequest('/user/products');
        const productsGrid = document.getElementById('userProductsGrid');
        const activeProducts = document.getElementById('activeProducts');
        
        activeProducts.textContent = products.length;
        
        productsGrid.innerHTML = '';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image" style="background-image: url('${product.imageUrl || product.image_url || 'https://via.placeholder.com/300x200?text=Sin+Imagen'}')"></div>
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p>${product.description.substring(0, 50)}...</p>
                    <div class="product-price">$${product.price}</div>
                </div>
            `;
            productsGrid.appendChild(productCard);
        });
    } catch (error) {
        console.error('Error cargando productos:', error);
    }
}

// Actualizar perfil
document.getElementById('profileForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const updates = {
        name: document.getElementById('profileName').value,
        email: document.getElementById('profileEmail').value,
        phone: document.getElementById('profilePhone').value,
        address: document.getElementById('profileAddress').value,
        bio: document.getElementById('profileBio').value
    };
    
    try {
        await apiRequest('/profile', {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
        
        document.getElementById('profileSuccess').style.display = 'block';
        setTimeout(() => {
            document.getElementById('profileSuccess').style.display = 'none';
        }, 2000);
    } catch (error) {
        alert('Error actualizando perfil: ' + error.message);
    }
});

// Verificar autenticación al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
        TiendaBienesOnlineDB.currentUser = JSON.parse(userData);
        showDashboard();
    } else {
        showMainContent();
    }
});
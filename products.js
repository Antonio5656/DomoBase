// js/products.js
export function initProducts(app) {
    loadPublicProducts(app);
    setupProductFilters(app);
}

export function loadPublicProducts(app) {
    const grid = document.getElementById('publicProductsGrid');
    if (!grid) return;

    const categoryFilter = document.getElementById('categoryFilter')?.value || '';
    const sortFilter = document.getElementById('sortFilter')?.value || 'newest';

    let filteredProducts = app.products.filter(product => product.status === 'active');
    
    if (categoryFilter) {
        filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
    }

    // Ordenar
    switch(sortFilter) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
        default:
            filteredProducts.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
    }

    grid.innerHTML = '';
    filteredProducts.forEach(product => {
        const seller = app.users.find(u => u.id === product.sellerId);
        const productCard = createProductCard(product, seller, false, app);
        grid.appendChild(productCard);
    });
}

function setupProductFilters(app) {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');

    if (categoryFilter) {
        categoryFilter.addEventListener('change', () => loadPublicProducts(app));
    }

    if (sortFilter) {
        sortFilter.addEventListener('change', () => loadPublicProducts(app));
    }
}

export function createProductCard(product, seller, isOwner = false, app) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;

    const categoryClass = `category-${product.category}`;
    
    card.innerHTML = `
        <div class="product-image">
            ${product.images && product.images.length > 0 ? 
                `<img src="${product.images[0]}" alt="${product.name}" onerror="this.style.display='none'; this.parentNode.innerHTML='<div class=\"no-image\">🏠</div>'">` : 
                `<div class="no-image">🏠</div>`
            }
        </div>
        <div class="product-info">
            <span class="category-badge ${categoryClass}">${getCategoryName(product.category)}</span>
            <h4>${product.name}</h4>
            <p class="product-description">${product.description.substring(0, 100)}...</p>
            <div class="product-price">$${product.price.toLocaleString()}</div>
            ${product.type ? `<div class="product-type">Tipo: ${product.type}</div>` : ''}
            ${product.area ? `<div class="product-area">Área: ${product.area} m²</div>` : ''}
            <div class="product-seller">Vendedor: ${seller ? seller.name : 'Anónimo'}</div>
            <div class="product-actions">
                ${!isOwner ? 
                    `<button class="btn btn-primary btn-small contact-seller">Contactar</button>` : 
                    `<button class="btn btn-outline btn-small edit-product">Editar</button>
                     <button class="btn btn-outline btn-small delete-product">Eliminar</button>`
                }
            </div>
        </div>
    `;

    // Event listeners
    if (isOwner) {
        card.querySelector('.edit-product').addEventListener('click', () => editProduct(product.id, app));
        card.querySelector('.delete-product').addEventListener('click', () => deleteProduct(product.id, app));
    } else {
        card.querySelector('.contact-seller').addEventListener('click', () => contactSeller(product.id, app));
    }

    return card;
}

function getCategoryName(category) {
    const categories = {
        'electronics': 'Electrónicos',
        'fashion': 'Moda',
        'home': 'Hogar',
        'vehicles': 'Vehículos',
        'properties': 'Propiedades',
        'services': 'Servicios'
    };
    return categories[category] || 'Otros';
}

function editProduct(productId, app) {
    alert('Funcionalidad de edición en desarrollo');
}

function deleteProduct(productId, app) {
    if (confirm('¿Estás seguro de que quieres eliminar esta propiedad?')) {
        const index = app.products.findIndex(p => p.id === productId);
        if (index !== -1) {
            app.products.splice(index, 1);
            app.saveData();
            loadUserProducts(app); // Recargar productos del usuario
        }
    }
}

function contactSeller(productId, app) {
    const product = app.products.find(p => p.id === productId);
    const seller = app.users.find(u => u.id === product.sellerId);
    
    if (seller) {
        alert(`Información de contacto:\nVendedor: ${seller.name}\nEmail: ${seller.email}\nTeléfono: ${seller.phone}`);
    } else {
        alert('Información del vendedor no disponible');
    }
}
// config.js - Of Everything
const CONFIG = {
    // URL del backend
    API_BASE_URL: 'http://localhost:3000/api',
    
    // Información de la aplicación
    APP_NAME: 'Of Everything',
    VERSION: '1.0.0',
    DESCRIPTION: 'Tu mercado global para comprar y vender de todo',
    
    // Configuración de API
    API_ENDPOINTS: {
        REGISTER: '/register',
        LOGIN: '/login',
        PRODUCTS: '/products',
        USER_PRODUCTS: '/user/products',
        PROFILE: '/profile',
        HEALTH: '/health'
    },
    
    // Configuración de mapas
    MAP: {
        defaultLat: 19.4326,
        defaultLng: -99.1332,
        defaultZoom: 12,
        tileLayer: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
    },
    
    // Categorías
    CATEGORIES: [
        { value: 'electronics', label: '📱 Electrónicos', color: '#3B82F6' },
        { value: 'fashion', label: '👕 Moda', color: '#EF4444' },
        { value: 'home', label: '🏠 Hogar', color: '#10B981' },
        { value: 'vehicles', label: '🚗 Vehículos', color: '#F59E0B' },
        { value: 'properties', label: '🏢 Propiedades', color: '#8B5CF6' },
        { value: 'services', label: '🔧 Servicios', color: '#06B6D4' },
        { value: 'other', label: '📦 Otros', color: '#6B7280' }
    ],
    
    // Mensajes
    MESSAGES: {
        REGISTER_SUCCESS: '¡Bienvenido a Of Everything! Tu cuenta ha sido creada.',
        LOGIN_SUCCESS: '¡Bienvenido de nuevo!',
        PRODUCT_ADD_SUCCESS: '¡Producto publicado exitosamente!',
        PROFILE_UPDATE_SUCCESS: '¡Perfil actualizado correctamente!',
        ERROR_GENERIC: 'Ha ocurrido un error. Por favor, intenta nuevamente.',
        NO_CONNECTION: 'No se puede conectar al servidor'
    }
};

// Verificar conexión con el backend
async function checkBackendConnection() {
    try {
        console.log('🔍 Verificando conexión con Of Everything...');
        const response = await fetch(`${CONFIG.API_BASE_URL}${CONFIG.API_ENDPOINTS.HEALTH}`);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
            console.log('✅ Of Everything conectado:', data.message);
            updateConnectionStatus('success', `Conectado - ${data.database}`);
            return true;
        } else {
            throw new Error(data.error);
        }
    } catch (error) {
        console.error('❌ No se pudo conectar a Of Everything:', error);
        updateConnectionStatus('error', CONFIG.MESSAGES.NO_CONNECTION);
        return false;
    }
}

// Actualizar estado de conexión
function updateConnectionStatus(type, message) {
    let statusElement = document.getElementById('connectionStatus');
    
    if (!statusElement) {
        statusElement = document.createElement('div');
        statusElement.id = 'connectionStatus';
        document.body.appendChild(statusElement);
    }
    
    statusElement.textContent = `🌍 ${message}`;
    statusElement.className = `connection-status ${type}`;
    
    setTimeout(() => {
        statusElement.style.opacity = '0';
        setTimeout(() => statusElement.remove(), 300);
    }, 4000);
}

// Inicializar cuando se cargue la página
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        console.log(`🚀 ${CONFIG.APP_NAME} v${CONFIG.VERSION} inicializado`);
        setTimeout(checkBackendConnection, 1000);
    });
} else {
    console.log(`🚀 ${CONFIG.APP_NAME} v${CONFIG.VERSION} inicializado`);
    setTimeout(checkBackendConnection, 1000);
}
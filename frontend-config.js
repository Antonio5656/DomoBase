// Configuración de la aplicación
const CONFIG = {
    // URL del backend - CAMBIA ESTO SEGÚN TU SERVIDOR
    API_BASE_URL: 'http://localhost:3000/api',
    
    // Configuración de la aplicación
    APP_NAME: 'Tienda de Bienes Online',
    VERSION: '1.0.0',
    
    // Configuración de mapas
    MAP: {
        defaultLat: 19.4326,
        defaultLng: -99.1332,
        defaultZoom: 12
    },
    
    // Categorías disponibles
    CATEGORIES: [
        { value: 'ropa', label: 'Ropa y Moda', icon: '👕' },
        { value: 'hogar', label: 'Hogar', icon: '🏠' },
        { value: 'electronica', label: 'Electrónicos', icon: '📱' },
        { value: 'propiedades', label: 'Propiedades', icon: '🏢' },
        { value: 'otros', label: 'Otros', icon: '📦' }
    ]
};

// Función para verificar la conexión con el backend
async function checkBackendConnection() {
    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/health`);
        const data = await response.json();
        
        if (data.success) {
            console.log('✅ Backend conectado:', data.message);
            showConnectionStatus('success', 'Conectado al servidor');
        } else {
            console.error('❌ Error de conexión:', data.error);
            showConnectionStatus('error', 'Error conectando al servidor');
        }
    } catch (error) {
        console.error('❌ No se pudo conectar al backend:', error);
        showConnectionStatus('error', 'No se puede conectar al servidor');
    }
}

function showConnectionStatus(type, message) {
    // Puedes mostrar un indicador en la interfaz
    const statusElement = document.getElementById('connectionStatus');
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.className = `connection-status ${type}`;
    }
}

// Exportar configuración
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, checkBackendConnection };
}
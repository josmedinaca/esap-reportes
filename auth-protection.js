// Script de protección para reportes individuales
// Incluir este script en cada reporte HTML

(function() {
    // Verificar autenticación
    function checkAuth() {
        if (sessionStorage.getItem('esapLoggedIn') !== 'true') {
            alert('Debe iniciar sesión para acceder a este reporte.');
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }
    
    // Ejecutar verificación cuando se carga la página
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkAuth);
    } else {
        checkAuth();
    }
    
    // Agregar botón de regreso al menú principal
    function addBackButton() {
        const backButton = document.createElement('div');
        backButton.innerHTML = `
            <div style="position: fixed; top: 20px; left: 20px; z-index: 1000;">
                <button onclick="window.location.href='index.html'" 
                        style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                               color: white; 
                               border: none; 
                               padding: 12px 20px; 
                               border-radius: 10px; 
                               cursor: pointer; 
                               font-weight: 600;
                               box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
                               transition: transform 0.3s ease;">
                    ← Menú Principal
                </button>
            </div>
        `;
        document.body.appendChild(backButton);
    }
    
    // Agregar botón después de cargar la página
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addBackButton);
    } else {
        addBackButton();
    }
})();

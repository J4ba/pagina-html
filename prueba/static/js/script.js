// Manejo de la sesión y navegación
document.addEventListener('DOMContentLoaded', function() {
    console.log('Script cargado correctamente');
    
    // Función para verificar el estado de sesión
    function checkSession() {
        return localStorage.getItem('userLoggedIn') === 'true';
    }
    
    // Función para redirigir al login si no hay sesión
    function redirectToLoginIfNotAuthenticated() {
        // Páginas que no requieren autenticación
        const publicPages = ['inicioseccion.html'];
        const currentPage = window.location.pathname.split('/').pop();
        
        // Si no está en una página pública y no tiene sesión, redirigir al login
        if (!publicPages.includes(currentPage) && !checkSession()) {
            window.location.href = 'inicioseccion.html';
            return;
        }
        
        // Si ya tiene sesión y está en la página de login, redirigir al home
        if (currentPage === 'inicioseccion.html' && checkSession()) {
            window.location.href = 'home.html';
        }
    }
    
    // Función para actualizar la navegación según el estado de sesión
    function updateNavigation() {
        const dynamicNav = document.getElementById('dynamic-nav-items');
        if (!dynamicNav) return;
        
        const isLoggedIn = checkSession();
        
        if (isLoggedIn) {
            // Usuario con sesión iniciada
            dynamicNav.innerHTML = `
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" 
                       data-bs-toggle="dropdown" aria-expanded="false">
                        <i class="bi bi-person-circle me-1"></i>Mi Cuenta
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                        <li><a class="dropdown-item" href="panel.html"><i class="bi bi-person me-2"></i>Mi Perfil</a></li>
                        <li><a class="dropdown-item" href="panel.html"><i class="bi bi-gear me-2"></i>Configuración</a></li>
                        <li><a class="dropdown-item" href="panel.html"><i class="bi bi-clock-history me-2"></i>Historial</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item" href="#" id="logout-link"><i class="bi bi-box-arrow-right me-2"></i>Cerrar sesión</a></li>
                    </ul>
                </li>
            `;
            
            // Agregar evento al enlace de cerrar sesión
            setTimeout(() => {
                const logoutLink = document.getElementById('logout-link');
                if (logoutLink) {
                    logoutLink.addEventListener('click', function(e) {
                        e.preventDefault();
                        localStorage.setItem('userLoggedIn', 'false');
                        window.location.href = 'inicioseccion.html';
                    });
                }
            }, 100);
            
        } else {
            // Usuario sin sesión iniciada
            dynamicNav.innerHTML = `
                <li class="nav-item">
                    <a class="nav-link" href="inicioseccion.html">
                        <i class="bi bi-box-arrow-in-right me-1"></i>Iniciar sesión
                    </a>
                </li>
            `;
        }
    }
    
    // Verificar autenticación y redirigir si es necesario
    redirectToLoginIfNotAuthenticated();
    
    // Inicializar la navegación
    updateNavigation();
    
    // Manejar el formulario de inicio de sesión si existe
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            localStorage.setItem('userLoggedIn', 'true');
            window.location.href = 'home.html';
        });
    }
    
    // Manejar tabs en el panel
    const triggerTabList = document.querySelectorAll('[data-bs-toggle="tab"]');
    if (triggerTabList.length > 0) {
        triggerTabList.forEach(triggerEl => {
            triggerEl.addEventListener('click', function(event) {
                event.preventDefault();
                const target = this.getAttribute('data-bs-target');
                const tabPanes = document.querySelectorAll('.tab-pane');
                
                // Desactivar todas las pestañas
                triggerTabList.forEach(tab => {
                    tab.classList.remove('active');
                });
                tabPanes.forEach(pane => {
                    pane.classList.remove('show', 'active');
                });
                
                // Activar la pestaña seleccionada
                this.classList.add('active');
                document.querySelector(target).classList.add('show', 'active');
            });
        });
    }
});
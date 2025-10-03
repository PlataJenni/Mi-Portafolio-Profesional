document.addEventListener('DOMContentLoaded', function() {
    
    // --- Lógica para marcar el enlace de navegación activo ---
    const navLinks = document.querySelectorAll('.main-nav a');
    const currentPath = window.location.pathname.split("/").pop(); // Obtiene el nombre del archivo actual

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');

        // Quitar la clase 'active' de todos
        link.classList.remove('active');

        // Si es la página de inicio (index.html o "/")
        if (currentPath === '' || currentPath === 'index.html') {
            if (linkPath === 'index.html') {
                link.classList.add('active');
            }
        } 
        // Para las otras páginas
        else if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });

});
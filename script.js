// 1. Inicializar la librería de animaciones scroll (AOS)
AOS.init({ 
    once: true, 
    offset: 100 
});

// 2. Control del Botón "Volver Arriba" (Aparece tras hacer scroll 300px)
window.addEventListener('scroll', () => {
    const btnTop = document.getElementById('btn-top');
    if (window.scrollY > 300) {
        btnTop.classList.remove('opacity-0', 'pointer-events-none');
        btnTop.classList.add('opacity-100');
    } else {
        btnTop.classList.add('opacity-0', 'pointer-events-none');
        btnTop.classList.remove('opacity-100');
    }
});

// 3. Lógica Completa para el Modo Oscuro (Light / Dark Theme)
const themeToggleBtn = document.getElementById('theme-toggle');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const lightIcon = document.getElementById('theme-toggle-light-icon');

// Evaluar la preferencia guardada del usuario o del sistema operativo
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    lightIcon.classList.remove('hidden');
} else {
    document.documentElement.classList.remove('dark');
    darkIcon.classList.remove('hidden');
}

// Escuchar el clic para alternar los modos de color
themeToggleBtn.addEventListener('click', function() {
    darkIcon.classList.toggle('hidden');
    lightIcon.classList.toggle('hidden');

    if (localStorage.getItem('color-theme')) {
        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }
    } else {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        }
    }
});
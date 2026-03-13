// Component loader
async function loadComponent(elementId, componentPath) {
    try {
        const response = await fetch(componentPath);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;
        
        // Re-initialize any component-specific scripts
        if (elementId === 'header') {
            initializeMobileMenu();
        }
    } catch (error) {
        console.error(`Error loading component from ${componentPath}:`, error);
    }
}

// Mobile menu functionality
function initializeMobileMenu() {
    const menuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Load all components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Load header
    if (document.getElementById('header')) {
        loadComponent('header', '/components/header.html');
    }
    
    // Load footer
    if (document.getElementById('footer')) {
        loadComponent('footer', '/components/footer.html');
    }
});